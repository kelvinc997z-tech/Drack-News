"""Regression gates for the V3 integration and the existing publishing contract."""
import copy
import datetime as dt
import io
import json
import os
from pathlib import Path
import tempfile
import unittest
from contextlib import redirect_stdout
from unittest.mock import Mock, patch

import agent_state
import api
import master_agent as master
from ig_report import WIB


class V3IntegrationTest(unittest.TestCase):
    def setUp(self):
        self.now = dt.datetime(2026, 12, 16, 19, tzinfo=WIB)
        self.draft = {
            'format': 'Crypto FAQ', 'language': 'en', 'story_id': 'ethereum-base-fee-v3',
            'duration_seconds': 20, 'production_profile': 'v3', 'duration_variant': 'short',
            'hook_variant': 'question-first', 'keyword': 'Ethereum base fee', 'topic': 'Ethereum gas fees',
            'caption': 'Ethereum base fee explained. Follow @drack.news. #Ethereum #CryptoFAQ #DrackNews',
            'checks': dict.fromkeys(('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights'), True),
            'video': 'ethereum-base-fee.mp4', 'cover': 'ethereum-base-fee.jpg',
            'video_sha256': 'a' * 64, 'cover_sha256': 'b' * 64,
            'experiment_id': 'drack-v3-week-1', 'experiment_variant': 'A', 'distribution_mode': 'regular',
        }

    @patch.dict(os.environ, {'DRACK_OFFLINE': 'true', 'INSTAGRAM_ACCESS_TOKEN': 'test-only', 'ELEVENLABS_API_KEY': 'test-only'})
    @patch('urllib.request.build_opener')
    def test_offline_flag_blocks_both_service_clients_before_credentials(self, opener):
        with self.assertRaisesRegex(api.APIError, 'offline'):
            api.graph('any-id')
        with self.assertRaisesRegex(api.APIError, 'offline'):
            api.eleven('user/subscription')
        opener.assert_not_called()

    @patch.dict(os.environ, {'DRACK_OFFLINE': 'true'})
    @patch('agent_state.subprocess.run')
    def test_offline_flag_blocks_remote_journal_read_and_write(self, run):
        for command in ('ls-remote', 'fetch', 'push'):
            with self.subTest(command=command), self.assertRaisesRegex(RuntimeError, 'offline'):
                agent_state.git(command, 'origin')
        run.assert_not_called()

    @patch('master_agent.publish', return_value='new-id')
    @patch('master_agent.prepare', return_value='container')
    @patch('master_agent.hosted_asset', return_value='https://example.test/asset')
    @patch('master_agent.graph', return_value={'data': []})
    def test_v3_short_faq_preserves_durable_claim_and_experiment_metadata(self, graph, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        saved_states = []
        journal.save.side_effect = lambda: saved_states.append(copy.deepcopy(journal.data))
        entry, status = master.release(journal, self.draft, self.now.date(), dt.date(2026, 12, 10), self.now, 'faq')
        self.assertEqual(entry['status'], 'published')
        self.assertEqual(entry['experiment_variant'], 'A')
        self.assertEqual(entry['keyword'], 'Ethereum base fee')
        self.assertEqual(saved_states[0]['posts']['2026-12-16:faq']['status'], 'pending')
        publish.assert_called_once_with('container')

    @patch('master_agent.prepare')
    def test_experimental_faq_does_not_take_over_news_slot(self, prepare):
        morning = self.now.replace(hour=7, minute=45)
        with self.assertRaisesRegex(RuntimeError, 'hanya untuk Crypto News'):
            master.release(Mock(data={'posts': {}}), self.draft, self.now.date(), dt.date(2026, 12, 10), morning, 'news')
        prepare.assert_not_called()

    def test_preview_can_never_be_published_even_with_forged_checks(self):
        for field in ({'preview_only': True}, {'preview_only': 1}, {'preview_only': 'true'},
                      {'preview_only': 'false'}, {'preview_only': None}, {'status': 'draft'},
                      {'status': 'candidate'}, {'status': 'preview'}, {'audio_mode': 'silent-preview'},
                      {'preview_only': False, 'status': 'approved', 'audio_mode': 'silent-preview'},
                      {'publish_ready': False}, {'publish_ready': 'true'}):
            with self.subTest(field=field), self.assertRaisesRegex(RuntimeError, 'preview'):
                master.validate_draft({**self.draft, **field}, self.now)

    @patch('master_agent.publish')
    @patch('master_agent.prepare')
    @patch('master_agent.hosted_asset')
    def test_silent_preview_is_blocked_before_any_host_or_publish_calls(self, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        preview = {**self.draft, 'audio_mode': 'silent-preview', 'preview_only': False, 'status': 'approved'}
        with self.assertRaisesRegex(RuntimeError, 'preview'):
            master.release(journal, preview, self.now.date(), dt.date(2026, 12, 10), self.now, 'faq')
        self.assertEqual(journal.data['posts'], {})
        journal.save.assert_not_called()
        hosted.assert_not_called()
        prepare.assert_not_called()
        publish.assert_not_called()

    def test_unknown_profile_is_not_interpreted_as_legacy(self):
        for profile in ('v33', 'V3', '', None):
            with self.subTest(profile=profile), self.assertRaisesRegex(RuntimeError, 'Profil produksi'):
                master.validate_draft({**self.draft, 'production_profile': profile}, self.now)

    @patch('master_agent.publish')
    @patch('master_agent.prepare')
    @patch('master_agent.hosted_asset')
    def test_v3_target_mismatch_is_blocked_even_when_inside_the_duration_band(self, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        mismatch = {**self.draft, 'target_duration_seconds': 20, 'duration_seconds': 22}
        with self.assertRaisesRegex(ValueError, 'berbeda dari target'):
            master.release(journal, mismatch, self.now.date(), dt.date(2026, 12, 10), self.now, 'faq')
        self.assertEqual(journal.data['posts'], {})
        hosted.assert_not_called()
        prepare.assert_not_called()
        publish.assert_not_called()

    @patch('master_agent.publish')
    @patch('master_agent.prepare', return_value='container')
    @patch('master_agent.hosted_asset', return_value='https://example.test/asset')
    @patch('master_agent.graph', return_value={'data': []})
    def test_claim_save_failure_prevents_instagram_publication(self, graph, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        journal.save.side_effect = RuntimeError('Fixture state push rejected')
        with self.assertRaisesRegex(RuntimeError, 'state push rejected'):
            master.release(journal, self.draft, self.now.date(), dt.date(2026, 12, 10), self.now, 'faq')
        self.assertEqual(journal.data['posts']['2026-12-16:faq']['status'], 'pending')
        journal.save.assert_called_once()
        publish.assert_not_called()

    @patch.dict(os.environ, {'DRACK_V3_ENABLED': 'true'})
    @patch('master_agent.capture_insight_snapshots', side_effect=RuntimeError('fixture outage'))
    def test_insights_failure_is_optional_and_preserves_journal(self, capture):
        journal = Mock(data={'posts': {'existing': {'id': 'old', 'status': 'published'}}})
        old = copy.deepcopy(journal.data)
        self.assertEqual(master.collect_growth([], self.now, journal), {})
        self.assertEqual(journal.data, old)

    @patch.dict(os.environ, {'DRACK_V3_ENABLED': 'false'})
    @patch('master_agent.capture_insight_snapshots')
    @patch('master_agent.build_experiment')
    def test_feature_flag_disables_optional_work_without_stopping_scheduler(self, plan, capture):
        journal = Mock(data={'posts': {}})
        self.assertEqual(master.collect_growth([], self.now, journal), {})
        master.growth_plan(journal, {}, self.now.date(), self.now)
        self.assertEqual(master.active_publication_slot(self.now), 'faq')
        capture.assert_not_called()
        plan.assert_not_called()

    @patch.dict(os.environ, {'DRACK_V3_ENABLED': 'true', 'DRACK_START_DATE': '2026-12-10'})
    @patch('master_agent.snapshot', side_effect=AssertionError('Live Instagram called'))
    @patch('master_agent.Journal', side_effect=AssertionError('Remote journal called'))
    @patch('master_agent.discover', side_effect=AssertionError('Live RSS called'))
    def test_evaluation_cli_fixture_writes_reports_and_drafts_without_live_calls(self, discover, journal, snapshot):
        fixture = {
            'now': self.now.isoformat(),
            'account': {'username': 'drack.news', 'followers_count': 6, 'follows_count': 4, 'media_count': 20},
            'media': [{'id': 'faq-fixture', 'timestamp': (self.now - dt.timedelta(hours=24)).isoformat(),
                       'media_product_type': 'REELS', 'like_count': 1, 'comments_count': 1, 'caption': 'Previous FAQ'}],
            'state': {'posts': {'2026-12-15:faq': {'id': 'faq-fixture', 'status': 'published', 'format': 'Crypto FAQ',
                                               'hook_variant': 'question-first', 'duration_seconds': 32}}, 'reports': {}},
            'insights': {'faq-fixture': {'reach': 200, 'views': 250, 'follows': 2, 'shares': 3,
                                       'saved': 4, 'ig_reels_avg_watch_time': 16000}},
        }
        with tempfile.TemporaryDirectory() as tmp:
            path, output = Path(tmp) / 'fixture.json', Path(tmp) / 'out'
            path.write_text(json.dumps(fixture))
            with patch.object(master, 'OUTPUT', output), patch('sys.argv', [
                    'master_agent.py', 'evaluation', '--offline-fixture', str(path)]), redirect_stdout(io.StringIO()):
                master.main()
            for name in ('daily.md', 'seo.md', 'v3-experiment.json', 'v3-recommendation.json', 'offline-state.json'):
                self.assertTrue((output / name).exists(), name)
            state = json.loads((output / 'offline-state.json').read_text())
            entry = state['posts']['2026-12-15:faq']
            self.assertEqual(entry['status'], 'published')
            self.assertEqual(entry['score_24h'], 4)
            self.assertEqual(entry['insights']['24h']['metrics']['follows'], 2)
            self.assertIn('growth_v3', state)

    @patch('master_agent.snapshot')
    def test_offline_fixture_cannot_be_combined_with_live_publishing(self, snapshot):
        with patch('sys.argv', ['master_agent.py', 'scheduled-publish', '--live', '--offline-fixture', 'unused']), \
                self.assertRaises(SystemExit):
            master.main()
        snapshot.assert_not_called()

    def test_automation_cron_and_publication_slot_contract(self):
        workflow = (master.ROOT / '.github/workflows/drack-master.yml').read_text()
        self.assertIn("cron: '45 0 * * *'", workflow)
        self.assertIn("cron: '0 1 * * *'", workflow)
        self.assertNotIn("cron: '0 12 * * *'", workflow)
        self.assertIn("cron: '10 1 * * *'", workflow)
        publisher_condition = workflow.split('  scheduled:\n', 1)[1].split('    permissions:', 1)[0]
        self.assertIn("inputs.recover_morning && !inputs.recover_faq && inputs.phase == 'morning'", publisher_condition)
        self.assertNotIn("inputs.phase == 'extra'", publisher_condition)
        self.assertIn('cancel-in-progress: false', workflow)
        self.assertEqual(master.SLOTS, {'news': ('Crypto News', dt.time(7, 45)), 'faq': ('Crypto FAQ', dt.time(19))})
        self.assertEqual(agent_state.REF, 'refs/heads/drack-v2-state')


if __name__ == '__main__':
    unittest.main()
