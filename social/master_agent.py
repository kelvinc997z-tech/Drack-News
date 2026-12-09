"""Run the scheduled DRACK editorial, publication and reporting tasks."""
import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import time
import urllib.error
import urllib.request

from agent_state import Journal
from api import APIError, IG, graph
from editorial import discover, format_plan, plan
from ig_publish import check_caption, prepare, publish
from ig_report import ROOT, WIB, load_history, observation, report, snapshot

MEDIA = 'https://kelvinc997z-tech.github.io/drack-news-media'
QUEUE = ROOT / 'growth/queue'
OUTPUT = ROOT / 'growth/agent-output'
SENTINEL = 'DRACK_NEWS_V2'


def campaign(today, start):
    return bool(start and 0 <= (today - start).days < 30)


def flag(name):
    return os.environ.get(name) == 'true'


def normalize(text):
    return ' '.join(text.casefold().split())


def duplicate(media, today, caption, topic, start):
    for item in media:
        published = dt.datetime.fromisoformat(item['timestamp']).astimezone(WIB).date()
        if published == today:
            return True
        previous = item.get('caption') or ''
        lead = normalize(previous.partition('\n')[0])
        if published >= start and (normalize(previous) == normalize(caption) or re.search(
                r'(?<!\w)' + re.escape(normalize(topic)) + r'(?!\w)', lead)):
            return True
    return False


def recent_media(first_page, start):
    items = first_page['data']
    page = first_page
    while page.get('paging', {}).get('next'):
        if items and dt.datetime.fromisoformat(items[-1]['timestamp']).astimezone(WIB).date() < start:
            break
        cursor = page['paging']['cursors']['after']
        page = graph(f'{IG}/media', fields='id,timestamp,caption', limit=50, after=cursor)
        if not page['data'] or page['data'][0]['id'] in {item['id'] for item in items}:
            raise RuntimeError('Paginasi media Instagram tidak dapat diverifikasi.')
        items.extend(page['data'])
    return items


def validate_draft(raw, now):
    if raw.get('format') not in ('Crypto News', 'Crypto FAQ') or raw.get('language') != 'en':
        raise RuntimeError('Format atau bahasa draft belum valid.')
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{2,79}', raw.get('story_id', '')):
        raise RuntimeError('ID cerita tidak valid.')
    for key in ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights'):
        if raw.get('checks', {}).get(key) is not True:
            raise RuntimeError(f'Pemeriksaan editorial belum selesai ({key}).')
    caption = raw['caption'].strip()
    check_caption(caption)
    topic = normalize(raw['keyword'])
    first = normalize(caption.splitlines()[0])
    if not topic or topic not in first or len(caption) > 700 or '@drack.news' not in caption:
        raise RuntimeError('Caption perlu memuat keyword pada baris pertama dan @drack.news.')
    if not 3 <= len(set(re.findall(r'(?<!\w)#[A-Za-z0-9_]+', caption))) <= 5:
        raise RuntimeError('Caption perlu memuat 3 sampai 5 hashtag.')
    if raw['format'] == 'Crypto News':
        verified = dt.datetime.fromisoformat(raw['verified_at'])
        if not verified.tzinfo or not dt.timedelta() <= now - verified <= dt.timedelta(hours=24):
            raise RuntimeError('Verifikasi berita harus berasal dari 24 jam terakhir.')
        if len(set(raw['source_domains'])) < 2:
            raise RuntimeError('Berita membutuhkan dua sumber independen.')
    for asset, suffix in [('video', 'mp4'), ('cover', 'jpg')]:
        if not re.fullmatch(r'[a-z0-9_-]+\.' + suffix, raw[asset]):
            raise RuntimeError(f'Nama file {asset} tidak valid.')
        if not re.fullmatch(r'[a-f0-9]{64}', raw[f'{asset}_sha256']):
            raise RuntimeError(f'Hash {asset} tidak valid.')
    return caption, topic


def hosted_asset(name, expected, mime):
    url = f'{MEDIA}/{name}'
    with urllib.request.urlopen(url, timeout=30) as response:
        if response.geturl() != url or response.headers.get_content_type() != mime:
            raise RuntimeError('URL GitHub Pages atau jenis media tidak sesuai.')
        digest = hashlib.file_digest(response, 'sha256').hexdigest()
    if digest != expected:
        raise RuntimeError('Konten di GitHub Pages berbeda dari draft yang diperiksa.')
    return url


