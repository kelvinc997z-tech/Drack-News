"""Publish the explicitly approved December 23 editorial Reel."""
from datetime import datetime, timezone
from pathlib import Path

from agent_state import Journal
from api import IG, graph
from ig_publish import check_caption, prepare, publish
from master_agent import WIB, validate_draft, hosted_asset

KEY = '2026-12-23:extra'
STORY = 'anthropic-zcash-quantum-2026-12-23'
KEYWORD = 'Zcash quantum research'


def main():
    now = datetime.now(timezone.utc)
    if now.astimezone(WIB).date().isoformat() != '2026-12-23':
        raise SystemExit('Persetujuan hanya berlaku untuk 23 Desember WIB.')
    caption = (Path(__file__).parent / 'video/CAPTION.md').read_text().split('# English', 1)[1].split('# Indonesia', 1)[0].strip()
    check_caption(caption)
    draft = dict(
        story_id=STORY, format='Crypto News', language='en', keyword=KEYWORD,
        caption=caption, verified_at='2026-12-23T07:54:00+00:00',
        source_domains=['theblock.co', 'github.com'],
        video='drack-anthropic-zcash-2026-12-23.mp4',
        video_sha256='b296ff246806fd463d39eb685629af00131d44092513cad68bbaa35d844db9ce',
        cover='cover-anthropic-zcash-2026-12-23.jpg',
        cover_sha256='385a6b5a8066527d9cdd16b27b2f0a6a70e65a1be20cd5741182bb2b99397360',
        checks={k: True for k in ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights')},
    )
    validate_draft(draft, now)
    journal = Journal()
    posts = journal.data['posts']
    if posts.get('2026-12-23:news', {}).get('status') != 'published':
        raise SystemExit('Publikasi slot pagi belum terverifikasi.')
    if KEY in posts or any(p.get('status') == 'pending' for p in posts.values()):
        raise SystemExit('Jurnal sudah memiliki entri atau transaksi pending. Perlu rekonsiliasi.')
    def already_live():
        rows = graph(f'{IG}/media', fields='id,caption', limit=25).get('data', [])
        return any(KEYWORD.lower() in (m.get('caption') or '').split('\n')[0].lower() for m in rows)
    if already_live():
        raise SystemExit('Reel serupa sudah ada di Instagram.')
    video = hosted_asset(draft['video'], draft['video_sha256'], 'video/mp4')
    cover = hosted_asset(draft['cover'], draft['cover_sha256'], 'image/jpeg')
    container = prepare(video, cover, caption, retries=1)
    post = dict(status='pending', story_id=STORY, digest=draft['video_sha256'],
                video=video, container=container, duration_seconds=60,
                format='Crypto News', keyword=KEYWORD, distribution_mode='editorial-extra')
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
