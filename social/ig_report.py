#!/usr/bin/env python3
"""Daily account report for the DRACK News Instagram account (read-only).
Prints followers, post count and the last posts with likes and comments; appends one row per run to growth/daily-log.csv.
Insights (reach, views) need the instagram_manage_insights permission on the token; without it they are reported as unavailable.
The access token is injected by the network proxy for graph.facebook.com; this script never reads or stores a key."""
import csv, datetime, json, os, sys, urllib.parse, urllib.request, urllib.error
IG = '17841472332364409'; API = 'https://graph.facebook.com/v23.0'
LOG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'growth', 'daily-log.csv')
def get(path, **q):
    try: return json.load(urllib.request.urlopen(f"{API}/{path}?{urllib.parse.urlencode(q)}", timeout=60))
    except urllib.error.HTTPError as e: return json.loads(e.read() or b'{}')
acct = get(IG, fields='username,followers_count,follows_count,media_count')
media = get(f'{IG}/media', fields='id,permalink,timestamp,like_count,comments_count,caption', limit=30).get('data', [])
if 'error' in acct: sys.exit(f"account read failed: {acct['error'].get('message')}")
print(f"@{acct['username']}: {acct['followers_count']} followers, following {acct['follows_count']}, {acct['media_count']} posts")
ins_ok = None
for m in media[:7]:
    ins = get(f"{m['id']}/insights", metric='reach,views,saved,shares')
    if 'data' in ins: ins_ok = True; vals = {d['name']: d['values'][0]['value'] for d in ins['data']}
    else: ins_ok = False if ins_ok is None else ins_ok; vals = {}
    print(f"  {m['timestamp'][:16]}  likes {m.get('like_count')}  comments {m.get('comments_count')}  " + (f"views {vals.get('views')} reach {vals.get('reach')} saves {vals.get('saved')} shares {vals.get('shares')}  " if vals else '') + m['permalink'])
if ins_ok is False: print('  (views and reach unavailable: the token lacks the instagram_manage_insights permission)')
os.makedirs(os.path.dirname(LOG), exist_ok=True)
new = not os.path.exists(LOG)
with open(LOG, 'a', newline='') as f:
    w = csv.writer(f)
    if new: w.writerow(['date_utc', 'followers', 'following', 'posts', 'last_post_likes', 'last_post_comments'])
    w.writerow([datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M'), acct['followers_count'], acct['follows_count'], acct['media_count'],
                media[0].get('like_count') if media else '', media[0].get('comments_count') if media else ''])