def release(journal, draft, today, start, now):
    day = str(today)
    posts = journal.data['posts']
    if any(entry['status'] == 'pending' for entry in posts.values()):
        raise RuntimeError('Ada percobaan publikasi yang belum direkonsiliasi dengan Instagram.')
    if day in posts:
        return posts[day], 'Jurnal sudah mencatat slot hari ini.'
    if any(entry['story_id'] == draft['story_id'] or entry['digest'] == draft['video_sha256'] for entry in posts.values()):
        raise RuntimeError('Cerita atau video sudah tercatat di jurnal V2.')
    caption, topic = validate_draft(draft, now)
    if 'publish_after' in draft:
        earliest = dt.datetime.fromisoformat(draft['publish_after'])
        if earliest.tzinfo is None or earliest.astimezone(WIB).date() != today:
            raise RuntimeError('Waktu publikasi perlu memakai zona waktu dan tanggal manifest WIB.')
        if now < earliest:
            return {}, f'Publikasi menunggu slot {earliest.astimezone(WIB):%H.%M} WIB.'
    video = hosted_asset(draft['video'], draft['video_sha256'], 'video/mp4')
    cover = hosted_asset(draft['cover'], draft['cover_sha256'], 'image/jpeg')
    query = dict(fields='id,timestamp,caption', limit=50)
    if duplicate(recent_media(graph(f'{IG}/media', **query), start), today, caption, topic, start):
        return {}, 'Instagram sudah memuat Reel pada slot ini atau cerita serupa.'
    container = prepare(video, cover, caption, retries=1)
    # Claim the slot durably before Instagram can receive a publish request.
    entry = dict(story_id=draft['story_id'], digest=draft['video_sha256'], status='pending', container=container,
                 video=video, format=draft['format'])
    posts[day] = entry
    journal.save()
    if duplicate(recent_media(graph(f'{IG}/media', **query), start), today, caption, topic, start):
        entry['status'] = 'blocked'
        journal.save()
        return entry, 'Instagram menerima unggahan lain sebelum publikasi V2.'
    entry['id'] = publish(container)
    entry['status'] = 'published'
    journal.save()
    return entry, 'Reel diterbitkan.'


def save_output(name, text):
    OUTPUT.mkdir(parents=True, exist_ok=True)
    (OUTPUT / name).write_text(text, encoding='utf-8')
    summary = os.environ.get('GITHUB_STEP_SUMMARY')
    if summary:
        with open(summary, 'a', encoding='utf-8') as handle:
            handle.write(text + '\n')
    print(text, end='')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('phase', choices=['morning', 'seo'])
    parser.add_argument('--live', action='store_true')
    args = parser.parse_args()
    now = dt.datetime.now(dt.timezone.utc)
    today = now.astimezone(WIB).date()
    start_value = os.environ.get('DRACK_START_DATE', '')
    start = dt.date.fromisoformat(start_value) if start_value else None
    if args.live and (not campaign(today, start) or not flag('DRACK_ENABLED')):
        print('Scheduler berada di luar periode aktif 30 hari atau belum diaktifkan.')
        return
    account = None
    media = []
    account_error = ''
    try:
        account, media = snapshot()
    except APIError as error:
        account_error = str(error)
    journal = Journal() if args.live else None
    research = plan(*discover(now), recent=[item.get('caption') or '' for item in media[:3]])
    if args.phase == 'seo':
        current = [item for item in media if dt.datetime.fromisoformat(item['timestamp']).astimezone(WIB).date() == today]
        review = '## Cek SEO hari ini\n\n'
        for item in current:
            caption = (item.get('caption') or '').strip().splitlines()
            lead = caption[0] if caption else ''
            count = len(set(re.findall(r'(?<!\w)#[A-Za-z0-9_]+', ' '.join(caption))))
            review += f'- {item.get("permalink", "")} memiliki {count} hashtag. Baris pertama: {lead}\n'
        if not current:
            review += f'- {account_error or "Belum ada Reel untuk slot hari ini."}\n'
        tomorrow = today + dt.timedelta(days=1)
        save_output('seo.md', review + '\n' + format_plan(research, tomorrow))
        if journal:
            journal.data.setdefault('seo', {})[str(tomorrow)] = research
            journal.save()
        return

    previous_seo = journal.data.get('seo', {}).get(str(today)) if journal else None
    failure = ''
    status = 'Mode uji baca.'
    entry = {}
    draft_path = QUEUE / f'{today}.json'
    draft = {}
    if args.live:
        if not account:
            failure = f'Akun belum bisa diperiksa. {account_error}'
        elif not flag('DRACK_CLAUDE_PUBLISH_PAUSED'):
            failure = 'Perpindahan scheduler belum dikonfirmasi.'
        elif not draft_path.exists():
            failure = 'Tidak ada video Crypto News atau Crypto FAQ yang sudah lolos pemeriksaan untuk hari ini.'
        else:
            try:
                draft = json.loads(draft_path.read_text(encoding='utf-8'))
                entry, status = release(journal, draft, today, start, now)
            except (APIError, RuntimeError, OSError, ValueError, KeyError) as error:
                failure = str(error)
    if account:
        history = load_history(ROOT / 'growth/daily-log.csv')
        if journal:
            history += list(journal.data['reports'].values())
        details = report(account, media, history, now, start, journal.data['posts'] if journal else {})
        if journal:
            journal.data['reports'][str(today)] = observation(account, media, now)
    else:
        details = f'# DRACK News · {today} WIB\n\n- {account_error}\n'
    details += f'\n## Slot publikasi\n\n- {failure or status}\n'
    if entry.get('video'):
        details += f'- Video {entry["video"]}\n'
    if entry.get('id'):
        try:
            permalink = graph(entry['id'], fields='permalink').get('permalink')
            details += f'- Instagram {permalink}\n'
        except APIError as error:
            details += f'- ID Instagram {entry["id"]}. Permalink belum tersedia. {error}\n'
    targets = draft.get('target_keywords') or (previous_seo or research)['target_keywords']
    details += '\n## Pencarian untuk target komentar manual\n\n' + '\n'.join(f'- {term}' for term in targets) + '\n'
    save_output('daily.md', details)
    save_output('research.md', format_plan(research, today))
    if previous_seo:
        save_output('planned-seo.md', format_plan(previous_seo, today))
    if journal and account:
        journal.save()
    if failure:
        sys.exit(1)


if __name__ == '__main__':
    try:
        main()
    except (APIError, RuntimeError, OSError, ValueError) as error:
        sys.exit(str(error))
