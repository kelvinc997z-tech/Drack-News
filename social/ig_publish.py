#!/usr/bin/env python3
"""Prepare an Instagram Reel from public media URLs and optionally publish it."""
import argparse
import os
from pathlib import Path
import sys
import time

# Keep compatibility with the existing runbook command, python3 -I social/ig_publish.py.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from api import APIError, IG, graph


def prepare(video, cover, caption, retries=6):
    body = dict(media_type='REELS', video_url=video, caption=caption, share_to_feed='true')
    if cover:
        body['cover_url'] = cover
    for attempt in range(retries):
        try:
            container = graph(f'{IG}/media', form=body)['id']
        except APIError as error:
            if error.subcode != 2207076 or attempt + 1 == retries:
                raise
        else:
            for _ in range(40):
                status = graph(container, fields='status_code')['status_code']
                if status == 'FINISHED':
                    return container
                if status in ('ERROR', 'EXPIRED'):
                    break
                time.sleep(10)
        if attempt + 1 < retries:
            time.sleep(60)
    raise RuntimeError('Instagram tidak menyelesaikan media container')


def publish(container):
    return graph(f'{IG}/media_publish', form={'creation_id': container})['id']


def check_caption(caption):
    if not caption or '—' in caption or len(caption) > 2200:
        raise RuntimeError('Caption kosong, mengandung em dash, atau melebihi 2.200 karakter')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--video', required=True)
    parser.add_argument('--cover')
    parser.add_argument('--caption', type=Path, required=True)
    parser.add_argument('--publish', action='store_true')
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--retries', type=int, default=6)
    args = parser.parse_args()
    if args.publish and (args.dry_run or os.environ.get('DRACK_LEGACY_PUBLISH') != 'enabled'):
        parser.error('Gunakan Master Agent untuk penerbitan V2. Mode penerbit lama memerlukan DRACK_LEGACY_PUBLISH=enabled.')
    caption = args.caption.read_text(encoding='utf-8').strip()
    check_caption(caption)
    if args.dry_run:
        print('Caption valid. Tidak ada panggilan Instagram.')
        return
    container = prepare(args.video, args.cover, caption, args.retries)
    if args.publish:
        media_id = publish(container)
        print('published', media_id, graph(media_id, fields='permalink').get('permalink'))
    else:
        print('ready, not published')


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError, KeyError) as error:
        sys.exit(str(error))
