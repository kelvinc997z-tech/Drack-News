#!/usr/bin/env python3
"""Read Instagram performance and produce a daily report in Indonesian."""
import argparse
import csv
import datetime as dt
from pathlib import Path
from statistics import median
import sys
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))
from api import APIError, IG, graph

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
                if type(value) in (int, float):
                    stats[metric] = value
        except APIError as error:
            if error.code in (10, 100, 200):
                continue
            return stats, str(error)
    return stats, ''


def comparable_rates(values, duration):
    rates = []
    reach = values.get('reach', 0)
    if reach > 0:
        for name in ('follows', 'shares', 'saved'):
            if name in values:
                rates.append(f'{METRICS[name]} {values[name] * 1000 / reach:.1f} per 1.000 akun dijangkau')
    if duration and 'ig_reels_avg_watch_time' in values:
        percentage = values['ig_reels_avg_watch_time'] / (duration * 1000) * 100
        rates.append(f'waktu tonton rata-rata {percentage:.1f}% dari durasi')
    return rates


def date(row):
    return dt.datetime.fromisoformat(row['date_utc']).replace(tzinfo=dt.timezone.utc).astimezone(WIB).date()


def capture_24h_scores(media, now, ledger):
    by_id = {entry['id']: entry for entry in ledger.values() if entry.get('id')}
    for item in media:
        entry = by_id.get(item['id'])
        if entry:
            age = (now - dt.datetime.fromisoformat(item['timestamp'])).total_seconds() / 3600
            likes, comments = item.get('like_count'), item.get('comments_count')
            if 20 <= age <= 29 and likes is not None and comments is not None:
                entry.setdefault('score_24h', likes + 3 * comments)
    return by_id


def report(account, media, history, now, start=None, ledger=None, reel_day=None):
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
    by_id = capture_24h_scores(media, now, ledger or {})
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
        if item.get('media_product_type') == 'REELS' and 0 <= age < 72:
            values, reason = media_insights(item)
            detail = ', '.join(f'{METRICS[key]} {value}' for key, value in values.items())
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
        if 'score_24h' in entry and entry.get('format'):
            scores.setdefault(entry['format'], []).append(entry['score_24h'])
            duration = entry.get('duration_seconds')
            band = 'unknown' if not duration else 'up to 22s' if duration <= 22 else '23-35s' if duration <= 35 else 'over 35s'
            key = (entry['format'], entry.get('hook_variant') or 'unknown', band)
            cohorts.setdefault(key, []).append(entry['score_24h'])
    lines += ['', '## Evaluasi format', '', '- Skor interaksi sekitar 24 jam = likes + 3 × komentar.']
    for kind, values in sorted(scores.items()):
        lines.append(f'- {kind} memiliki median {median(values):g} dari {len(values)} Reel.')
    lines += ['', '## Evaluasi hook dan durasi V3']
    for (kind, hook, band), values in sorted(cohorts.items()):
        status = 'sampel cukup untuk eksplorasi' if len(values) >= 3 else 'sampel belum cukup'
        lines.append(f'- {kind} / {hook} / {band}: median {median(values):g}, n={len(values)} ({status}).')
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--log', type=Path, default=ROOT / 'growth/daily-log.csv')
    parser.add_argument('--no-write', action='store_true')
    args = parser.parse_args()
    now = dt.datetime.now(dt.timezone.utc)
    account, media = snapshot()
    print(report(account, media, load_history(args.log), now), end='')
    if not args.no_write:
        new = not args.log.exists()
        with args.log.open('a', newline='', encoding='utf-8') as handle:
            writer = csv.DictWriter(handle, CSV_FIELDS)
            if new:
                writer.writeheader()
            writer.writerow(observation(account, media, now))


if __name__ == '__main__':
    try:
        main()
    except APIError as error:
        sys.exit(str(error))
