"""Publish the owner-approved December 24 editorial Reel (Circle and Variational)."""
from datetime import datetime, timezone
from pathlib import Path

from agent_state import Journal
from api import IG, graph
from ig_publish import prepare, publish
from master_agent import WIB, hosted_asset, normalize, validate_draft

DAY = '2026-12-24'
KEY = f'{DAY}:extra'
STORY = 'circle-variational-arc-2026-12-24'
KEYWORD = 'Circle and Variational'
VIDEO = ('drack-circle-variational-arc-2026-12-24.mp4', '9836c575b8ccca5a79ddec0be37e96deaedfcc3e0aabe17bbe948d23e184d335')
COVER = ('cover-circle-variational-arc-2026-12-24.jpg', '5b4db9dddf963c37e4e99411e888721e9e533e42e17b2c825654c4081a79865e')


def main():
    now = datetime.now(timezone.utc)
    if now.astimezone(WIB).date().isoformat() != DAY:
        raise SystemExit('Persetujuan hanya berlaku untuk 24 Desember WIB.')
    caption = (Path(__file__).parent / 'video/CAPTION.md').read_text().split('# English', 1)[1].split('# Indonesia', 1)[0].strip()
    draft = dict(
        story_id=STORY, format='Crypto News', language='en', keyword=KEYWORD, hook_variant='headline-first',
        caption=caption, verified_at='2026-12-24T13:32:00+07:00', source_domains=['circle.com', 'theblock.co'],
        video=VIDEO[0], video_sha256=VIDEO[1], cover=COVER[0], cover_sha256=COVER[1],
        checks={k: True for k in ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights')},
    )
    caption, topic = validate_draft(draft, now)
    journal = Journal()
    posts = journal.data['posts']
    if any(key.startswith(f'{DAY}:') for key in posts) or any(p.get('status') == 'pending' for p in posts.values()):
        raise SystemExit('Jurnal sudah memiliki entri hari ini atau transaksi pending. Perlu rekonsiliasi.')

    def already_live():
        rows = graph(f'{IG}/media', fields='id,caption,timestamp', limit=25).get('data', [])
        return any(topic in normalize((m.get('caption') or '').split('\n')[0]) for m in rows)

    if already_live():
        raise SystemExit('Reel serupa sudah ada di Instagram.')
    video = hosted_asset(draft['video'], draft['video_sha256'], 'video/mp4')
    cover = hosted_asset(draft['cover'], draft['cover_sha256'], 'image/jpeg')
    container = prepare(video, cover, caption, retries=1)
    post = dict(status='pending', story_id=STORY, digest=draft['video_sha256'], video=video, container=container,
                duration_seconds=60, format='Crypto News', keyword=KEYWORD, hook_variant='headline-first',
                distribution_mode='editorial-extra')
    posts[KEY] = post
    journal.save()
    if already_live():
        post['status'] = 'blocked'
        journal.save()
        raise SystemExit('Reel serupa muncul sebelum publikasi.')
    post.update(status='published', id=publish(container), published_at=datetime.now(timezone.utc).isoformat())
    journal.save()
    permalink = graph(post['id'], fields='permalink').get('permalink')
    if permalink:
        post['permalink'] = permalink
        journal.save()
    print('Reel diterbitkan:', post['id'], permalink)


if __name__ == '__main__':
    main()
