#!/usr/bin/env python3
"""Publish one Reel to the DRACK News Instagram account.
  ig_publish.py --video URL --cover URL --caption FILE [--publish]
Without --publish it only creates the media container and waits until Instagram has processed it (nothing goes live).
With --publish it then publishes and prints the permalink. Run it with --publish only after the owner has approved the post
(or has switched on auto-post in RUNBOOK.md). URLs must be public (GitHub Pages of kelvinc997z-tech/drack-news-media, which
needs 1 to 3 minutes after a push; a container that fails with error 2207076 means Instagram could not fetch the file yet).
The access token is injected by the network proxy for graph.facebook.com; this script never reads or stores a key."""
import argparse, json, sys, time, urllib.parse, urllib.request, urllib.error
IG = '17841472332364409'; API = 'https://graph.facebook.com/v23.0'
def call(path, data=None, **q):
    url = f"{API}/{path}" + (f"?{urllib.parse.urlencode(q)}" if q else '')
    req = urllib.request.Request(url, urllib.parse.urlencode(data).encode() if data is not None else None)
    try: return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e: return json.loads(e.read() or b'{}')
ap = argparse.ArgumentParser(); ap.add_argument('--video', required=True); ap.add_argument('--cover'); ap.add_argument('--caption', required=True)
ap.add_argument('--publish', action='store_true'); ap.add_argument('--retries', type=int, default=6); a = ap.parse_args()
caption = open(a.caption).read().strip()
if '—' in caption: sys.exit('caption contains an em dash; fix the copy first')
for attempt in range(a.retries):
    body = dict(media_type='REELS', video_url=a.video, caption=caption, share_to_feed='true')
    if a.cover: body['cover_url'] = a.cover
    r = call(f'{IG}/media', body)
    if 'id' not in r: sys.exit(f"container failed: {r}")
    cid = r['id']; print('container', cid)
    for _ in range(40):
        s = call(cid, fields='status_code,status')
        if s.get('status_code') in ('FINISHED', 'ERROR', 'EXPIRED'): break
        time.sleep(10)
    print(s.get('status_code'), s.get('status'))
    if s.get('status_code') == 'FINISHED': break
    if attempt + 1 < a.retries: print('retrying in 60 s (GitHub Pages may still be publishing)'); time.sleep(60)
else: sys.exit('could not create a finished container')
if not a.publish: print('ready, not published'); sys.exit(0)
p = call(f'{IG}/media_publish', dict(creation_id=cid))
if 'id' not in p: sys.exit(f"publish failed: {p}")
print('published', p['id'], call(p['id'], fields='permalink').get('permalink'))
