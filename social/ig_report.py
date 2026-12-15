#!/usr/bin/env python3
"""Read Instagram performance and produce a daily report in Indonesian."""
import argparse
import copy
import csv
import datetime as dt
import json
import os
from pathlib import Path
from statistics import median
import sys
import tempfile
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))
from api import APIError, IG, graph
from growth_analytics import (ALL_METRICS, CHECKPOINTS, aware_datetime, clean_metrics, cohort_summary,
                              duration_band, finite_number, numeric_rates, snapshot_metrics)

ROOT = Path(__file__).resolve().parents[1]
WIB = ZoneInfo('Asia/Jakarta')
TARGET = 10_000
CSV_FIELDS = ['date_utc', 'followers', 'following', 'posts', 'last_post_likes', 'last_post_comments']
METRICS = {
    'views': 'tayangan', 'reach': 'jangkauan', 'saved': 'simpan',
    'shares': 'bagikan', 'ig_reels_avg_watch_time': 'waktu tonton rata-rata (ms)',
    'follows': 'follow dari Reel',
}


def snapshot():
    account = graph(IG, fields='username,followers_count,follows_count,media_count')
    media = graph(f'{IG}/media', fields='id,permalink,timestamp,like_count,comments_count,caption,media_product_type',
                  limit=30)['data']
    return account, media


def media_insights(item):
    stats = {}
    for metric in METRICS:
        try:
            rows = graph(f"{item['id']}/insights", metric=metric)['data']
            for row in rows:
                values = row.get('values', [])
                value = values[0].get('value') if values else row.get('total_value', {}).get('value')
                if finite_number(value) is not None:
                    stats[metric] = value
        except APIError as error:
            if error.code in (10, 100, 200):
                continue
            return stats, str(error)
        except (KeyError, TypeError, AttributeError, ValueError):
            return stats, 'Respons Insights tidak valid.'
    return stats, ''


def comparable_rates(values, duration):
    rates = []
    numeric = numeric_rates(values, duration)
    for name in ('follows', 'shares', 'saved'):
        if numeric[f'{name}_per_1000'] is not None:
            rates.append(f'{METRICS[name]} {numeric[f"{name}_per_1000"]:.1f} per 1.000 akun dijangkau')
    if numeric['watch_percent'] is not None:
        rates.append(f'waktu tonton rata-rata {numeric["watch_percent"]:.1f}% dari durasi (bukan completion rate)')
    return rates


def date(row):
    timestamp = dt.datetime.fromisoformat(row['date_utc'])
    if timestamp.tzinfo is None:
        timestamp = timestamp.replace(tzinfo=dt.timezone.utc)
    return timestamp.astimezone(WIB).date()


def capture_24h_scores(media, now, ledger):
    by_id = {entry['id']: entry for entry in ledger.values()
             if isinstance(entry, dict) and entry.get('id') and entry.get('status') in (None, 'published')}
    for item in media:
        entry = by_id.get(item.get('id'))
        published = aware_datetime(item.get('timestamp'))
        if entry and published:
            age = (now - published).total_seconds() / 3600
            likes, comments = finite_number(item.get('like_count')), finite_number(item.get('comments_count'))
            if 20 <= age <= 29 and likes is not None and comments is not None:
                entry.setdefault('score_24h', likes + 3 * comments)
    return by_id


