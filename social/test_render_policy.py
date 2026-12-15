import copy
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import types
import unittest
from unittest.mock import patch
import wave

from render_policy import duration_bounds, validate_duration, validate_video
import render_policy
from render_timing import fit_end_hold


ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / 'templates/drack-explainer'


def load_tool(name):
    spec = importlib.util.spec_from_file_location(f'drack_test_{name}', TEMPLATE / f'tools/{name}.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def short_draft():
    return {
        'format': 'Crypto FAQ', 'language': 'en', 'production_profile': 'v3',
        'duration_variant': 'short', 'target_duration_seconds': 20,
        'keyword': 'Ethereum gas fees', 'status': 'draft',
        'script': [
            {'id': 'L01', 'role': 'hook', 'text': 'Why do gas fees change?'},
            {'id': 'L02', 'role': 'answer', 'text': 'Demand for block space affects fees.'},
            {'id': 'L03', 'role': 'explanation', 'text': 'Compare the quoted fee before confirming.'},
            {'id': 'L04', 'role': 'cta', 'text': 'Follow DRACK News.'},
        ],
        'storyboard': [
            {'start_seconds': 0, 'end_seconds': 2},
            {'start_seconds': 2, 'end_seconds': 6},
            {'start_seconds': 6, 'end_seconds': 17},
            {'start_seconds': 17, 'end_seconds': 20},
        ],
    }


class RenderPolicyTest(unittest.TestCase):
    def test_legacy_bounds_and_targets_are_preserved(self):
        self.assertEqual(duration_bounds({'format': 'Crypto FAQ'}), (30, 45))
        self.assertEqual(duration_bounds({'format': 'Crypto News'}), (59.99, 60.01))
        self.assertEqual(duration_bounds({'format': 'Crypto News'}, transition_day=True), (35, 55))
        self.assertEqual(duration_bounds({}), (35, 55))
        validate_duration({'format': 'Crypto FAQ'}, 43.833333)
        validate_duration({'episode_format': 'Crypto News', 'target_duration_seconds': 60}, 60, frame_count=1800)
        with self.assertRaises(ValueError):
            validate_duration({'format': 'Crypto FAQ', 'target_duration_seconds': 32}, 32)

    def test_only_explicit_v3_supports_short_video(self):
        draft = short_draft()
        self.assertEqual(duration_bounds(draft), (18, 22))
        validate_duration(draft, 20, frame_count=600)
        with self.assertRaises(ValueError):
            validate_duration({'format': 'Crypto FAQ'}, 20)
        for format_name in ('Crypto FAQ', 'Crypto News'):
            standard = dict(draft, format=format_name, duration_variant='standard', target_duration_seconds=32)
            self.assertEqual(duration_bounds(standard), (30, 35))
            validate_duration(standard, 32, frame_count=960)

    def test_unknown_or_mismatched_profiles_fail_closed(self):
        for metadata in (
            {'format': 'Crypto News', 'production_profile': 'v3', 'duration_variant': 'short'},
            {'format': 'Crypto FAQ', 'production_profile': 'v3'},
            {'format': 'Other', 'production_profile': 'v3', 'duration_variant': 'standard'},
            {'format': 'Crypto FAQ', 'production_profile': 'v4'},
        ):
            with self.subTest(metadata=metadata), self.assertRaises(ValueError):
                duration_bounds(metadata)

    def test_invalid_measurements_and_mismatched_target_are_rejected(self):
        for duration in (None, True, 0, -1, float('nan'), float('inf'), '20'):
            with self.subTest(duration=duration), self.assertRaises(ValueError):
                validate_duration(short_draft(), duration)
        with self.assertRaises(ValueError):
            validate_duration(short_draft(), 20, fps=29.97)
        with self.assertRaises(ValueError):
            validate_duration(short_draft(), 20, frame_count=599)
        with self.assertRaises(ValueError):
            validate_duration(short_draft(), 20.1)
        with self.assertRaises(ValueError):
            validate_duration(dict(short_draft(), target_duration_seconds=20.01), 20.01)

    def test_hold_adjustment_never_changes_voice_speed(self):
        legacy = {'target_duration_seconds': 60, 'timing': {'endHold': 1.6}}
        self.assertTrue(fit_end_hold(legacy, {'fps': 30, 'frames': 1794}))
        self.assertEqual(legacy['timing']['endHold'], 1.8)
        v3 = dict(short_draft(), timing={'endHold': 1.6})
        self.assertTrue(fit_end_hold(v3, {'fps': 30, 'frames': 594}))
        self.assertEqual(v3['timing']['endHold'], 1.8)
        with self.assertRaises(ValueError):
            fit_end_hold(short_draft(), {'fps': 30, 'frames': 450})
        self.assertFalse(fit_end_hold({}, {'fps': 30, 'frames': 1000}))

    @patch('render_policy.subprocess.check_output')
    def test_local_video_validation_checks_encoded_frames(self, probe):
        probe.return_value = json.dumps({'streams': [{
            'width': 1080, 'height': 1920, 'r_frame_rate': '30/1', 'nb_frames': '600', 'duration': '20.0',
        }], 'format': {'duration': '20.0'}})
        self.assertEqual(validate_video(short_draft(), Path('/tmp/fixture.mp4'))['frames'], 600)
        info = json.loads(probe.return_value)
        info['streams'][0]['width'] = 720
        probe.return_value = json.dumps(info)
        with self.assertRaisesRegex(ValueError, '1080'):
            validate_video(short_draft(), Path('/tmp/fixture.mp4'))

    @patch('render_policy.subprocess.check_output')
    def test_legacy_news_requires_declared_target_before_probe(self, probe):
        with self.assertRaisesRegex(ValueError, 'target_duration_seconds 60'):
            validate_video({'episode_format': 'Crypto News'}, Path('/tmp/fixture.mp4'))
        probe.assert_not_called()

    def test_cli_rejects_silent_audio_with_missing_or_false_preview_flag(self):
        with tempfile.TemporaryDirectory() as directory:
            metadata_path = Path(directory) / 'meta.json'
            argv = ['render_policy.py', str(metadata_path), '--video', '/tmp/fixture.mp4']
            for flag in (None, False, True):
                metadata = dict(short_draft(), audio_mode='silent-preview')
                if flag is not None:
                    metadata['preview_only'] = flag
                metadata_path.write_text(json.dumps(metadata))
                with self.subTest(preview_only=flag), patch('sys.argv', argv), \
                        patch('render_policy.validate_video') as validate:
                    with self.assertRaisesRegex(ValueError, 'Preview offline'):
                        render_policy.main()
                    validate.assert_not_called()
            with patch('sys.argv', argv + ['--allow-preview']), \
                    patch('render_policy.validate_video', return_value={'frames': 600}) as validate, \
                    patch('builtins.print'):
                render_policy.main()
                validate.assert_called_once()


class OfflinePreviewTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tool = load_tool('offline_preview')

    def test_timeline_matches_declared_duration_and_hook(self):
        lines, words, durations, timeline = self.tool.prepare_data(short_draft())
        self.assertEqual(timeline['frames'], 600)
        self.assertEqual(timeline['scenes'][0]['A'], 0)
        self.assertEqual(timeline['scenes'][0]['B'], 2)
        self.assertEqual(timeline['scenes'][1]['B'], 6)
        self.assertEqual(timeline['scenes'][-1]['B'], 20)
        self.assertEqual(set(words), {line['id'] for line in lines})
        for scene in timeline['scenes']:
            self.assertLess(scene['vo'] + durations[scene['id']], scene['B'])
            self.assertGreaterEqual(scene['words'][0]['t0'], scene['A'])
            self.assertLessEqual(scene['words'][-1]['t1'], scene['B'])

    def test_invalid_storyboard_is_rejected_before_output(self):
        drafts = []
        late_hook = short_draft()
        late_hook['storyboard'][0]['end_seconds'] = 3
        drafts.append(late_hook)
        gap = short_draft()
        gap['storyboard'][2]['start_seconds'] = 7
        drafts.append(gap)
        wrong_length = short_draft()
        wrong_length['storyboard'][-1]['end_seconds'] = 21
        drafts.append(wrong_length)
        duplicate = short_draft()
        duplicate['script'][-1]['id'] = 'L01'
        drafts.append(duplicate)
        bad_time = short_draft()
        bad_time['storyboard'][0]['start_seconds'] = float('nan')
        drafts.append(bad_time)
        for draft in drafts:
            with self.subTest(draft=draft), self.assertRaises(ValueError):
                self.tool.prepare_data(draft)

    def test_storyboard_can_split_a_narration_line_without_losing_text(self):
        draft = short_draft()
        draft['storyboard'] = [
            {'start_seconds': 0, 'end_seconds': 2, 'role': 'hook', 'text': draft['script'][0]['text']},
            {'start_seconds': 2, 'end_seconds': 6, 'role': 'answer', 'text': draft['script'][1]['text']},
            {'start_seconds': 6, 'end_seconds': 11, 'role': 'explanation', 'text': 'Compare the quoted fee'},
            {'start_seconds': 11, 'end_seconds': 17, 'role': 'explanation', 'text': 'before confirming.'},
            {'start_seconds': 17, 'end_seconds': 20, 'role': 'cta', 'text': draft['script'][-1]['text']},
        ]
        lines, _, _, timeline = self.tool.prepare_data(draft)
        self.assertEqual(len(lines), 5)
        self.assertEqual(timeline['frames'], 600)
        draft['storyboard'][3]['text'] = 'Different claim.'
        with self.assertRaisesRegex(ValueError, 'complete script'):
            self.tool.prepare_data(draft)

    def test_build_preserves_source_and_cannot_approve_draft(self):
        with tempfile.TemporaryDirectory() as directory:
            template = Path(directory) / 'template'
            (template / 'episode').mkdir(parents=True)
            (template / 'tools').mkdir()
            source_meta = {'voice': {'voiceId': 'TX3LPaxmHKxFdv7VOQHJ'}, 'composition': 'DrackExplainer'}
            (template / 'episode/meta.json').write_text(json.dumps(source_meta))
            (template / 'identity.txt').write_text('DRACK identity fixture')
            output = Path(directory) / 'preview'
            draft = short_draft()
            draft['checks'] = dict.fromkeys(self.tool.REVIEW_CHECKS, True)
            saved = copy.deepcopy(draft)
            self.tool.build_preview(draft, output, template)
            self.assertEqual(draft, saved)
            self.assertEqual(json.loads((template / 'episode/meta.json').read_text()), source_meta)
            self.assertEqual((output / 'identity.txt').read_text(), 'DRACK identity fixture')
            manifest = json.loads((output / 'preview-manifest.json').read_text())
            self.assertTrue(manifest['preview_only'])
            self.assertFalse(manifest['publish_ready'])
            self.assertFalse(any(manifest['checks'].values()))
            metadata = json.loads((output / 'episode/meta.json').read_text())
            self.assertEqual(metadata['voice'], source_meta['voice'])
            self.assertEqual(metadata['audio_mode'], 'silent-preview')
            self.assertEqual(json.loads((output / 'episode/sfx.json').read_text()), {'events': []})
            with wave.open(str(output / 'public/audio/offline-preview.wav')) as audio:
                self.assertEqual(audio.getframerate(), 44100)
                self.assertEqual(audio.getnframes(), 20 * 44100)
                self.assertEqual(audio.readframes(1000), bytes(2000))
            self.assertIn('00:00:00,100', (output / 'out/offline-preview.srt').read_text())
            self.assertIn('TIMING PREVIEW', (output / 'episode/shots.tsx').read_text())
            with self.assertRaises(ValueError):
                self.tool.build_preview(draft, output, template)
            with self.assertRaises(ValueError):
                self.tool.build_preview(draft, template / 'nested-preview', template)


class TTSSafetyTest(unittest.TestCase):
    def test_explicit_offline_environment_blocks_fetch_even_with_a_key(self):
        tool = load_tool('tts')
        with patch.dict('os.environ', {'DRACK_OFFLINE': 'true', 'ELEVENLABS_API_KEY': 'test-only-not-a-key'}):
            with patch('urllib.request.build_opener') as opener:
                with self.assertRaisesRegex(SystemExit, 'blocks all new'):
                    tool.fetch('voice', {'text': 'must never leave this process'}, '/tmp/no-audio.mp3')
                opener.assert_not_called()

    def test_environment_offline_mode_does_not_fall_back_on_missing_cache(self):
        tool = load_tool('tts')
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            episode = types.SimpleNamespace(
                META={'voice': {'voiceId': 'Liam', 'model': 'test', 'settings': {}}},
                LINES=[{'id': 'L01', 'text': 'No cache.'}],
                WAV=str(root / 'build/wav'), BUILD=str(root / 'build'),
                path=lambda relative: str(root / relative),
            )
            with patch.dict(sys.modules, {'episode': episode, 'numpy': types.ModuleType('numpy'),
                                          'soundfile': types.ModuleType('soundfile')}), \
                    patch.dict('os.environ', {'DRACK_OFFLINE': 'true'}), \
                    patch('sys.argv', ['tts.py']), patch.object(tool, 'fetch') as fetch:
                with self.assertRaisesRegex(SystemExit, 'no cached take'):
                    tool.main()
                fetch.assert_not_called()


if __name__ == '__main__':
    unittest.main()
