import contextlib
import datetime as dt
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import Mock, patch

import ig_report
from api import APIError

NOW = dt.datetime(2026, 12, 15, 12, tzinfo=dt.timezone.utc)
ACCOUNT = {'username': 'drack.news', 'followers_count': 6, 'follows_count': 4, 'media_count': 20}


def item(media_id='one', age=24):
    return {'id': media_id, 'timestamp': (NOW - dt.timedelta(hours=age)).isoformat(),
            'media_product_type': 'REELS', 'like_count': 0, 'comments_count': 0, 'caption': 'A FAQ'}


def ledger(media_ids=('one',)):
    return {media_id: {'id': media_id, 'status': 'published', 'format': 'Crypto FAQ',
                      'hook_variant': 'question-first', 'duration_seconds': 20, 'story_id': media_id}
            for media_id in media_ids}


def complete():
    return {'views': 200, 'reach': 100, 'follows': 0, 'shares': 0, 'saved': 0, 'ig_reels_avg_watch_time': 12000}


class SnapshotTest(unittest.TestCase):
    def test_capture_both_checkpoints_and_preserve_legacy_score(self):
        state = ledger(('day1', 'day3'))
        state['day1']['score_24h'] = 4
        fetch = Mock(return_value=(complete(), ''))
        cache = ig_report.capture_insight_snapshots([item('day1', 24.25), item('day3', 72.5)], NOW, state, fetch)
        self.assertEqual(len(cache), 2)
        self.assertEqual(state['day1']['score_24h'], 4)
        self.assertEqual(state['day1']['insights']['24h']['age_hours'], 24.25)
        self.assertEqual(state['day3']['insights']['72h']['age_hours'], 72.5)
        self.assertNotIn('24h', state['day3']['insights'])
        self.assertEqual(state['day1']['insights']['24h']['missing_metrics'], [])
        ig_report.capture_insight_snapshots([item('day1', 24.25)], NOW + dt.timedelta(hours=1), state, fetch)
        self.assertEqual(fetch.call_count, 2)

    def test_partial_retry_preserves_observations_and_never_mixes_ages(self):
        state = ledger()
        media = [item(age=23)]
        fetch = Mock(side_effect=[({'reach': 100, 'follows': 0}, ''),
                                  ({**complete(), 'reach': 200, 'follows': 2}, '')])
        ig_report.capture_insight_snapshots(media, NOW, state, fetch)
        ig_report.capture_insight_snapshots(media, NOW + dt.timedelta(minutes=30), state, fetch)
        self.assertEqual(fetch.call_count, 1)
        ig_report.capture_insight_snapshots(media, NOW + dt.timedelta(hours=1), state, fetch)
        stored = state['one']['insights']['24h']
        self.assertEqual(stored['attempts'], 2)
        self.assertEqual(stored['metrics']['reach'], 200)
        self.assertEqual(stored['metrics']['follows'], 2)
        self.assertEqual(stored['observations'][0]['metrics']['follows'], 0)
        self.assertEqual(stored['observations'][0]['metrics']['reach'], 100)
        self.assertEqual(stored['age_hours'], 24)

    def test_retry_does_not_fill_missing_metric_with_stale_denominator(self):
        state = ledger()
        media = [item(age=23)]
        fetch = Mock(side_effect=[({'reach': 100}, ''), ({'follows': 1}, '')])
        ig_report.capture_insight_snapshots(media, NOW, state, fetch)
        ig_report.capture_insight_snapshots(media, NOW + dt.timedelta(hours=1), state, fetch)
        metrics = state['one']['insights']['24h']['metrics']
        self.assertIn('follows', metrics)
        self.assertNotIn('reach', metrics)
        self.assertEqual(ig_report.comparable_rates(metrics, 20), [])

    def test_retry_count_is_bounded(self):
        state = ledger()
        fetch = Mock(return_value=({}, ''))
        media = [item(age=20)]
        for hours in range(7):
            ig_report.capture_insight_snapshots(media, NOW + dt.timedelta(hours=hours), state, fetch)
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(state['one']['insights']['24h']['attempts'], 3)

    def test_bounds_pending_future_and_invalid_timestamps_do_not_fetch(self):
        state = ledger(('young', 'late', 'future', 'broken', 'pending'))
        state['pending']['status'] = 'pending'
        media = [item('young', 19.99), item('late', 77.01), item('future', -1), item('broken'), item('pending')]
        media[3]['timestamp'] = 'bad'
        fetch = Mock()
        ig_report.capture_insight_snapshots(media, NOW, state, fetch)
        fetch.assert_not_called()

    def test_window_boundaries_inclusive(self):
        ids = ('a', 'b', 'c', 'd')
        state = ledger(ids)
        ig_report.capture_insight_snapshots([item(name, age) for name, age in zip(ids, (20, 29, 68, 77))],
                                            NOW, state, Mock(return_value=(complete(), '')))
        self.assertEqual(set(state['a']['insights']), {'24h'})
        self.assertEqual(set(state['b']['insights']), {'24h'})
        self.assertEqual(set(state['c']['insights']), {'72h'})
        self.assertEqual(set(state['d']['insights']), {'72h'})

    def test_capture_cap_and_fatal_error_bound_network_cost(self):
        ids = tuple(str(n) for n in range(8))
        state = ledger(ids)
        fetch = Mock(return_value=(complete(), ''))
        ig_report.capture_insight_snapshots([item(name) for name in ids], NOW, state, fetch)
        self.assertEqual(fetch.call_count, 4)
        state = ledger(ids)
        fetch = Mock(side_effect=APIError('Instagram Graph API', 500))
        ig_report.capture_insight_snapshots([item(name) for name in ids], NOW, state, fetch)
        self.assertEqual(fetch.call_count, 1)
        self.assertIn('HTTP 500', state['0']['insights']['24h']['last_error'])

    def test_invalid_values_remain_missing_not_zero(self):
        state = ledger()
        fetch = Mock(return_value=({'reach': None, 'follows': False, 'views': float('nan'), 'saved': -1}, ''))
        ig_report.capture_insight_snapshots([item()], NOW, state, fetch)
        metrics = state['one']['insights']['24h']['metrics']
        self.assertEqual(metrics, {'like_count': 0, 'comments_count': 0})
        self.assertIn('reach', state['one']['insights']['24h']['missing_metrics'])


