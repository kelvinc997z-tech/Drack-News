#!/usr/bin/env python3
"""Builds the sound-effect library with the ElevenLabs Sound Effects API (episode/sfx_lib/<name>[_n].mp3).
Each effect is generated once and reused by every episode (tools/mix.py plays these files when they exist and falls back to
its synthesised version when not). Existing files are skipped; delete one to regenerate it.
Set ELEVENLABS_API_KEY from GitHub Secrets to generate additional effects.
Credits: about 20 per second of audio generated, drawn from the same monthly allowance as narration."""
import json, os, sys, urllib.request, urllib.error
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.join(os.path.dirname(HERE), 'episode', 'sfx_lib')
# name: (prompt, seconds, variants)
SPEC = {
 'whoosh':    ('Soft smooth whoosh transition, short airy swipe, subtle and clean, no music', .9, 2),
 'tick':      ('Single crisp soft UI tick, tiny and clean, dry, no reverb', .5, 3),
 'flip_tile': ('Short flip of a small plastic tile landing on a table, clean and dry', .5, 2),
 'clack':     ('Single solid plastic block clack, crisp and short, dry', .6, 2),
 'thump':     ('Soft deep low thump impact, rounded sub bass hit, short, cinematic', .8, 1),
 'chime':     ('Single clean glass bell chime note, bright and gentle, soft decay', 2.0, 1),
 'click':     ('Soft UI toggle switch click, short and dry', .5, 2),
 'shimmer':   ('Short subtle magical shimmer, rising sparkle swell, delicate', 1.5, 1),
 'hum':       ('Low soft electronic hum swell, subtle sci-fi drone building gently', 2.0, 1),
}
os.makedirs(LIB, exist_ok=True)
for name, (prompt, sec, n) in SPEC.items():
    for i in range(n):
        out = os.path.join(LIB, f'{name}.mp3' if n == 1 else f'{name}_{i + 1}.mp3')
        if os.path.exists(out) and os.path.getsize(out) > 1000: continue
        body = json.dumps(dict(text=prompt + ('' if i == 0 else f', variation {i + 1}'), duration_seconds=sec, prompt_influence=.6)).encode()
        key = os.environ.get('ELEVENLABS_API_KEY')
        if not key:
            sys.exit('ELEVENLABS_API_KEY is required for new sound effects')
        req = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', body,
                                     {'xi-api-key': key, 'Content-Type': 'application/json'})
        try: data = urllib.request.build_opener(NoRedirect).open(req, timeout=120).read()
        except urllib.error.HTTPError as e: sys.exit(f'{name}: HTTP {e.code}')
        except OSError: sys.exit(f'{name}: ElevenLabs connection failed')
        open(out, 'wb').write(data); print('made', os.path.basename(out), len(data))
