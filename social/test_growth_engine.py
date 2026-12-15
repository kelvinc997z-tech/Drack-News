import copy
import datetime as dt
import io
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from editorial import FEEDS, discover, plan
from growth_engine import CONFIG, ROOT, build_experiment, daily_recommendation, export_experiment, load_config, main


def observation(identifier, hook, follows, *, duration=20, reach=100, checkpoint='24h', **extra):
    return {
        'id': identifier, 'status': 'published', 'format': 'Crypto FAQ',
        'hook_variant': hook, 'duration_seconds': duration, 'experiment_id': 'drack-v3-growth',
        'insights': {checkpoint: {
            'observed_at': '2026-12-15T12:00:00+00:00',
            'age_hours': int(checkpoint[:-1]),
            'metrics': {'follows': follows, 'reach': reach, 'views': 200, 'shares': 2, 'saved': 2,
                        'like_count': 5, 'comments_count': 1, 'ig_reels_avg_watch_time': 12_000},
        }}, **extra,
    }


def evidence():
    return {str(index): observation(str(index), 'question-first' if index < 3 else 'answer-first',
                                    2 if index < 3 else 1) for index in range(6)}


class GrowthEngineTest(unittest.TestCase):
    def test_production_plan_keeps_existing_formats_and_slots(self):
        result = build_experiment('2026-12-16')
        self.assertEqual(result['mix'], {'Crypto FAQ': 7, 'Crypto News': 7})
        self.assertEqual(result['publication'], 'draft-only')
        self.assertEqual(len(result['drafts']), 14)
        for draft in result['drafts']:
            self.assertTrue(draft['live_slot_compatible'])
            self.assertEqual(draft['brand']['voice_name'], 'Liam')
            self.assertEqual(draft['audio']['testing'], 'offline-only')
            self.assertEqual(draft['planned_for'][11:], '07:45:00+07:00' if draft['slot'] == 'news' else '19:00:00+07:00')
            self.assertEqual(draft['format'], 'Crypto News' if draft['slot'] == 'news' else 'Crypto FAQ')

    def test_no_generated_draft_can_claim_review_or_publication(self):
        for draft in build_experiment('2026-12-16')['drafts']:
            self.assertEqual(draft['status'], 'draft')
            self.assertFalse(draft['publish_ready'])
            self.assertTrue(all(value is False for value in draft['checks'].values()))
            self.assertNotIn('verified_at', draft)
            self.assertNotIn('video_sha256', draft)
            self.assertNotIn('duration_seconds', draft)
            self.assertIn('@drack.news', draft['caption'])
            self.assertLessEqual(len(draft['caption']), 700)

    def test_hook_and_answer_arrive_early_with_shared_identity(self):
        for draft in build_experiment('2026-12-16')['drafts']:
            shots = draft['storyboard']
            self.assertEqual(shots[0]['role'], 'hook')
            self.assertEqual(shots[0]['start_seconds'], 0)
            self.assertEqual(shots[1]['role'], 'answer')
            self.assertLessEqual(shots[1]['end_seconds'], 8)
            self.assertEqual(shots[-1]['end_seconds'], draft['target_duration_seconds'])
            self.assertEqual(draft['brand']['tokens'], 'templates/drack-explainer/src/kit/tokens.ts')
            for previous, current in zip(shots, shots[1:]):
                self.assertAlmostEqual(previous['end_seconds'], current['start_seconds'])
                self.assertGreaterEqual(previous['end_seconds'] - previous['start_seconds'], 1.26)

    def test_research_mix_is_explicitly_incompatible_and_unpublished(self):
        config = load_config()
        config['mode'] = 'research-12faq'
        result = build_experiment('2026-12-16', config)
        self.assertEqual(result['mix'], {'Crypto FAQ': 12, 'Crypto News': 2})
        self.assertTrue(any('conflicts' in warning for warning in result['warnings']))
        self.assertTrue(any(not row['live_slot_compatible'] for row in result['drafts']))
        for variant in ('A', 'B', 'C', 'D'):
            self.assertEqual(sum(row['variant'] == variant for row in result['drafts']), 3)
        self.assertTrue(all(row['publish_ready'] is False for row in result['drafts']))

    def test_insufficient_and_zero_follow_data_do_not_choose_winners(self):
        two_samples = {'a': observation('a', 'question-first', 5), 'b': observation('b', 'answer-first', 0)}
        result = daily_recommendation(two_samples)
        self.assertEqual(result['status'], 'needs-more-data')
        self.assertIsNone(result['comparisons'][0]['preferred_hook'])
        zero = {str(index): observation(str(index), 'question-first' if index < 3 else 'answer-first', 0)
                for index in range(6)}
        self.assertEqual(daily_recommendation(zero)['comparisons'][0]['status'], 'inconclusive')

    def test_missing_follows_and_zero_reach_are_not_zero_conversion(self):
        ledger = evidence()
        ledger['0']['insights']['24h']['metrics'].pop('follows')
        ledger['1']['insights']['24h']['metrics']['reach'] = 0
        comparison = daily_recommendation(ledger)['comparisons'][0]
        self.assertEqual(comparison['status'], 'insufficient-data')
        self.assertEqual(comparison['variants']['question-first']['metrics']['follows_per_1000']['n'], 1)

    def test_comparable_evidence_selects_directional_hook_without_mutation(self):
        ledger = evidence()
        before = copy.deepcopy(ledger)
        result = daily_recommendation(ledger)
        comparison = result['comparisons'][0]
        self.assertEqual(comparison['status'], 'directional')
        self.assertEqual(comparison['preferred_hook'], 'question-first')
        self.assertEqual(comparison['lift_percent'], 100)
        self.assertEqual(comparison['absolute_lift_per_1000'], 10)
        self.assertEqual(ledger, before)

    def test_checkpoints_durations_experiments_and_distribution_are_separate(self):
        ledger = evidence()
        for index in range(3, 6):
            ledger[str(index)]['duration_seconds'] = 32
        self.assertTrue(all(row['status'] == 'insufficient-data' for row in daily_recommendation(ledger)['comparisons']))
        ledger = evidence()
        for index in range(3, 6):
            ledger[str(index)]['distribution_mode'] = 'trial'
        self.assertTrue(all(row['status'] == 'insufficient-data' for row in daily_recommendation(ledger)['comparisons']))
        ledger = evidence()
        for index in range(3, 6):
            ledger[str(index)]['experiment_id'] = 'another-experiment'
        self.assertTrue(all(row['status'] == 'insufficient-data' for row in daily_recommendation(ledger)['comparisons']))
        self.assertEqual(daily_recommendation(evidence(), checkpoint='72h')['status'], 'needs-more-data')

    def test_duplicate_ids_do_not_inflate_sample_counts(self):
        ledger = evidence()
        ledger['1']['id'] = ledger['0']['id']
        self.assertEqual(daily_recommendation(ledger)['status'], 'needs-more-data')

    def test_recommendation_changes_future_hook_only_at_same_duration(self):
        result = build_experiment('2026-12-16', ledger=evidence())
        short = [row for row in result['drafts'] if row['format'] == 'Crypto FAQ' and row['duration_variant'] == 'short']
        standard = [row for row in result['drafts'] if row['format'] == 'Crypto FAQ' and row['duration_variant'] == 'standard']
        self.assertTrue(all(row['hook_variant'] == 'question-first' for row in short))
        self.assertTrue(all(row['hook_selection'] == 'observed-preference' for row in short))
        self.assertTrue(all(row['hook_selection'] == 'experiment-allocation' for row in standard))
        self.assertEqual([row['target_duration_seconds'] for row in short], [20] * len(short))
        self.assertTrue(any(row['hook_variant'] == 'answer-first' for row in standard))

    def test_used_keywords_are_not_recycled_in_production_briefs(self):
        ledger = {'old': {'id': 'old', 'keyword': 'Ethereum base fee', 'status': 'published'}}
        faqs = [row for row in build_experiment('2026-12-16', ledger=ledger)['drafts'] if row['format'] == 'Crypto FAQ']
        self.assertNotIn('Ethereum base fee', [row['keyword'] for row in faqs])
        self.assertEqual(len({row['keyword'] for row in faqs}), 7)

    def test_exhausted_topic_catalogue_stays_renderable_but_requires_a_new_angle(self):
        from growth_engine import FAQ_TOPICS
        ledger = {str(index): {'keyword': row['keyword'], 'status': 'published'}
                  for index, row in enumerate(FAQ_TOPICS)}
        result = build_experiment('2026-12-16', ledger=ledger)
        faqs = [row for row in result['drafts'] if row['format'] == 'Crypto FAQ']
        self.assertEqual(len(faqs), 7)
        self.assertTrue(all(row['requires_new_topic'] for row in faqs))
        self.assertTrue(all(row['publish_ready'] is False for row in faqs))
        self.assertTrue(all(row['storyboard'] and row['script'] for row in faqs))

    def test_every_production_and_research_brief_passes_offline_preview_input_checks(self):
        path = ROOT / 'templates/drack-explainer/tools/offline_preview.py'
        spec = importlib.util.spec_from_file_location('drack_growth_preview', path)
        preview = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(preview)
        for mode in ('production-compatible', 'research-12faq'):
            config = load_config()
            config['mode'] = mode
            for draft in build_experiment('2026-12-16', config)['drafts']:
                with self.subTest(mode=mode, story=draft['story_id']):
                    lines, _, _, timeline = preview.prepare_data(draft)
                    self.assertEqual(timeline['frames'], draft['target_duration_seconds'] * 30)
                    self.assertEqual(lines[0]['role'], 'hook')
                    self.assertEqual(lines[1]['role'], 'answer')

    def test_news_candidates_apply_only_to_intended_date_and_remain_unverified(self):
        research = {'for_date': '2026-12-18', 'keyword': 'A source-specific development',
                    'sources': [{'url': 'https://example.org/event', 'title': 'An event'}]}
        result = build_experiment('2026-12-16', research=research)
        sourced = [row for row in result['drafts'] if row['format'] == 'Crypto News' and row['sources']]
        self.assertEqual(len(sourced), 1)
        self.assertTrue(sourced[0]['planned_for'].startswith('2026-12-18'))
        self.assertFalse(sourced[0]['checks']['facts_checked'])
        self.assertTrue(sourced[0]['requires_fresh_research'])
        self.assertIn('[Insert', sourced[0]['answer'])

    def test_invalid_configuration_cannot_change_live_times_or_enable_publishing(self):
        for field, value in [('slots', {'news': '12:00', 'faq': '20:00'}), ('publication', 'live'),
                             ('audio_testing', 'elevenlabs'), ('min_samples_per_hook', 1)]:
            config = load_config()
            config[field] = value
            with self.subTest(field=field), self.assertRaises(ValueError):
                build_experiment('2026-12-16', config)

    def test_cli_is_offline_and_exports_fourteen_drafts(self):
        with tempfile.TemporaryDirectory() as folder, patch('urllib.request.urlopen', side_effect=AssertionError('Network forbidden')):
            with patch('sys.stdout', new_callable=io.StringIO):
                main(['plan', '--start', '2026-12-16', '--output', folder])
            self.assertEqual(len(list((Path(folder) / 'drafts').glob('*.json'))), 14)
            result = json.loads((Path(folder) / 'plan.json').read_text())
            self.assertEqual(result['publication'], 'draft-only')
            ledger = Path(folder) / 'journal.json'
            ledger.write_text(json.dumps({'posts': evidence()}))
            with patch('sys.stdout', new_callable=io.StringIO) as stream:
                main(['evaluate', '--ledger', str(ledger)])
            self.assertEqual(json.loads(stream.getvalue())['status'], 'directional')

    def test_export_rejects_live_queue(self):
        with self.assertRaisesRegex(ValueError, 'live publication queue'):
            export_experiment(build_experiment('2026-12-16'), ROOT / 'growth/queue')

    def test_editorial_offline_guard_never_contacts_feeds(self):
        with patch.dict('os.environ', {'DRACK_OFFLINE': 'true'}), patch('urllib.request.urlopen') as network:
            articles, unavailable = discover(dt.datetime(2026, 12, 15, tzinfo=dt.timezone.utc))
        network.assert_not_called()
        self.assertEqual(articles, [])
        self.assertEqual(set(unavailable), set(FEEDS))

    def test_editorial_caption_uses_a_specific_headline_and_does_not_approve_it(self):
        now = dt.datetime(2026, 12, 15, tzinfo=dt.timezone.utc)
        articles = [('Source A', 'Bitcoin ETF provider changes its filing', 'https://example.org/a', now),
                    ('Source B', 'Bitcoin ETF filing changed by provider', 'https://example.net/b', now)]
        result = plan(articles, [])
        self.assertIn('filing', result['caption_first_line'])
        self.assertNotEqual(result['keyword'], 'Bitcoin')
        self.assertIn(result['keyword'], result['caption_first_line'])
        self.assertFalse(result['facts_checked'])
        self.assertEqual(result['status'], 'research-candidate')


if __name__ == '__main__':
    unittest.main()
