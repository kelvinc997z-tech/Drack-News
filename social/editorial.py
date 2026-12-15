"""Find recent crypto coverage and generate the next day's English SEO inputs."""
import datetime as dt
from email.utils import parsedate_to_datetime
import os
import re
import urllib.error
import urllib.request
from xml.etree import ElementTree

FEEDS = {
    'CoinDesk': 'https://www.coindesk.com/arc/outboundfeeds/rss/',
    'Decrypt': 'https://decrypt.co/feed',
    'Cointelegraph': 'https://cointelegraph.com/rss',
    'Federal Reserve': 'https://www.federalreserve.gov/feeds/press_monetary.xml',
}
KEYWORDS = {
    'Federal Reserve rate decision': r'\b(fed|fomc|federal reserve)\b.*\b(rate|cut|hold|decision)\w*\b',
    'Bitcoin quantum risk': r'\b(bitcoin|btc|bip[- ]?360)\b.*\bquantum\b|\bquantum\b.*\b(bitcoin|btc)\b',
    'Bitcoin ETF': r'\b(bitcoin|btc)\b.*\betfs?\b',
    'Bitcoin': r'\b(bitcoin|btc)\b',
    'Ethereum': r'\b(ethereum|ether|eth)\b',
    'Stablecoins': r'\bstablecoins?\b',
    'Solana': r'\b(solana|sol)\b',
    'Crypto regulation': r'\b(regulation|regulators|sec|cftc)\b',
    'Crypto wallet security': r'\b(wallet|exploit|hack|phishing)\w*\b',
}


def discover(now):
    if os.environ.get('DRACK_OFFLINE', '').lower() == 'true':
        return [], list(FEEDS)
    articles = []
    unavailable = []
    for source, url in FEEDS.items():
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'DRACK-News/2.0'})
            with urllib.request.urlopen(req, timeout=12) as response:
                doc = ElementTree.fromstring(response.read(2_000_000))
        except (OSError, ElementTree.ParseError):
            unavailable.append(source)
            continue
        for item in doc.findall('./channel/item'):
            try:
                when = parsedate_to_datetime(item.findtext('pubDate', ''))
            except (TypeError, ValueError):
                continue
            title, link = item.findtext('title', ''), item.findtext('link', '')
            if when.tzinfo and dt.timedelta() <= now - when <= dt.timedelta(hours=24) and link.startswith('https://'):
                articles.append((source, ' '.join(title.split()), link, when))
    return articles, unavailable


def plan(articles, unavailable, recent=()):
    ranked = []
    for keyword, pattern in KEYWORDS.items():
        matches = [(source, title, url, when) for source, title, url, when in articles if re.search(pattern, title, re.I)]
        outlets = {row[0] for row in matches}
        if len(outlets) >= 2:
            ranked.append((keyword, matches, len(outlets), sum(keyword.casefold() in caption.casefold() for caption in recent)))
    if ranked:
        keyword, sources, _, _ = max(ranked, key=lambda row: (row[2], -row[3], ' ' in row[0], len(row[1])))
        # Show several independent outlets before additional items from any one.
        seen = set()
        diverse, extras = [], []
        for article in sorted(sources, key=lambda row: row[3], reverse=True):
            source = article[0]
            bucket = extras if source in seen else diverse
            bucket.append(article)
            seen.add(source)
        sources = diverse + extras
        topic = keyword
        headline = sources[0][1].strip()
        # An event-specific phrase avoids repeating broad caption leads such
        # as "Bitcoin" across unrelated stories. This is still an unverified
        # research candidate, never a publishable or fact-checked draft.
        keyword = ' '.join(headline.split()[:9]).rstrip('.,;:!?') or topic
        line = headline if headline else f'{topic}: verify the latest development before writing the script.'
        kind = 'Crypto News'
    else:
        keyword, sources, line, kind = 'Bitcoin transaction fees', [], 'Bitcoin transaction fees explained: what are you paying for?', 'Crypto FAQ'
        topic = keyword
    tag = '#' + re.sub(r'[^A-Za-z0-9_]', '', topic)
    return {
        'format': kind, 'topic': topic, 'keyword': keyword, 'caption_first_line': line, 'screen_keyword': keyword,
        'status': 'research-candidate', 'facts_checked': False,
        'hashtags': [tag, '#CryptoNews' if sources else '#CryptoEducation', '#DrackNews'],
        'target_keywords': [
            keyword, f'{keyword} explained', f'{keyword} {kind}', f'{keyword} discussion',
            f'{keyword} for beginners', f'{keyword} FAQ', f'{keyword} analysis', f'{keyword} Q&A',
            f'{keyword} misconceptions', tag,
        ],
        'sources': [{'source': s, 'title': t, 'url': u, 'published': d.isoformat()} for s, t, u, d in sources[:6]],
        'unavailable_feeds': unavailable,
    }


def format_plan(plan, day):
    return '\n'.join([
        f'# Rencana SEO · {day} WIB', '',
        f'- Format {plan["format"]}.',
        f'- Kata kunci utama **{plan["keyword"]}**.',
        f'- Kalimat pertama caption `{plan["caption_first_line"]}`',
        f'- Hashtag usulan {" ".join(plan["hashtags"])}.',
        f'- Kata kunci di layar `{plan["screen_keyword"]}`.',
        f'- Pencarian untuk target komentar {" / ".join(plan["target_keywords"])}.',
        f'- Feed gagal dibaca {", ".join(plan["unavailable_feeds"]) or "tidak ada"}.',
        '- Kandidat tren berasal dari liputan terbaru. Peringkat dan volume pencarian Instagram belum tersedia.',
        '', *[f'- {row["source"]} · {row["title"]} · {row["url"]}' for row in plan['sources']], '',
    ])