def capture_insight_snapshots(media, now, ledger, fetcher=None, *, max_items=4, max_attempts=3,
                             retry_after_hours=1):
    """Capture bounded, coherent observations into the existing publishing ledger.

    No file or journal is saved here. Callers persist with their existing journal
    transaction after successful publication. Each retry retains the old sample,
    including real zeros, and never combines metrics from different times.
    Return this run's id -> (metrics, reason) cache for report rendering.
    """
    if now.tzinfo is None or now.utcoffset() is None:
        raise ValueError('Snapshot time must include a timezone')
    if type(max_items) is not int or max_items < 1 or type(max_attempts) is not int or max_attempts < 1:
        raise ValueError('Capture limits must be positive integers')
    if finite_number(retry_after_hours) is None:
        raise ValueError('Retry interval must be nonnegative')
    fetcher = fetcher or media_insights
    by_id = capture_24h_scores(media, now, ledger)
    cache = {}
    for item in media:
        media_id = item.get('id')
        entry = by_id.get(media_id)
        published = aware_datetime(item.get('timestamp'))
        if not entry or not published or item.get('media_product_type') != 'REELS' or media_id in cache:
            continue
        age = (now - published).total_seconds() / 3600
        checkpoint = next((name for name, (_, low, high) in CHECKPOINTS.items() if low <= age <= high), None)
        if checkpoint is None:
            continue
        snapshots = entry.setdefault('insights', {})
        if not isinstance(snapshots, dict):
            # A malformed optional extension must not rewrite the publishing record.
            continue
        previous = snapshots.get(checkpoint, {})
        if not isinstance(previous, dict):
            continue
        previous_metrics = snapshot_metrics(entry, checkpoint)
        attempts = previous.get('attempts', 1 if previous else 0)
        attempts = attempts if type(attempts) is int and attempts >= 0 else 0
        if (previous_metrics is not None and all(name in previous_metrics for name in ALL_METRICS)) or attempts >= max_attempts:
            continue
        last = aware_datetime(previous.get('last_attempt_at') or previous.get('observed_at'))
        if last and (now - last).total_seconds() < retry_after_hours * 3600:
            continue
        if len(cache) >= max_items:
            break
        try:
            values, reason = fetcher(item)
            values = clean_metrics(values)
            reason = str(reason or '')
        except APIError as error:
            values, reason = {}, str(error)
        except (OSError, RuntimeError, ValueError, TypeError, KeyError, AttributeError):
            values, reason = {}, 'Gagal membaca Insights.'
        for name in ('like_count', 'comments_count'):
            if (value := finite_number(item.get(name))) is not None:
                values[name] = value
        observed_at = now.astimezone(dt.timezone.utc).isoformat()
        observation = {'observed_at': observed_at, 'age_hours': round(age, 6), 'metrics': values,
                       'missing_metrics': [name for name in ALL_METRICS if name not in values], 'error': reason}
        old_observations = previous.get('observations', [])
        observations = [row for row in old_observations if isinstance(row, dict)] if isinstance(old_observations, list) else []
        if not observations and previous_metrics is not None:
            observations = [{name: copy.deepcopy(previous[name]) for name in
                             ('observed_at', 'age_hours', 'metrics', 'missing_metrics', 'error') if name in previous}]
        observations = observations[-(max_attempts - 1):] if max_attempts > 1 else []
        observations.append(observation)
        target = CHECKPOINTS[checkpoint][0]
        valid_observations = [row for row in observations
                              if finite_number(row.get('age_hours')) is not None and aware_datetime(row.get('observed_at'))]
        selected = max(valid_observations, key=lambda row: (
            len(clean_metrics(row.get('metrics'))), -abs(row['age_hours'] - target)))
        snapshots[checkpoint] = {
            **copy.deepcopy(selected), 'checkpoint_hours': target, 'attempts': attempts + 1,
            'last_attempt_at': observed_at, 'last_error': reason, 'observations': observations,
        }
        cache[media_id] = (values, reason)
        if reason:
            # A token/network failure should not consume the publication job's timeout.
            break
    return cache


