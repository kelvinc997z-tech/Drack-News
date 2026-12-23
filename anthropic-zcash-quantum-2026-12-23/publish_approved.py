"""Publish the explicitly approved December 23 editorial Reel."""
from datetime import datetime, timezone
from pathlib import Path

from agent_state import Journal
from api import IG, graph
from ig_publish import check_caption, prepare, publish
from master_agent import WIB, validate_draft, hosted_asset

KEY = '2026-12-23:extra-dario'
STORY = 'anthropic-zcash-quantum-2026-12-23-dario'
KEYWORD = 'Zcash quantum research'


def main():
    now = datetime.now(timezone.utc)
    if now.astimezone(WIB).date().isoformat() != '2026-12-23':
        raise SystemExit('Persetujuan hanya berlaku untuk 23 Desember WIB.')
    caption = (Path(__file__).parent / 'video/CAPTION.md').read_text().split('# English', 1)[1].split('# Indonesia', 1)[0].strip()
    caption = caption.replace('Source: The Block, December 22.', 'Source: The Block, December 22, 2026.\n\nArchive footage: Dario Amodei, U.S. Senate Judiciary Committee, July 25, 2023. He was discussing AI regulation, not Zcash.')
    check_caption(caption)
    draft = dict(
        story_id=STORY, format='Crypto News', language='en', keyword=KEYWORD,
        caption=caption, verified_at='2026-12-23T07:54:00+00:00',
        source_domains=['theblock.co', 'github.com'],
        video='drack-anthropic-dario-2026-12-23.mp4',
        video_sha256='6bb4a0bc2bf2e1c79641195334bc9af91bc57f1613402c026c81e7f20c4a23c8',
        cover='cover-anthropic-dario-2026-12-23.jpg',
        cover_sha256='bf6c2bb7946aa2804395286560744c51d366a3de403880f6fd656c606bbbd7a4',
        checks={k: True for k in ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights')},
    )
    validate_draft(draft, now)
    journal = Journal()
    posts = journal.data['posts']
    if posts.get('2026-12-23:news', {}).get('status') != 'published':
        raise SystemExit('Publikasi slot pagi belum terverifikasi.')
    original = posts.get('2026-12-23:extra-3d', {})
    if original.get('id') != '18159592795521566' or original.get('status') != 'published':
        raise SystemExit('Original journal record mismatch')
    if KEY in posts or any(p.get('status') == 'pending' for p in posts.values()):
        raise SystemExit('Jurnal sudah memiliki entri atau transaksi pending. Perlu rekonsiliasi.')
    def already_live():
        rows = graph(f'{IG}/media', fields='id,caption', limit=25).get('data', [])
        return any(str(m.get('id')) in (original['id'], '18017220842989729') or KEYWORD.lower() in (m.get('caption') or '').split('\n')[0].lower() for m in rows)
    if already_live():
        raise SystemExit('Reel serupa sudah ada di Instagram.')
    video = hosted_asset(draft['video'], draft['video_sha256'], 'video/mp4')
    cover = hosted_asset(draft['cover'], draft['cover_sha256'], 'image/jpeg')
    container = prepare(video, cover, caption, retries=1)
    post = dict(replaces_id=original['id'], status='pending', story_id=STORY, digest=draft['video_sha256'],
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
