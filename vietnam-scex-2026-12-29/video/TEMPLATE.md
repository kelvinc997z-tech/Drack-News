# TEMPLATE: making a DRACK explainer episode

Copy the template, then change only `episode/` (and, for new objects, `src/three/models/`). The kit, the Film, the tools and
the look stay shared. antislop runs in DURING mode the whole way (README.md).

```sh
cp -r templates/drack-explainer <episode-folder>     # or: cp -al for node_modules to save disk, then npm install
cd <episode-folder> && npm install
```

## Conventions (hard limits)

| | |
|---|---|
| Frame | 1080×1920, 30 fps, H.264 yuv420p bt709, AAC, faststart |
| IG safe area | all text inside x 60–960, y 220–1540 (`SAFE` in `src/kit/tokens.ts`); phrases auto-fit to 860 px |
| Loudness | −14 LUFS integrated, true peak at most −1 dBTP (`tools/master_audio.sh`) |
| Cuts | hard cuts on spoken words; never closer than 1.26 s (`MIN_CUT_SPACING`); 0 flash windows |
| Voice | never sped up or slowed down. To shorten, rewrite the line or `clip` a cached take |
| Subtitles | a separate SRT (`meta.output.srt`); no burned-in captions |
| Facts | no fabricated numbers: every number on air has a row in `episode/facts.md` with a source; estimates say "about", "estimate" or "reported" |
| Reference | the reference video is studied, never used: no copied footage, photos, wording, icons, compositions or audio |
| Length | Reels cut 88–90 s (hard max 90.0) unless the brief says otherwise |
| Copy | no em dashes anywhere (script, SRT, screen, docs, comments); antislop-copywriting rules |

## Commands

```sh
npm install
npx remotion studio                                            # live preview of all compositions
npx remotion render DrackExplainer out/<name>.mp4               # the film (npm run render -- out/<name>.mp4)
npx remotion render ModelGallery out/model_gallery.mp4          # every 3D model, light and dark (npm run gallery)
node tools/cover.js                                             # cover PNG to meta.output.cover (npm run cover)
npx remotion still DrackExplainer f.jpg --frame=800             # one frame
npm run typecheck
```

Tools need ffmpeg 7 on PATH and a Python with numpy, scipy, soundfile, Pillow and faster-whisper:

```sh
export PATH=/home/user/lemomo-ai/lemo-opuscar/films/btc-turun-des-2026/tools/ffmpeg7/bin:$PATH
PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python
```

The browser is the local Chromium headless shell (`remotion.config.ts`, override with `REMOTION_BROWSER`); WebGL runs on
SwiftShader (`swangle`, override with `REMOTION_GL`), so no GPU is needed. A 90 s film renders in roughly 10 to 15 minutes at
concurrency 4 on this machine.

### Build from cache (no ElevenLabs requests)

```sh
$PY tools/tts.py --offline              # episode/build/wav/*.wav + dur.json from episode/vo/cache
$PY tools/asr.py                        # speech check + word times -> episode/build/words.json
python3 tools/timeline.py               # episode/build/timeline.json + the SRT
$PY tools/mix.py                        # out/mix.wav (pad, SFX, voice)
sh tools/master_audio.sh out/mix.wav public/audio/episode_mix.flac
npx remotion render DrackExplainer out/drack_btc_quantum_en_90s.mp4
$PY tools/checks.py all
node tools/cover.js
```

## Workflow

### 1. Brief

Write down: the news event, the date range, the language (`en` or `id`), the target length, the one question the episode
answers, and the CTA. Set `episode/meta.json`: `title`, `series`, `language`, `output` names, `cta`, `disclaimer`.

### 2. FACTS

Fill `episode/facts.md` before writing any script: one row per claim, the line it is used in, and the source (brief, URL,
date checked). Round the way the screen will ("about $41,400"). A number that cannot be verified is not used. No price
predictions.

### 3. Script (antislop-copywriting)

Write `episode/lines.json`, one object per narration line:

```json
{ "id": "L05", "text": "On screen and in the SRT.", "say": "How the narrator says it (numbers spelled out).", "clip": [1.2, null], "asr": "optional expected transcript" }
```

- `text` is what the keyword, phrases and SRT show; `say` is what is spoken (spell numbers and years: "twenty twenty-four").
- Structure that works for 90 s: hook with the number (L01 to L02), "Let us explain." style turn only if the owner wants it,
  trigger, the metaphor (padlock and key), the market reaction, precedent ("But we've seen this before."), the open question,
  disclaimer, CTA. About 16 lines, 210 to 230 spoken words for 90 s at Liam's pace.
- Run the antislop-copywriting checklist on the script: no buzzwords, no hype, no staccato drama, no mic-drop closers,
  no em dashes, colons only before real lists.
- Check every number against facts.md: `$PY tools/checks.py numbers`.

### 4. Voice (ElevenLabs, Liam)