def report(account, media, history, now, start=None, ledger=None, reel_day=None, *,
           insight_cache=None, fetch_insights=True, insights_fetcher=None):
    today = now.astimezone(WIB).date()
    by_day = {date(row): int(row['followers']) for row in sorted(history, key=lambda row: row['date_utc'])}
    followers = account['followers_count']
    yesterday = by_day.get(today - dt.timedelta(days=1))
    week_ago = by_day.get(today - dt.timedelta(days=7))
    baseline = by_day.get(start - dt.timedelta(days=1)) if start else None
    lines = [
        f'# DRACK News · {today:%d/%m/%Y} WIB', '',
        f'- Akun @{account["username"]} memiliki **{followers:,}** followers dan {account["media_count"]} postingan.',
        f'- Perubahan sejak kemarin {followers - yesterday:+d}.' if yesterday is not None else '- Data kemarin belum tersedia.',
        f'- Perubahan 7 hari {followers - week_ago:+d}.' if week_ago is not None else '- Data 7 hari lalu belum tersedia.',
        f'- Target hari ke-30 **{TARGET:,}** followers. Selisih tersisa {max(0, TARGET - followers):,}.',
    ]
    if start:
        day = (today - start).days + 1
        remaining = max(0, 30 - day)
        lines.append(f'- Hari kampanye {day}/30. Pertumbuhan dari awal '
                     + (f'{followers - baseline:+d}.' if baseline is not None else 'belum bisa dihitung.'))
        if remaining:
            lines.append(f'- Rata-rata yang dibutuhkan {max(0, TARGET - followers) / remaining:,.1f} followers per hari tersisa.')
    ledger = ledger if ledger is not None else {}
    by_id = capture_24h_scores(media, now, ledger)
    fetcher = insights_fetcher or media_insights
    cache = dict(insight_cache or {})
    if insight_cache is None and fetch_insights and ledger:
        cache.update(capture_insight_snapshots(media, now, ledger, fetcher))
    allow_new_reads = fetch_insights and not any(reason for _, reason in cache.values())
    scores = {}
    cohorts = {}
    lines += ['', f'## Reel {reel_day:%d/%m/%Y} WIB' if reel_day else '## Reel terbaru', '']
    selected = [
        item for item in media
        if dt.datetime.fromisoformat(item['timestamp']).astimezone(WIB).date() == reel_day
    ] if reel_day else media[:7]
    for item in selected:
        published = dt.datetime.fromisoformat(item['timestamp']).astimezone(WIB)
        age = (now - published).total_seconds() / 3600
        likes, comments = item.get('like_count'), item.get('comments_count')
        lines.append(f'- {published:%d/%m %H:%M} WIB ({age:.0f} jam), likes {likes if likes is not None else "—"}, '
                     f'komentar {comments if comments is not None else "—"}. {item.get("permalink", "")}')
        entry = by_id.get(item['id'], {})
        if entry.get('hook_variant'):
            lines.append(f'  {entry["format"]}, hook {entry["hook_variant"]}.')
        if item.get('media_product_type') == 'REELS' and 0 <= age <= 77:
            if item['id'] in cache:
                values, reason = cache[item['id']]
            elif allow_new_reads:
                values, reason = fetcher(item)
                cache[item['id']] = (values, reason)
                if reason:
                    allow_new_reads = False
            else:
                observed = [(name, entry['insights'][name]) for name in CHECKPOINTS
                            if snapshot_metrics(entry, name) is not None]
                if observed:
                    name, stored = max(observed, key=lambda row: aware_datetime(row[1]['observed_at']))
                    values, reason = stored['metrics'], stored.get('error', '')
                    lines.append(f'  Snapshot {name} diamati {stored["observed_at"]}, umur {stored["age_hours"]:.1f} jam.')
                else:
                    values, reason = {}, ''
            values = clean_metrics(values)
            detail = ', '.join(f'{METRICS[key]} {value}' for key, value in values.items() if key in METRICS)
            unavailable = ', '.join(label for key, label in METRICS.items() if key not in values)
            if detail:
                lines.append(f'  {detail}.')
            if rates := comparable_rates(values, entry.get('duration_seconds')):
                lines.append(f'  {", ".join(rates)}.')
            if unavailable:
                lines.append(f'  Belum tersedia: {unavailable}.' + (f' {reason}.' if reason else ''))
    if not selected:
        lines.append('- Belum ada Reel pada tanggal tersebut.' if reel_day else '- Belum ada data media.')
    for entry in by_id.values():
        if finite_number(entry.get('score_24h')) is not None and entry.get('format'):
            scores.setdefault(entry['format'], []).append(entry['score_24h'])
            band = duration_band(entry.get('duration_seconds'))
            key = (entry['format'], entry.get('hook_variant') or 'unknown', band)
            cohorts.setdefault(key, []).append(entry['score_24h'])
    lines += ['', '## Evaluasi format', '', '- Skor interaksi sekitar 24 jam = likes + 3 × komentar.']
    for kind, values in sorted(scores.items()):
        lines.append(f'- {kind} memiliki median {median(values):g} dari {len(values)} Reel.')
    lines += ['', '## Evaluasi hook dan durasi V3']
    for (kind, hook, band), values in sorted(cohorts.items()):
        status = 'sampel cukup untuk eksplorasi' if len(values) >= 3 else 'sampel belum cukup'
        lines.append(f'- {kind} / {hook} / {band}: median {median(values):g}, n={len(values)} ({status}).')
    lines += ['', '## Insights V3 pada umur sebanding', '',
              '- Nilai yang tidak tersedia tetap kosong. Waktu tonton dapat melebihi 100% karena replay.',
              '- Skor gabungan bersifat heuristik; hanya tersedia jika lima komponen lengkap.']
    for checkpoint in CHECKPOINTS:
        rows = [row for row in cohort_summary(ledger, checkpoint) if row['n']]
        if not rows:
            lines.append(f'- {checkpoint}: belum ada snapshot dengan waktu pengamatan yang valid.')
        for row in rows:
            label = ' / '.join(row['cohort'].values())
            components = []
            for name, text in (('follows_per_1000', 'follow/1.000'), ('shares_per_1000', 'bagikan/1.000'),
                               ('saved_per_1000', 'simpan/1.000'), ('watch_percent', 'tonton % durasi')):
                value = row['metrics'][name]
                if value['n']:
                    components.append(f'{text} median {value["median"]:.1f} (n={value["n"]})')
            score = row['composite_score']
            if score['n']:
                components.append(f'skor gabungan {score["median"]:.1f}/100 (n={score["n"]})')
            detail = ', '.join(components) or 'metrik belum lengkap'
            lines.append(f'- {checkpoint} / {label}: {detail}; '
                         f'umur observasi {row["min_age_hours"]:.1f}–{row["max_age_hours"]:.1f} jam.')
    lines.append('- Bandingkan dua varian hook dalam format yang sama pada umur Reel yang sebanding.')
    lines.append('- Tunggu minimal tiga Reel per varian. Nilai follow, bagikan dan simpan per 1.000 jangkauan serta persentase waktu tonton.')
    return '\n'.join(lines) + '\n'