class ReportTest(unittest.TestCase):
    def test_report_captures_74_hour_insight_only_once(self):
        state = ledger()
        fetch = Mock(return_value=(complete(), ''))
        result = ig_report.report(ACCOUNT, [item(age=74)], [], NOW, ledger=state, insights_fetcher=fetch)
        self.assertEqual(fetch.call_count, 1)
        self.assertIn('72h', result)
        self.assertIn('60.0%', result)
        self.assertIn('bukan completion rate', result)

    def test_provided_cache_avoids_network_and_preserves_real_zero(self):
        fetch = Mock(side_effect=AssertionError('network forbidden'))
        result = ig_report.report(ACCOUNT, [item()], [], NOW, ledger=ledger(),
                                 insight_cache={'one': ({'reach': 100, 'follows': 0}, '')},
                                 fetch_insights=False, insights_fetcher=fetch)
        fetch.assert_not_called()
        self.assertIn('follow dari Reel 0.0 per 1.000', result)

    def test_old_snapshot_is_labelled_with_observed_age(self):
        state = ledger()
        ig_report.capture_insight_snapshots([item()], NOW, state, Mock(return_value=(complete(), '')))
        result = ig_report.report(ACCOUNT, [item()], [], NOW + dt.timedelta(hours=20), ledger=state, fetch_insights=False)
        self.assertIn('umur 24.0 jam', result)
        self.assertIn('(44 jam)', result)

    def test_capture_legacy_score_zero_and_cli_timezone_are_preserved(self):
        state = ledger()
        state['one']['score_24h'] = 0
        media = item()
        media['like_count'] = 4
        ig_report.capture_24h_scores([media], NOW, state)
        self.assertEqual(state['one']['score_24h'], 0)
        self.assertEqual(ig_report.date({'date_utc': '2026-12-15T01:00:00+09:00'}), dt.date(2026, 12, 14))

    @patch('ig_report.snapshot', side_effect=AssertionError('network forbidden'))
    @patch('ig_report.media_insights', side_effect=AssertionError('network forbidden'))
    @patch('ig_report.graph', side_effect=AssertionError('network forbidden'))
    def test_offline_fixture_cli_wires_start_ledger_and_no_write(self, graph, insights, snapshot):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            fixture = {'account': ACCOUNT, 'media': [item()], 'now': NOW.isoformat(),
                       'insights': {'one': complete()}, 'start': '2026-12-10'}
            data = {'posts': ledger(), 'reports': {}, 'seo': {'keep': 'untouched'}}
            (root / 'fixture.json').write_text(json.dumps(fixture))
            (root / 'state.json').write_text(json.dumps(data))
            before = (root / 'state.json').read_bytes()
            argv = ['ig_report.py', '--fixture', str(root / 'fixture.json'), '--ledger', str(root / 'state.json'),
                    '--log', str(root / 'daily.csv'), '--no-write']
            output = io.StringIO()
            with patch('sys.argv', argv), contextlib.redirect_stdout(output):
                ig_report.main()
            self.assertIn('Hari kampanye 6/30', output.getvalue())
            self.assertIn('24h / Crypto FAQ / question-first / 18-22s', output.getvalue())
            self.assertEqual((root / 'state.json').read_bytes(), before)
            self.assertFalse((root / 'daily.csv').exists())
            snapshot.assert_not_called()
            insights.assert_not_called()
            graph.assert_not_called()

    @patch('ig_report.snapshot', side_effect=AssertionError('network forbidden'))
    def test_local_fixture_write_preserves_journal_and_saves_snapshots(self, snapshot):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            fixture = {'account': ACCOUNT, 'media': [item()], 'now': NOW.isoformat(), 'insights': {'one': complete()}}
            data = {'posts': ledger(), 'reports': {}, 'seo': {'keep': 'untouched'}}
            (root / 'fixture.json').write_text(json.dumps(fixture))
            (root / 'state.json').write_text(json.dumps(data))
            with patch('sys.argv', ['ig_report.py', '--fixture', str(root / 'fixture.json'), '--ledger', str(root / 'state.json'),
                                    '--log', str(root / 'daily.csv')]), contextlib.redirect_stdout(io.StringIO()):
                ig_report.main()
            after = json.loads((root / 'state.json').read_text())
            self.assertEqual(after['seo'], data['seo'])
            self.assertEqual(after['posts']['one']['status'], 'published')
            self.assertEqual(after['posts']['one']['insights']['24h']['metrics']['follows'], 0)
            self.assertTrue((root / 'daily.csv').exists())

    def test_unsupported_insight_is_missing_while_zero_is_valid(self):
        def response(path, metric):
            if metric == 'shares':
                raise APIError('Instagram', 400, 100)
            return {'data': [{'values': [{'value': 0}]}]}
        with patch('ig_report.graph', side_effect=response):
            values, reason = ig_report.media_insights(item())
        self.assertNotIn('shares', values)
        self.assertEqual(values['follows'], 0)
        self.assertEqual(reason, '')


if __name__ == '__main__':
    unittest.main()
