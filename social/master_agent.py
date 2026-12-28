"""Run the scheduled DRACK editorial, publication and reporting tasks."""
import argparse
import copy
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
from ig_report import ROOT, WIB, capture_24h_scores, capture_insight_snapshots, load_history, observation, report, snapshot
from growth_engine import build_experiment, daily_recommendation
from render_policy import duration_bounds, validate_duration

MEDIA = 'https://kelvinc997z-tech.github.io/drack-news-media'
QUEUE = ROOT / 'growth/queue'
OUTPUT = ROOT / 'growth/agent-output'
SLOTS = {
    'news': ('Crypto News', dt.time(7, 45)),
    'faq': ('Crypto FAQ', dt.time(19)),
}
# Owner-requested exception for the December 11 FAQ-first release.
FAQ_FIRST_DAY = dt.date(2026, 12, 11)
NEWS_ONLY_FROM = dt.date(2026, 12, 18)
MORNING_PREPARE = dt.time(7, 35)
MORNING_CLOSE = dt.time(12)
EXTRA_SLOTS = ('extra', 'extra-followup')
EXTRA_STORIES = {
    (dt.date(2026, 12, 28), 'extra'): (
        'bitcoin-recap-2026-12-29', 'Crypto News', dt.time(15, 25), ('news',), (59.99, 60.01)),

    (FAQ_FIRST_DAY, 'extra'): ('claude-cryptography-explainer-2026-12-11', 'Crypto FAQ', dt.time(19), ('news', 'faq'), (30, 45)),
    (dt.date(2026, 12, 13), 'extra'): ('kiyosaki-bitcoin-update-2026-12-13', 'Crypto News', dt.time(12), ('news',), (30, 45)),
    (dt.date(2026, 12, 14), 'extra'): ('ethereum-staking-exit-2026-12-14', 'Crypto News', dt.time(19), ('faq',), (59.99, 60.01)),
    (dt.date(2026, 12, 14), 'extra-followup'): (
        'nasdaq-trading-hours-2026-12-14', 'Crypto News', dt.time(19), ('faq', 'extra'), (59.99, 60.01),
    ),
    (dt.date(2026, 12, 15), 'extra'): (
        'sharia-crypto-fatwa-2026-12-15', 'Crypto News', dt.time(19), ('news', 'faq'), (35, 55),
    ),
}
HOOK_VARIANTS = {
    'Crypto News': ('impact-first', 'headline-first'),
    'Crypto FAQ': ('question-first', 'answer-first'),
}


def campaign(today, start):
    return bool(start and 0 <= (today - start).days < 30)


def flag(name):
    return os.environ.get(name) == 'true'


def growth_enabled():
    return os.environ.get('DRACK_V3_ENABLED', 'true').lower() == 'true'


def collect_growth(media, now, journal, fetcher=None):
    """Optional measurements never prevent a scheduled publication from completing."""
    if not journal or not growth_enabled():
        return {}
    try:
        return capture_insight_snapshots(media, now, journal.data['posts'], fetcher=fetcher)
    except (RuntimeError, OSError, ValueError, KeyError, TypeError) as error:
        print(f'Insights V3 ditunda ({type(error).__name__}); jurnal publikasi tetap dipertahankan.')
        return {}