`meta.json` `voice`: Liam `TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, stability 0.5, similarity_boost 0.75, style 0.1,
speaker boost on, seed 20261205. Same voice and settings for every episode, so the channel sounds the same.

```sh
$PY tools/tts.py --dry-run              # lists the lines that would be fetched and their characters; spends nothing
$PY tools/tts.py                        # fetches only lines whose "say" is not in the cache
$PY tools/tts.py --only L05,L13         # limit to some lines
```

- Cost: ElevenLabs bills by characters of `say` (the neighbours sent as context are not billed as speech). A 90 s script is
  about 1,300 to 1,500 characters; one retake of a line costs that line's characters again. Run `--dry-run` first and keep
  retakes few. A cached line is never fetched again: the cache key is sha1(voice, model, settings, say).
- The proxy injects the API key; the tool sends only the placeholder header `xi-api-key: proxy-injected`. Never store a key.
- Exit code 2 means the API refused (plan limits, 401/402). Do not switch voices or work around the plan; ask the owner.
- To shorten without a new request, add `"clip": [start, end]` (seconds of the trimmed take, `null` = to the end).
- Commit `episode/vo/cache/` with the episode: it is what makes the episode rebuildable offline.

### 5. Checks on the voice

```sh
$PY tools/asr.py                        # each line: word similarity >= 0.85 and every number heard; exit 1 on a miss
```

If Whisper spells a name differently (CISA as "sisa"), add it to the replacement tables in `tools/asr.py` or to the line's
`asr` field. Put names in `meta.asr.prompt`. Fix a bad take by changing `say` (a new request), not by forcing the check.

### 6. Shots

Edit `episode/shots.tsx`. Each shot is a component `({ T, t, d }) => ...` (film seconds, seconds since its cut, shot length),
and `SHOTS` at the bottom lists them:

```tsx
{ id: 'S07', at: cut('L04', 'NSA'), dark: true, C: S07 },
```

- One visual idea per shot; cut on the word that names it; alternate light and dark studios; 1.2 to 5.5 s per shot.
- Keep each entry on one line in exactly that form (optionally `cut(...) - .1`): `tools/mix.py` and `tools/checks.py` read
  the cut times from the text.
- Motion lands on words: `W('L05', 'lock')` is the word's start time, `ws(line, [words])` gives the times for `<Say>`.
- 2D from `../src/kit` (Txt, Say, Pill, Flip, Ring, tokens); 3D from `../src/three` (Stage, Shadow, push, models).
  New objects go in `src/three/models/` with the shared props API (`src/three/README.md`), never inline in a shot.
- `mark: false` hides the DRACK mark (the CTA shot).
- Type-only beats are fine and break the rhythm. At most two glowing elements per shot. One green accent.

### 7. Timing

```sh
python3 tools/timeline.py
```

Joins the takes with `meta.timing` (lead 0.10 s, tail 0.20 s, so about 0.3 s between lines; end hold 1.6 s), aligns the
script words to Whisper's times, writes the keyword track and the SRT. It prints the total: trim the script or `clip` a take
if it is over the target. Names in `meta.keywordProperNames` keep their capital letter in the keyword.

### 8. Mix and master

Edit `episode/sfx.json`: sound events anchored to words (`"at": ["L04", "nsa"]`), applied after a soft whoosh on every cut.
Sounds: tick, flip_tile, clack, thump, chime, click, shimmer, hum. Keep it sparse.

```sh
$PY tools/mix.py
sh tools/master_audio.sh out/mix.wav public/audio/episode_mix.flac
```

### 9. Render

```sh
npx remotion studio                     # look through it first
npx remotion render DrackExplainer <meta.output.video>
```

### 10. Self-check

```sh
$PY tools/checks.py all --video <meta.output.video>
```

Must pass: numbers (all found), loudness (−14 LUFS, at most −1 dBTP), cuts (spacing at least 1.26 s, 0 flash windows), sync
(median near 0, p90 under 0.1 s). `safe` flags edge energy outside the safe area: text there is a FAIL; a 3D object reaching
past x 960 (the chip in S05, the coin shadow in S02 of the example) is allowed but check that it does not clash with the IG
buttons. Then look at `out/sheet_mid.jpg` and `out/sheet_end.jpg` shot by shot, and ffprobe the file (duration, bt709,
faststart).

### 11. Cover

Set `meta.cover`: `kicker` ("DRACK NEWS · EXPLAINER"), `headline` (two lines; one word in `*stars*` becomes Playfair italic),
`headlineSize`, `pill` (a real figure from facts.md), `model` (padlock, coin, key, chip or block; add others to the HERO map
in `src/Cover.tsx`). Then `node tools/cover.js` and check the PNG.

### 12. Caption

Copy `CAPTION.template.md` to `CAPTION.md` and fill both languages: hook, trigger, context, open question, disclaimer,
follow line, 15 hashtags. Figures must match facts.md.

### 13. antislop report

Copy `anti-slop/REPORT.template.md` to `anti-slop/report-YYYY-MM-DD-<lang>.md` and fill every rule with PASS, FAIL or N/A
and the measured values from step 10. No FAIL at delivery. Owner overrides are written word for word in the agreed format.

### 14. Commit

The owner commits. Before handing over: `git status` shows only the episode's files, the three renders you want tracked
(`.gitignore` keeps `out/` otherwise empty), `episode/vo/cache/`, and no keys, logs or `node_modules`. Add the episode's
CREDITS (voice takes and requests used, assets, licences).
