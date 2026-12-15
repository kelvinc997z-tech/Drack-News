"""Pure, missing-data-aware analytics shared by reports and growth planning.

Rates describe the observed Reel, not unique followers across all Reels. The
watch-time ratio is not a completion rate and may exceed 100% after replays.
The optional composite is a planning heuristic, never a publishing permission.
"""
import datetime as dt
import math
from statistics import median

CHECKPOINTS = {'24h': (24, 20, 29), '72h': (72, 68, 77)}
INSIGHT_METRICS = ('views', 'reach', 'saved', 'shares', 'ig_reels_avg_watch_time', 'follows')
ALL_METRICS = (*INSIGHT_METRICS, 'like_count', 'comments_count')
RATE_NAMES = ('follows_per_1000', 'shares_per_1000', 'saved_per_1000',
              'engagement_per_1000', 'watch_percent')
# Fixed policy anchors, not Instagram benchmarks. A score is withheld whenever
# any component is unavailable, so partial coverage cannot look like success.
SCORE_POLICY = {
    'follows_per_1000': (0.40, 10),
    'watch_percent': (0.25, 60),
    'shares_per_1000': (0.20, 10),
    'saved_per_1000': (0.10, 10),
    'engagement_per_1000': (0.05, 50),
}


def finite_number(value):
    """Accept real, finite, nonnegative observations, including a real zero."""
    if type(value) not in (int, float):
        return None
    try:
        return value if value >= 0 and math.isfinite(value) else None
    except OverflowError:
        return None


def clean_metrics(values):
    if not isinstance(values, dict):
        return {}
    return {name: value for name in ALL_METRICS
            if (value := finite_number(values.get(name))) is not None}


def aware_datetime(value):
    if not isinstance(value, str):
        return None
    try:
        parsed = dt.datetime.fromisoformat(value.replace('Z', '+00:00'))
        return parsed if parsed.tzinfo is not None and parsed.utcoffset() is not None else None
    except (ValueError, OverflowError):
        return None


def numeric_rates(values, duration):
    values = clean_metrics(values)
    rates = dict.fromkeys(RATE_NAMES)
    reach = values.get('reach')
    if reach is not None and reach > 0:
        for field in ('follows', 'shares', 'saved'):
            if field in values:
                rate = values[field] / reach * 1000
                rates[f'{field}_per_1000'] = finite_number(rate)
        if 'like_count' in values and 'comments_count' in values:
            engagement = (values['like_count'] / reach + values['comments_count'] / reach) * 1000
            rates['engagement_per_1000'] = finite_number(engagement)
    seconds = finite_number(duration)
    if seconds is not None and seconds > 0 and 'ig_reels_avg_watch_time' in values:
        rates['watch_percent'] = finite_number(values['ig_reels_avg_watch_time'] / seconds / 10)
    return rates


def composite_score(values, duration):
    rates = numeric_rates(values, duration)
    missing = [name for name in SCORE_POLICY if rates[name] is None]
    coverage = sum(weight for name, (weight, _) in SCORE_POLICY.items() if rates[name] is not None)
    score = None if missing else round(100 * sum(
        weight * min(rates[name] / anchor, 1) for name, (weight, anchor) in SCORE_POLICY.items()), 2)
    return {'score': score, 'coverage': round(coverage, 2), 'missing_components': missing}


def duration_band(duration):
    seconds = finite_number(duration)
    if seconds is None or seconds <= 0:
        return 'unknown'
    if seconds < 18:
        return 'under-18s'
    if seconds <= 22:
        return '18-22s'
    if seconds < 30:
        return '22-30s'
    if seconds <= 35:
        return '30-35s'
    if seconds <= 45:
        return '35-45s'
    if seconds <= 60:
        return '45-60s'
    return 'over-60s'


def snapshot_metrics(entry, checkpoint='24h'):
    """Read only a timestamped observation inside its documented age window."""
    if checkpoint not in CHECKPOINTS:
        raise ValueError('Checkpoint must be 24h or 72h')
    if not isinstance(entry, dict) or entry.get('status') not in (None, 'published'):
        return None
    insights = entry.get('insights', {})
    snapshot = insights.get(checkpoint) if isinstance(insights, dict) else None
    if not isinstance(snapshot, dict):
        return None
    age = finite_number(snapshot.get('age_hours'))
    target, lower, upper = CHECKPOINTS[checkpoint]
    if age is None or not lower <= age <= upper or aware_datetime(snapshot.get('observed_at')) is None:
        return None
    if snapshot.get('checkpoint_hours', target) != target:
        return None
    return clean_metrics(snapshot.get('metrics'))


def cohort_summary(ledger, checkpoint='24h', group_by=('format', 'hook_variant', 'duration_band')):
    """Report medians and usable sample counts without imputing missing data.

    Aggregate groups are descriptive: formats, topics and publish times are
    confounded. The planner applies additional sample/evidence rules to any
    recommendation. Different checkpoints are never pooled.
    """
    if checkpoint not in CHECKPOINTS:
        raise ValueError('Checkpoint must be 24h or 72h')
    allowed = {'format', 'hook_variant', 'duration_band', 'topic', 'topic_id', 'keyword', 'distribution_mode'}
    if not group_by or any(name not in allowed for name in group_by):
        raise ValueError('Unsupported cohort dimension')
    groups = {}
    for entry in ledger.values():
        if not isinstance(entry, dict) or entry.get('status') not in (None, 'published'):
            continue
        dimensions = dict(entry)
        dimensions['duration_band'] = duration_band(entry.get('duration_seconds'))
        dimensions['topic'] = entry.get('topic_id') or entry.get('keyword') or 'unknown'
        key = tuple(str(dimensions.get(field) or 'unknown') for field in group_by)
        group = groups.setdefault(key, [])
        group.append(entry)
    result = []
    for key, entries in sorted(groups.items()):
        samples = [(entry, values) for entry in entries
                   if (values := snapshot_metrics(entry, checkpoint)) is not None]
        rates = [numeric_rates(values, entry.get('duration_seconds')) for entry, values in samples]
        metrics = {}
        for name in RATE_NAMES:
            available = [row[name] for row in rates if row[name] is not None]
            metrics[name] = {'median': median(available) if available else None, 'n': len(available)}
        scores = [score for entry, values in samples
                  if (score := composite_score(values, entry.get('duration_seconds'))['score']) is not None]
        ages = [entry['insights'][checkpoint]['age_hours'] for entry, _ in samples]
        result.append({
            'checkpoint': checkpoint, 'cohort': dict(zip(group_by, key)),
            'total_reels': len(entries), 'n': len(samples), 'metrics': metrics,
            'composite_score': {'median': median(scores) if scores else None, 'n': len(scores)},
            'min_age_hours': min(ages) if ages else None, 'max_age_hours': max(ages) if ages else None,
        })
    return result