def observation(account, media, now):
    latest = media[0] if media else {}
    return dict(zip(CSV_FIELDS, (now.strftime('%Y-%m-%d %H:%M'), account['followers_count'], account['follows_count'],
                                 account['media_count'], latest.get('like_count', ''), latest.get('comments_count', ''))))


def load_history(path):
    if not path.exists():
        return []
    with path.open(newline='', encoding='utf-8') as handle:
        return list(csv.DictReader(handle))


def load_ledger(path):
    value = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(value, dict) or not isinstance(value.get('posts', value), dict):
        raise ValueError('Ledger harus berupa objek JSON dengan posts.')
    return value, value.get('posts', value)


def save_ledger(path, value):
    """Replace a local ledger atomically; never write the remote state branch."""
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile('w', dir=path.parent, prefix=f'.{path.name}.',
                                         delete=False, encoding='utf-8') as handle:
            temporary = Path(handle.name)
            json.dump(value, handle, ensure_ascii=False, sort_keys=True, allow_nan=False)
            handle.write('\n')
        os.replace(temporary, path)
    finally:
        if temporary and temporary.exists():
            temporary.unlink()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--log', type=Path, default=ROOT / 'growth/daily-log.csv')
    parser.add_argument('--no-write', action='store_true')
    parser.add_argument('--ledger', type=Path, help='Local state.json; preserve posts and all existing journal fields')
    parser.add_argument('--start', type=dt.date.fromisoformat, help='Campaign start, YYYY-MM-DD (WIB)')
    parser.add_argument('--fixture', type=Path, help='Offline JSON account/media/insights/now fixture; never calls APIs')
    parser.add_argument('--now', help='Timezone-aware observation time; allowed only with --fixture')
    args = parser.parse_args()
    if args.now and not args.fixture:
        parser.error('--now hanya boleh digunakan bersama --fixture')
    fixture = json.loads(args.fixture.read_text(encoding='utf-8')) if args.fixture else {}
    start_value = args.start or fixture.get('start') or os.environ.get('DRACK_START_DATE')
    start = dt.date.fromisoformat(start_value) if isinstance(start_value, str) else start_value
    now_value = args.now or fixture.get('now')
    now = aware_datetime(now_value) if now_value else dt.datetime.now(dt.timezone.utc)
    if now is None:
        parser.error('Waktu observasi harus ISO 8601 dengan zona waktu')
    if args.ledger:
        state, ledger = load_ledger(args.ledger)
    else:
        state = fixture.get('ledger', fixture.get('state', {'posts': {}}))
        if not isinstance(state, dict) or not isinstance(state.get('posts', state), dict):
            parser.error('Fixture ledger harus berupa objek JSON')
        ledger = state.get('posts', state)
    history = load_history(args.log)
    history += list(state.get('reports', {}).values()) if isinstance(state.get('reports'), dict) else []
    history += fixture.get('history', [])
    if args.fixture:
        account, media = fixture['account'], fixture['media']
        def fetcher(item):
            supplied = fixture.get('insights', {}).get(item['id'], {})
            if not isinstance(supplied, dict):
                return {}, 'Fixture Insights tidak valid.'
            return clean_metrics(supplied.get('metrics', supplied)), ''
    else:
        account, media = snapshot()
        fetcher = media_insights
    cache = capture_insight_snapshots(media, now, ledger, fetcher)
    print(report(account, media, history, now, start, ledger,
                 insight_cache=cache, insights_fetcher=fetcher, fetch_insights=True), end='')
    if not args.no_write:
        args.log.parent.mkdir(parents=True, exist_ok=True)
        new = not args.log.exists()
        with args.log.open('a', newline='', encoding='utf-8') as handle:
            writer = csv.DictWriter(handle, CSV_FIELDS)
            if new:
                writer.writeheader()
            writer.writerow(observation(account, media, now))
        if args.ledger:
            save_ledger(args.ledger, state)


if __name__ == '__main__':
    try:
        main()
    except (APIError, OSError, ValueError, KeyError) as error:
        sys.exit(str(error))
