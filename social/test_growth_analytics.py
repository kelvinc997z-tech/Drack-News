import copy
import unittest

from growth_analytics import (cohort_summary, composite_score, duration_band, finite_number,
                              numeric_rates, snapshot_metrics)


def entry(metrics, age=24, checkpoint='24h', duration=20, hook='question-first'):
    return {'id': 'one', 'status': 'published', 'format': 'Crypto FAQ', 'hook_variant': hook,
            'duration_seconds': duration, 'keyword': 'Ethereum gas fees',
            'insights': {checkpoint: {'observed_at': '2026-12-15T12:00:00+00:00',
                                     'age_hours': age, 'metrics': metrics}}}


class GrowthAnalyticsTest(unittest.TestCase):
    def test_missing_metrics_are_not_zero_and_real_zero_is_retained(self):
        rates = numeric_rates({'reach': 200, 'follows': 0, 'saved': 2}, 20)
        self.assertEqual(rates['follows_per_1000'], 0)
        self.assertEqual(rates['saved_per_1000'], 10)
        self.assertIsNone(rates['shares_per_1000'])
        self.assertIsNone(rates['watch_percent'])

    def test_zero_reach_has_no_conversion_rate(self):
        rates = numeric_rates({'reach': 0, 'follows': 0, 'ig_reels_avg_watch_time': 12000}, 20)
        self.assertIsNone(rates['follows_per_1000'])
        self.assertEqual(rates['watch_percent'], 60)

    def test_invalid_numbers_do_not_contaminate_metrics(self):
        for bad in (None, True, False, '10', -1, float('nan'), float('inf'), -float('inf'), 10 ** 1000):
            with self.subTest(value=str(bad)[:20]):
                self.assertIsNone(finite_number(bad))
                self.assertIsNone(numeric_rates({'reach': bad, 'follows': 1}, 20)['follows_per_1000'])
        rates = numeric_rates({'reach': 1e-308, 'follows': 1e308}, 20)
        self.assertIsNone(rates['follows_per_1000'])

    def test_watch_ratio_converts_ms_and_does_not_claim_completion(self):
        self.assertEqual(numeric_rates({'ig_reels_avg_watch_time': 25000}, 20)['watch_percent'], 125)
        for duration in (0, -1, None, True, float('nan')):
            self.assertIsNone(numeric_rates({'ig_reels_avg_watch_time': 25000}, duration)['watch_percent'])

    def test_composite_requires_complete_coverage_and_uses_fixed_anchors(self):
        metrics = {'reach': 100, 'follows': 1, 'shares': 1, 'saved': 1,
                   'ig_reels_avg_watch_time': 12000, 'like_count': 4, 'comments_count': 1}
        self.assertEqual(composite_score(metrics, 20), {'score': 100.0, 'coverage': 1.0, 'missing_components': []})
        del metrics['follows']
        partial = composite_score(metrics, 20)
        self.assertIsNone(partial['score'])
        self.assertEqual(partial['coverage'], 0.6)
        metrics['follows'] = 0
        self.assertEqual(composite_score(metrics, 20)['score'], 60.0)

    def test_duration_bands_have_no_decimal_gaps(self):
        for seconds, expected in ((18, '18-22s'), (22, '18-22s'), (22.5, '22-30s'),
                                  (29.99, '22-30s'), (30, '30-35s'), (35, '30-35s'),
                                  (35.01, '35-45s'), (60, '45-60s'), (0, 'unknown')):
            self.assertEqual(duration_band(seconds), expected)

    def test_snapshot_requires_real_timestamp_and_checkpoint_window(self):
        record = entry({'reach': 100, 'follows': 1})
        self.assertEqual(snapshot_metrics(record)['follows'], 1)
        record['insights']['24h']['age_hours'] = 48
        self.assertIsNone(snapshot_metrics(record))
        record['insights']['24h']['age_hours'] = 24
        record['insights']['24h']['observed_at'] = '2026-12-15T12:00:00'
        self.assertIsNone(snapshot_metrics(record))
        with self.assertRaises(ValueError):
            snapshot_metrics(record, '48h')

    def test_cohorts_separate_checkpoints_missing_and_real_zeros(self):
        first = entry({'reach': 100, 'follows': 0, 'shares': 2})
        first['insights']['72h'] = {'observed_at': '2026-12-17T12:00:00+00:00',
                                   'age_hours': 72, 'metrics': {'reach': 500, 'follows': 5}}
        second = entry({'reach': 200, 'follows': 2})
        third = entry({'reach': 300})
        ledger = {'first': first, 'second': second, 'third': third}
        before = copy.deepcopy(ledger)
        group = cohort_summary(ledger)[0]
        self.assertEqual(group['n'], 3)
        self.assertEqual(group['metrics']['follows_per_1000'], {'median': 5.0, 'n': 2})
        self.assertEqual(group['metrics']['shares_per_1000'], {'median': 20.0, 'n': 1})
        self.assertEqual(cohort_summary(ledger, '72h')[0]['metrics']['follows_per_1000'], {'median': 10.0, 'n': 1})
        self.assertEqual(ledger, before)

    def test_pending_entries_are_not_performance_evidence(self):
        record = entry({'reach': 100, 'follows': 10})
        record['status'] = 'pending'
        self.assertIsNone(snapshot_metrics(record))
        self.assertEqual(cohort_summary({'record': record}), [])

    def test_topic_groups_do_not_pool_different_subjects(self):
        first = entry({'reach': 100, 'follows': 1})
        second = entry({'reach': 100, 'follows': 10})
        second['keyword'] = 'Seed phrases'
        groups = cohort_summary({'a': first, 'b': second}, group_by=('format', 'topic'))
        self.assertEqual(len(groups), 2)
        self.assertEqual({row['cohort']['topic'] for row in groups}, {'Ethereum gas fees', 'Seed phrases'})


if __name__ == '__main__':
    unittest.main()
