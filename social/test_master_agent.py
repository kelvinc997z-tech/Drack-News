import datetime as dt
import unittest
from unittest.mock import Mock, patch

from master_agent import campaign, duplicate, release, validate_draft
from ig_report import WIB


class MasterAgentTest(unittest.TestCase):
    def setUp(self):
        self.start = dt.date(2026, 12, 10)
        self.now = dt.datetime(2026, 12, 10, 7, 45, tzinfo=WIB)
        self.today = self.now.date()
        self.manifest = {
            'format': 'Crypto FAQ', 'language': 'en', 'story_id': 'bitcoin-quantum',
            'keyword': 'Bitcoin quantum risk', 'caption': 'Bitcoin quantum risk explained by @drack.news. #BTC #FAQ #Quantum',
            'checks': dict.fromkeys(('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights'), True),
            'video': 'bitcoin-quantum.mp4', 'cover': 'bitcoin-quantum.jpg',
            'video_sha256': 'a' * 64, 'cover_sha256': 'b' * 64,
        }

    def test_campaign_contains_exactly_30_wib_dates(self):
        self.assertFalse(campaign(self.start - dt.timedelta(days=1), self.start))
        self.assertTrue(campaign(self.start, self.start))
        self.assertTrue(campaign(self.start + dt.timedelta(days=29), self.start))
        self.assertFalse(campaign(self.start + dt.timedelta(days=30), self.start))

    def test_existing_slot_blocks_even_if_caption_differs(self):
        media = [{'timestamp': '2026-12-09T18:00:00+0000', 'caption': 'Different story'}]
        self.assertTrue(duplicate(media, self.today, 'New caption', 'different topic', self.start))

    def test_existing_topic_blocks_on_later_day(self):
        media = [{'timestamp': '2026-12-10T09:00:00+0000', 'caption': 'Bitcoin Quantum Risk explained\nNew model'}]
        self.assertTrue(duplicate(media, self.today + dt.timedelta(days=1), 'Alternative caption',
                                  self.manifest['keyword'], self.start))

    def test_incomplete_draft_is_rejected(self):
        self.manifest['checks']['safe_area'] = False
        with self.assertRaisesRegex(RuntimeError, 'safe_area'):
            validate_draft(self.manifest, self.now)

    @patch('master_agent.prepare')
    @patch('master_agent.hosted_asset')
    def test_evening_slot_stays_queued_in_the_morning(self, hosted, prepare):
        journal = Mock(data={'posts': {}})
        self.manifest['publish_after'] = '2026-12-10T19:00:00+07:00'
        entry, status = release(journal, self.manifest, self.today, self.start, self.now)
        self.assertEqual(entry, {})
        self.assertIn('19.00 WIB', status)
        hosted.assert_not_called()
        prepare.assert_not_called()
        journal.save.assert_not_called()

    @patch('master_agent.publish')
    @patch('master_agent.prepare', return_value='container-1')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph', return_value={'data': []})
    def test_ambiguous_publish_preserves_claim(self, graph, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        journal.save.side_effect = lambda: self.assertEqual(journal.data['posts'][str(self.today)]['status'], 'pending')
        publish.side_effect = RuntimeError('network timeout')
        with self.assertRaisesRegex(RuntimeError, 'timeout'):
            release(journal, self.manifest, self.today, self.start, self.now)
        with self.assertRaisesRegex(RuntimeError, 'belum direkonsiliasi'):
            release(journal, self.manifest, self.today, self.start, self.now)
        publish.assert_called_once()

    @patch('master_agent.publish')
    @patch('master_agent.prepare', return_value='container-1')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph')
    def test_late_legacy_post_blocks_publish(self, graph, hosted, prepare, publish):
        graph.side_effect = [{'data': []}, {'data': [
            {'id': 'legacy', 'timestamp': '2026-12-10T00:00:00+0000', 'caption': 'Earlier post'}
        ]}]
        journal = Mock(data={'posts': {}})
        entry, _ = release(journal, self.manifest, self.today, self.start, self.now)
        self.assertEqual(entry['status'], 'blocked')
        publish.assert_not_called()


if __name__ == '__main__':
    unittest.main()
