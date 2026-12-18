import datetime as dt
import unittest
from unittest.mock import Mock, patch

from master_agent import active_publication_slot, campaign, duplicate, main, release, validate_draft
from ig_report import WIB


class MasterAgentTest(unittest.TestCase):
    def setUp(self):
        self.start = dt.date(2026, 12, 10)
        self.now = dt.datetime(2026, 12, 10, 19, 0, tzinfo=WIB)
        self.today = self.now.date()
        self.manifest = {
            'format': 'Crypto FAQ', 'language': 'en', 'story_id': 'bitcoin-quantum', 'duration_seconds': 43.83,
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

    def test_scheduled_publication_uses_actual_wib_window(self):
        day = dt.datetime(2026, 12, 14, tzinfo=WIB)
        for hour, minute, expected in (
            (0, 0, None), (7, 44, None), (7, 45, 'news'),
            (10, 7, 'news'), (18, 59, 'news'), (19, 0, 'faq'), (23, 59, 'faq'),
        ):
            with self.subTest(hour=hour, minute=minute):
                now = day.replace(hour=hour, minute=minute).astimezone(dt.timezone.utc)
                self.assertEqual(active_publication_slot(now), expected)

    def test_news_only_window_and_evening_recovery_rejection(self):
        morning = dt.datetime(2026, 12, 18, 7, 45, tzinfo=WIB)
        evening = morning.replace(hour=19, minute=0)
        self.assertIsNone(active_publication_slot(morning - dt.timedelta(minutes=1)))
        self.assertEqual(active_publication_slot(morning), 'news')
        self.assertEqual(active_publication_slot(morning.replace(hour=11, minute=59)), 'news')
        self.assertIsNone(active_publication_slot(morning.replace(hour=12, minute=0)))
        for slot in ('news', 'faq', 'extra'):
            with self.subTest(slot=slot):
                entry, _ = release(Mock(), {}, evening.date(), self.start, evening, slot)
                self.assertEqual(entry, {})
        media = [{'timestamp': '2026-12-18T00:20:00Z', 'caption': 'Other topic'}]
        self.assertTrue(duplicate(media, morning.date(), 'New caption', 'New topic', self.start, 'news'))

    @patch('master_agent.graph', return_value={'data': []})
    @patch('master_agent.hosted_asset', return_value='https://example.com/media')
    @patch('master_agent.prepare', return_value='test-container')
    @patch('master_agent.publish', return_value='test-id')
    @patch('master_agent.wait_until')
    @patch('master_agent.utc_now')
    def test_morning_prepares_before_opening_but_publishes_at_opening(
            self, clock, wait, publish_media, prepare_media, hosted, graph):
        early = dt.datetime(2026, 12, 19, 7, 38, tzinfo=WIB)
        opening = early.replace(minute=45)
        accepting = opening + dt.timedelta(seconds=1)
        clock.side_effect = [opening - dt.timedelta(seconds=20), opening, accepting]
        draft = dict(self.manifest, format='Crypto News', duration_seconds=60,
                     verified_at=early.isoformat(), publish_after=opening.isoformat(),
                     source_domains=['example.gov', 'example.org'])
        states = []
        trace = []
        journal = Mock(data={'posts': {}})
        journal.save.side_effect = lambda: states.append(journal.data['posts']['2026-12-19:news']['status'])
        prepare_media.side_effect = lambda *a, **kw: trace.append('prepare') or 'test-container'
        wait.side_effect = lambda target: trace.append(target)
        publish_media.side_effect = lambda container: trace.append('publish') or 'test-id'
        entry, _ = release(journal, draft, early.date(), self.start, early, 'news')
        self.assertEqual(trace, ['prepare', opening - dt.timedelta(seconds=20), opening, 'publish'])
        self.assertEqual(states, ['pending', 'published'])
        self.assertEqual(entry['published_at'], accepting.isoformat())

    @patch('master_agent.prepare')
    def test_preparation_before_0735_or_for_faq_is_rejected(self, prepare_media):
        early = dt.datetime(2026, 12, 19, 7, 34, tzinfo=WIB)
        self.assertEqual(release(Mock(), {}, early.date(), self.start, early, 'news')[0], {})
        self.assertEqual(release(Mock(), {}, early.date(), self.start, early.replace(minute=38), 'faq')[0], {})
        prepare_media.assert_not_called()

    def test_local_slot_respects_december_11_faq_first(self):
        morning = dt.datetime(2026, 12, 11, 7, 45, tzinfo=WIB)
        self.assertEqual(active_publication_slot(morning), 'faq')
        self.assertEqual(active_publication_slot(morning.replace(hour=19, minute=0)), 'news')

    @patch('master_agent.snapshot')
    @patch('master_agent.Journal')
    @patch('master_agent.dt.datetime', wraps=dt.datetime)
    @patch.dict('master_agent.os.environ', {'DRACK_START_DATE': '2026-12-10', 'DRACK_ENABLED': 'true'})
    @patch('sys.argv', ['master_agent.py', 'scheduled-publish', '--live'])
    def test_scheduled_recheck_of_published_slot_skips_instagram(self, clock, journal, snapshot):
        clock.now.return_value = dt.datetime(2026, 12, 14, 10, 7, tzinfo=WIB)
        journal.return_value.data = {'posts': {'2026-12-14:news': {'status': 'published'}}}
        main()
        snapshot.assert_not_called()
        journal.return_value.save.assert_not_called()

    def test_existing_slot_blocks_even_if_caption_differs(self):
        media = [{'timestamp': '2026-12-09T18:00:00+0000', 'caption': 'Different story'}]
        self.assertTrue(duplicate(media, self.today, 'New caption', 'different topic', self.start, 'news'))

    def test_existing_topic_blocks_on_later_day(self):
        media = [{'timestamp': '2026-12-10T09:00:00+0000', 'caption': 'Bitcoin Quantum Risk explained\nNew model'}]
        self.assertTrue(duplicate(media, self.today + dt.timedelta(days=1), 'Alternative caption',
                                  self.manifest['keyword'], self.start, 'faq'))

    def test_faq_slot_accepts_a_different_news_reel_on_the_same_day(self):
        media = [{'timestamp': '2026-12-10T00:45:00+0000', 'caption': 'Another news story'}]
        self.assertFalse(duplicate(media, self.today, self.manifest['caption'],
                                   self.manifest['keyword'], self.start, 'faq'))

    def test_news_slot_rejects_faq_and_wrong_duration(self):
        journal = Mock(data={'posts': {}})
        morning = self.now.replace(hour=7, minute=45)
        with self.assertRaisesRegex(RuntimeError, 'hanya untuk Crypto News'):
            release(journal, self.manifest, self.today, self.start, morning, 'news')
        news = {**self.manifest, 'format': 'Crypto News', 'duration_seconds': 45}
        with self.assertRaisesRegex(RuntimeError, 'Durasi Crypto News'):
            release(journal, news, self.today, self.start, morning, 'news')

    @patch('master_agent.publish', return_value='faq-id')
    @patch('master_agent.prepare', return_value='faq-container')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph', return_value={'data': [
        {'id': 'news-id', 'timestamp': '2026-12-10T00:45:00+0000', 'caption': 'Other topic'}
    ]})
    def test_news_claim_does_not_consume_the_faq_slot(self, graph, hosted, prepare, publish):
        morning_key = f'{self.today}:news'
        news = dict(id='news-id', status='published', format='Crypto News', story_id='other-story', digest='c' * 64)
        journal = Mock(data={'posts': {morning_key: news}})
        entry, _ = release(journal, self.manifest, self.today, self.start, self.now, 'faq')
        self.assertEqual(entry['id'], 'faq-id')
        self.assertIs(journal.data['posts'][morning_key], news)
        self.assertEqual(journal.data['posts'][f'{self.today}:faq']['status'], 'published')

    @patch('master_agent.publish', return_value='fed-id')
    @patch('master_agent.prepare', return_value='fed-container')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph', return_value={'data': []})
    def test_transition_morning_honors_fed_duration(self, graph, hosted, prepare, publish):
        morning = self.now.replace(hour=7, minute=45)
        draft = {**self.manifest, 'format': 'Crypto News', 'duration_seconds': 45,
                 'verified_at': morning.isoformat(), 'source_domains': ['federalreserve.gov', 'reuters.com']}
        journal = Mock(data={'posts': {}})
        entry, _ = release(journal, draft, self.today, self.start, morning, 'news', transition_day=True)
        self.assertEqual(entry['id'], 'fed-id')
        self.assertEqual(journal.data['posts'][f'{self.today}:news']['status'], 'published')

    def test_incomplete_draft_is_rejected(self):
        self.manifest['checks']['safe_area'] = False
        with self.assertRaisesRegex(RuntimeError, 'safe_area'):
            validate_draft(self.manifest, self.now)

    @patch('master_agent.prepare')
    @patch('master_agent.hosted_asset')
    def test_evening_slot_stays_queued_in_the_morning(self, hosted, prepare):
        journal = Mock(data={'posts': {}})
        self.manifest['publish_after'] = '2026-12-10T19:00:00+07:00'
        morning = self.now.replace(hour=7, minute=45)
        entry, status = release(journal, self.manifest, self.today, self.start, morning, 'faq')
        self.assertEqual(entry, {})
        self.assertIn('belum dibuka', status)
        hosted.assert_not_called()
        prepare.assert_not_called()
        journal.save.assert_not_called()

    @patch('master_agent.publish')
    @patch('master_agent.prepare', return_value='container-1')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph', return_value={'data': []})
    def test_ambiguous_publish_preserves_claim(self, graph, hosted, prepare, publish):
        journal = Mock(data={'posts': {}})
        journal.save.side_effect = lambda: self.assertEqual(journal.data['posts'][f'{self.today}:faq']['status'], 'pending')
        publish.side_effect = RuntimeError('network timeout')
        with self.assertRaisesRegex(RuntimeError, 'timeout'):
            release(journal, self.manifest, self.today, self.start, self.now, 'faq')
        with self.assertRaisesRegex(RuntimeError, 'belum direkonsiliasi'):
            release(journal, self.manifest, self.today, self.start, self.now, 'faq')
        publish.assert_called_once()

    @patch('master_agent.publish')
    @patch('master_agent.prepare', return_value='container-1')
    @patch('master_agent.hosted_asset', return_value='https://example.org/artifact')
    @patch('master_agent.graph')
    def test_late_legacy_post_blocks_publish(self, graph, hosted, prepare, publish):
        graph.side_effect = [{'data': []}, {'data': [
            {'id': 'legacy', 'timestamp': '2026-12-10T12:00:00+0000', 'caption': 'Earlier post'}
        ]}]
        journal = Mock(data={'posts': {}})
        entry, _ = release(journal, self.manifest, self.today, self.start, self.now, 'faq')
        self.assertEqual(entry['status'], 'blocked')
        publish.assert_not_called()


if __name__ == '__main__':
    unittest.main()