def growth_plan(journal, research, today, now):
    """Write producer drafts and recommendations, never approved publishing manifests."""
    if not growth_enabled():
        return
    ledger = journal.data['posts'] if journal else {}
    saved = journal.data.setdefault('growth_v3', {}) if journal else {}
    start_value = saved.get('experiment_start')
    experiment_start = dt.date.fromisoformat(start_value) if start_value else today + dt.timedelta(days=1)
    if today >= experiment_start + dt.timedelta(days=7):
        experiment_start = today + dt.timedelta(days=1)
    recommendation = daily_recommendation(ledger)
    experiment = build_experiment(experiment_start, ledger=ledger, research=research)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, data in [('v3-experiment.json', experiment), ('v3-recommendation.json', recommendation)]:
        (OUTPUT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    saved.update(experiment_start=experiment_start.isoformat(), updated_at=now.isoformat(),
                 recommendation=recommendation)
    research['growth_v3'] = {'experiment_start': experiment_start.isoformat(),
                            'recommendation': recommendation,
                            'draft_artifact': 'v3-experiment.json'}
    save_output('growth-v3.md', '# DRACK Growth V3\n\n'
                f'- Eksperimen dimulai {experiment_start} WIB.\n'
                '- Rencana produser: v3-experiment.json. Rekomendasi: v3-recommendation.json.\n'
                '- Jadwal tetap 07.45 News dan 19.00 FAQ; draft melewati QA produksi sebelum masuk antrean.\n')


class OfflineJournal:
    """An isolated fixture journal; it has no GitHub client or remote write path."""

    def __init__(self, state):
        self.data = copy.deepcopy(state)
        self.data.setdefault('posts', {})
        self.data.setdefault('reports', {})

    def save(self):
        OUTPUT.mkdir(parents=True, exist_ok=True)
        (OUTPUT / 'offline-state.json').write_text(
            json.dumps(self.data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def normalize(text):
    return ' '.join(text.casefold().split())


def scheduled_slot(day, phase):
    if day == FAQ_FIRST_DAY:
        return 'faq' if phase == 'morning' else 'news'
    return 'news' if phase == 'morning' else 'faq'


def publication_opening(day, slot):
    if (day, slot) in EXTRA_STORIES:
        return EXTRA_STORIES[day, slot][2]
    earlier_format = scheduled_slot(day, 'morning')
    earlier, later = SLOTS['news'][1], SLOTS['faq'][1]
    return earlier if slot == earlier_format else later


def slot_at(timestamp):
    local = timestamp.astimezone(WIB)
    if local.date() >= NEWS_ONLY_FROM:
        return 'news'
    phase = 'faq' if local.time() >= SLOTS['faq'][1] else 'morning'
    return scheduled_slot(local.date(), phase)


def active_publication_slot(now):
    local = now.astimezone(WIB)
    if local.date() >= NEWS_ONLY_FROM and local.time() >= MORNING_CLOSE:
        return None
    slot = slot_at(now)
    if local.time() >= publication_opening(local.date(), slot):
        return slot
    return None



def preparing_morning(now):
    local = now.astimezone(WIB)
    return local.date() >= NEWS_ONLY_FROM and MORNING_PREPARE <= local.time() < SLOTS['news'][1]


def utc_now():
    return dt.datetime.now(dt.timezone.utc)


def wait_until(target):
    remaining = (target - utc_now()).total_seconds()
    while remaining > 0:
        time.sleep(min(remaining, 30))
        remaining = (target - utc_now()).total_seconds()

def duplicate(media, today, caption, topic, start, slot):
    for item in media:
        timestamp = dt.datetime.fromisoformat(item['timestamp'])
        published = timestamp.astimezone(WIB).date()
        if published == today and slot_at(timestamp) == slot:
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
    if (('preview_only' in raw and raw['preview_only'] is not False)
            or raw.get('audio_mode') == 'silent-preview'
            or raw.get('status') in ('draft', 'candidate', 'preview')
            or ('publish_ready' in raw and raw['publish_ready'] is not True)):
        raise RuntimeError('Draft atau preview belum menjadi manifest produksi yang telah diperiksa.')
    if raw.get('production_profile', 'legacy') not in ('legacy', 'v3'):
        raise RuntimeError('Profil produksi tidak dikenal.')
    if raw.get('format') not in ('Crypto News', 'Crypto FAQ') or raw.get('language') != 'en':
        raise RuntimeError('Format atau bahasa draft belum valid.')
    if 'hook_variant' in raw and raw['hook_variant'] not in HOOK_VARIANTS[raw['format']]:
        raise RuntimeError('Varian hook tidak cocok dengan format.')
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


def release(journal, draft, today, start, now, slot, *, transition_day=False):
    early = slot == 'news' and preparing_morning(now)
    authorized_today = today == dt.date(2026, 12, 28) and slot == 'extra' and draft.get('story_id') == 'bitcoin-recap-2026-12-29'
    if not authorized_today and today >= NEWS_ONLY_FROM and (slot != 'news' or (not early and active_publication_slot(now) != 'news')):
        return {}, 'Publikasi hari ini hanya untuk Crypto News pukul 07.45 hingga sebelum 12.00 WIB.'
    key = f'{today}:{slot}'
    extra = slot in EXTRA_SLOTS
    authorization = EXTRA_STORIES.get((today, slot))
    if extra and (authorization is None or draft.get('story_id') != authorization[0]):
        raise RuntimeError('Cerita ini tidak disetujui untuk publikasi tambahan hari ini.')
    expected_format = authorization[1] if authorization else SLOTS[slot][0]
    opening = publication_opening(today, slot)
    local_now = now.astimezone(WIB)
    if local_now.date() != today or (not early and local_now.time() < opening) or (not extra and slot_at(now) != slot):
        return {}, f'Slot {expected_format} belum dibuka atau sudah berakhir.'
    if draft.get('format') != expected_format:
        raise RuntimeError(f'Slot ini hanya untuk {expected_format}.')
    duration = draft.get('duration_seconds')
    news_bounds = (35, 55) if transition_day else (59.99, 60.01)
    bounds = news_bounds if slot == 'news' else (30, 45)
    if draft.get('production_profile') == 'v3' and not authorization:
        bounds = duration_bounds(draft, transition_day=transition_day)
    minimum, maximum = authorization[4] if authorization else bounds
    if type(duration) not in (int, float) or not minimum <= duration <= maximum:
        raise RuntimeError(f'Durasi {expected_format} tidak sesuai slot.')
    if draft.get('production_profile') == 'v3':
        validate_duration(draft, duration)

    posts = journal.data['posts']
    if any(entry['status'] == 'pending' for entry in posts.values()):
        raise RuntimeError('Ada percobaan publikasi yang belum direkonsiliasi dengan Instagram.')
    if key in posts:
        return posts[key], 'Jurnal sudah mencatat slot hari ini.'
    if today == FAQ_FIRST_DAY and slot == 'news':
        earlier = posts.get(f'{today}:faq', {})
        if earlier.get('status') != 'published':
            raise RuntimeError('Crypto News malam ini menunggu FAQ hari ini terbit.')
    if authorization:
        prerequisites = authorization[3]
        if not authorized_today and local_now.time() >= SLOTS['faq'][1] and 'faq' not in prerequisites:
            prerequisites += ('faq',)
        if any(posts.get(f'{today}:{kind}', {}).get('status') != 'published' for kind in prerequisites):
            raise RuntimeError('Publikasi tambahan menunggu slot rutin yang dipersyaratkan.')
    legacy = posts.get(str(today), {})
    if legacy.get('format') == expected_format:
        return legacy, 'Jurnal lama sudah mencatat format ini hari ini.'
    if any(entry['story_id'] == draft['story_id'] or entry['digest'] == draft['video_sha256'] for entry in posts.values()):
        raise RuntimeError('Cerita atau video sudah tercatat di jurnal V2.')
    caption, topic = validate_draft(draft, now)
    if 'publish_after' in draft:
        earliest = dt.datetime.fromisoformat(draft['publish_after'])
        if earliest.tzinfo is None or earliest.astimezone(WIB).date() != today:
            raise RuntimeError('Waktu publikasi perlu memakai zona waktu dan tanggal manifest WIB.')
        if now < earliest and (not early or earliest > dt.datetime.combine(today, opening, WIB)):
            return {}, f'Publikasi menunggu slot {earliest.astimezone(WIB):%H.%M} WIB.'
    video = hosted_asset(draft['video'], draft['video_sha256'], 'video/mp4')
    cover = hosted_asset(draft['cover'], draft['cover_sha256'], 'image/jpeg')
    query = dict(fields='id,timestamp,caption', limit=50)
    if duplicate(recent_media(graph(f'{IG}/media', **query), start), today, caption, topic, start, slot):
        return {}, 'Instagram sudah memuat Reel pada slot ini atau cerita serupa.'
    container = prepare(video, cover, caption, retries=1)
    release_at = dt.datetime.combine(today, opening, WIB)
    if early:
        print(f'Container siap. Perintah tayang dijadwalkan pukul {opening:%H.%M} WIB.', flush=True)
        wait_until(release_at - dt.timedelta(seconds=20))
    if today >= NEWS_ONLY_FROM and not authorized_today:
        current = utc_now().astimezone(WIB)
        if current.date() != today or current.time() >= MORNING_CLOSE:
            return {}, 'Jendela publikasi pagi sudah berakhir.'
    # Claim the slot durably before Instagram can receive a publish request.
    entry = dict(story_id=draft['story_id'], digest=draft['video_sha256'], status='pending', container=container,
                 video=video, format=draft['format'], duration_seconds=duration, hook_variant=draft.get('hook_variant'))
    for field in ('keyword', 'topic', 'production_profile', 'duration_variant', 'experiment_id',
                  'experiment_variant', 'distribution_mode'):
        if field in draft:
            entry[field] = draft[field]
    posts[key] = entry
    journal.save()
    if duplicate(recent_media(graph(f'{IG}/media', **query), start), today, caption, topic, start, slot):
        entry['status'] = 'blocked'
        journal.save()
        return entry, 'Instagram menerima unggahan lain sebelum publikasi V2.'
    if early:
        wait_until(release_at)
    if today >= NEWS_ONLY_FROM and not authorized_today:
        current = utc_now().astimezone(WIB)
        if current.date() != today or not opening <= current.time() < MORNING_CLOSE:
            entry['status'] = 'blocked'
            journal.save()
            return entry, 'Waktu pengiriman berada di luar jendela publikasi pagi.'
    entry['id'] = publish(container)
    entry['status'] = 'published'
    entry['published_at'] = (utc_now() if today >= NEWS_ONLY_FROM else now).isoformat()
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
    global OUTPUT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('phase', choices=('morning', 'faq', 'evaluation', 'seo', 'scheduled-publish', *EXTRA_SLOTS))
    parser.add_argument('--live', action='store_true')
    parser.add_argument('--offline-fixture', type=Path, help='JSON fixture for evaluation/SEO without any API or GitHub calls')
    parser.add_argument('--output-dir', type=Path, help='Local report and draft output directory')
    args = parser.parse_args()
    if args.offline_fixture and (args.live or args.phase not in ('evaluation', 'seo')):
        parser.error('--offline-fixture hanya untuk evaluation/seo tanpa --live')
    if args.output_dir:
        destination = args.output_dir.resolve()
        if destination == QUEUE.resolve() or QUEUE.resolve() in destination.parents:
            parser.error('Output draft dan laporan harus berada di luar antrean produksi')
        OUTPUT = destination
    if args.phase == 'scheduled-publish' and not args.live:
        parser.error('scheduled-publish memerlukan --live')
    now = dt.datetime.now(dt.timezone.utc)
    fixture = None
    if args.offline_fixture:
        os.environ['DRACK_OFFLINE'] = 'true'
        fixture = json.loads(args.offline_fixture.read_text(encoding='utf-8'))
        now = dt.datetime.fromisoformat(fixture['now'])
        if now.tzinfo is None:
            parser.error('Timestamp fixture perlu zona waktu')
    today = now.astimezone(WIB).date()
    start_value = os.environ.get('DRACK_START_DATE', '')
    start = dt.date.fromisoformat(start_value) if start_value else None
    two_slots_from = dt.date.fromisoformat(os.environ.get('DRACK_TWO_SLOT_START', '2026-12-11'))
    legacy_day = today < two_slots_from
    if args.live and (not campaign(today, start) or not flag('DRACK_ENABLED')):
        print('Scheduler berada di luar periode aktif 30 hari atau belum diaktifkan.')
        return
    if args.live and ((args.phase == 'evaluation' and legacy_day) or (args.phase == 'seo' and not legacy_day)):
        print('Slot laporan ini berada di luar tanggal jadwalnya.')
        return

    journal = OfflineJournal(fixture.get('state', {})) if fixture is not None else None
    fetcher = (lambda item: (fixture.get('insights', {}).get(item['id'], {}), '')) if fixture is not None else None
    if args.phase == 'scheduled-publish':
        slot = 'news' if preparing_morning(now) else active_publication_slot(now)
        if slot is None:
            print('Belum ada slot publikasi yang dibuka hari ini (WIB).')
            return
        print(f'Pemicu publikasi GitHub pada {now.astimezone(WIB):%d/%m %H.%M} WIB memilih slot {slot}.')
        journal = Journal()
        if journal.data['posts'].get(f'{today}:{slot}', {}).get('status') == 'published':
            print('Jurnal sudah mencatat slot hari ini sebagai published.')
            return

    try:
        account, media = (fixture['account'], fixture['media']) if fixture is not None else snapshot()
    except APIError as error:
        save_output('daily.md', f'# DRACK News · {today} WIB\n\n- Gagal membaca akun Instagram. {error}\n')
        if args.live:
            sys.exit(1)
        return

    if journal is None and args.live:
        journal = Journal()
    if journal:
        capture_24h_scores(media, now, journal.data['posts'])

    if args.phase in ('evaluation', 'seo'):
        insight_cache = collect_growth(media, now, journal, fetcher)
        history = load_history(ROOT / 'growth/daily-log.csv')
        if journal:
            history += list(journal.data['reports'].values())
        if args.phase == 'evaluation':
            yesterday = today - dt.timedelta(days=1)
            save_output('daily.md', report(account, media, history, now, start,
                                           journal.data['posts'] if journal else None, reel_day=yesterday,
                                           insight_cache=insight_cache if journal and growth_enabled() else None,
                                           fetch_insights=fixture is None and not (journal and growth_enabled())))
        else:
            recent = [
                item for item in media
                if dt.datetime.fromisoformat(item['timestamp']).astimezone(WIB).date() == today
            ]
            review = '## Cek SEO hari ini\n\n'
            for item in recent:
                caption = (item.get('caption') or '').strip().splitlines()
                lead = caption[0] if caption else ''
                count = len(set(re.findall(r'(?<!\w)#[A-Za-z0-9_]+', ' '.join(caption))))
                review += f'- {item.get("permalink", "")} memiliki {count} hashtag. Baris pertama: {lead}\n'
            if not recent:
                review += '- Belum ada Reel untuk slot hari ini.\n'
            save_output('seo-review.md', review)
        articles, unavailable = discover(now) if fixture is None else ([], [])
        research = plan(articles, unavailable, recent=[item.get('caption') or '' for item in media[:3]])
        plan_day = today + dt.timedelta(days=1)
        research['for_date'] = plan_day.isoformat()
        save_output('seo.md', format_plan(research, plan_day))
        try:
            growth_plan(journal, research, today, now)
        except (RuntimeError, OSError, ValueError, KeyError, TypeError) as error:
            print(f'Rencana V3 ditunda ({type(error).__name__}); jadwal produksi tidak berubah.')
        if journal:
            journal.data['reports'][str(today)] = observation(account, media, now)
            journal.data.setdefault('seo', {})[str(plan_day)] = research
            journal.save()
        return

    if args.phase != 'scheduled-publish':
        slot = args.phase if args.phase in EXTRA_SLOTS else scheduled_slot(today, args.phase)
    if slot in EXTRA_SLOTS:
        authorization = EXTRA_STORIES.get((today, slot))
        format_name = f'{authorization[1]} Tambahan' if authorization else 'Reel Tambahan'
    else:
        format_name = SLOTS[slot][0]
    opening = publication_opening(today, slot)
    draft_path = QUEUE / (f'{today}.json' if legacy_day and slot == 'faq' else f'{today}-{slot}.json')
    draft = {}
    entry = {}
    failure = ''
    status = 'Mode uji baca.'
    if args.live:
        if not flag('DRACK_CLAUDE_PUBLISH_PAUSED'):
            failure = 'Perpindahan scheduler belum dikonfirmasi.'
        elif not draft_path.exists():
            failure = f'Belum ada {format_name} yang lolos pemeriksaan untuk slot ini.'
        else:
            try:
                draft = json.loads(draft_path.read_text(encoding='utf-8'))
                entry, status = release(journal, draft, today, start, now, slot, transition_day=legacy_day)
            except (APIError, RuntimeError, OSError, ValueError, KeyError) as error:
                failure = str(error)
    details = (f'# DRACK News · {today} WIB\n\n'
               f'## {format_name} {opening:%H.%M} WIB\n\n- {failure or status}\n'
               f'- Followers saat cek {account["followers_count"]}.\n')
    if entry.get('video'):
        details += f'- Video {entry["video"]}\n'
    if entry.get('id'):
        try:
            permalink = graph(entry['id'], fields='permalink').get('permalink')
            details += f'- Instagram {permalink}\n'
        except APIError as error:
            details += f'- ID Instagram {entry["id"]}. Permalink belum tersedia. {error}\n'
    if targets := draft.get('target_keywords'):
        details += '\n## Pencarian untuk target komentar manual\n\n'
        details += '\n'.join(f'- {term}' for term in targets) + '\n'
    save_output('publication.md', details)
    if journal:
        if not failure:
            collect_growth(media, dt.datetime.now(dt.timezone.utc), journal, fetcher)
        journal.save()
    if failure:
        sys.exit(1)


if __name__ == '__main__':
    try:
        main()
    except (APIError, RuntimeError, OSError, ValueError) as error:
        sys.exit(str(error))
