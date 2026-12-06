# DRACK News explainer #2, English 90 s cut: "Bitcoin, quantum and fear"

A 90-second cut of the English vertical explainer (1080×1920, 30 fps, 89.8 s, 29 shots) about the early-December Bitcoin drop and the quantum
scare. It is built in [Remotion](https://www.remotion.dev/) to match the look, pacing and grammar of a reference video:
grey and near-black studios with hard cuts, chrome 3D objects (`@remotion/three`), one green accent, and a small keyword at the
top that follows the voice word by word. The full English version it was cut from is untouched in `../btc-kuantum-explainer-v2-en/`; TREATMENT.md lists the cuts.

Deliverables: `out/drack_btc_quantum_en_90s.mp4` (H.264/AAC, faststart) and `out/drack_btc_quantum_en_90s.srt` (separate subtitles).

Read first: `DESIGN.md` (the direction, with values measured from the reference), `TREATMENT.md` (beats, shots, script changes),
`FACTS.md` (a source for every claim) and `anti-slop/report-2026-12-06-en-90s.md` (the antislop Delivery Gate report).

## Build (offline, from cached voice takes)

```sh
npm ci
export PATH=/path/to/ffmpeg7/bin:$PATH          # ffmpeg 7 or later, for master_audio.sh
PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python   # any Python with numpy, scipy, soundfile, faster-whisper

$PY tools/tts_elevenlabs.py vo/lines.json vo --voice TX3LPaxmHKxFdv7VOQHJ --offline   # wavs from the vo/.eleven cache
$PY tools/asr_en.py vo/lines.json vo            # English speech check, writes vo/words.json (word times)
python3 tools/timeline.py                        # src/timeline.json and out/drack_btc_quantum_en_90s.srt
$PY tools/mix.py                                 # out/mix.wav: voice, synthesised pad and SFX
sh tools/master_audio.sh out/mix.wav public/audio/drack_quantum_en_90s_mix.flac   # -14 LUFS, at most -1 dBTP
npx remotion render DrackQuantumEn90 out/drack_btc_quantum_en_90s.mp4
```

`npm run studio` opens the Remotion Studio. One still: `npx remotion still DrackQuantumEn90 f.jpg --frame=800`.

The browser is the pre-installed Chromium headless shell (`remotion.config.ts`; override with `REMOTION_BROWSER`). WebGL runs on
SwiftShader (`swangle`; override with `REMOTION_GL`), so no GPU is needed. Colour is bt709, yuv420p.

### Changing a voice line

Edit `vo/lines.json` (`text` is shown and subtitled, `say` is spoken), then run the TTS step without `--offline` (add `--only L05`
to limit it). A line with `"clip": [start, end]` uses only that part of its cached take (L15 keeps its second sentence). Only lines whose `say` changed are fetched. The session proxy injects the ElevenLabs key; the script sends only the
placeholder header `xi-api-key: proxy-injected`, and no key is stored. Then run the ASR check, timeline, mix, master and render again.

## Structure

```
vo/lines.json          final script (16 lines)          vo/.eleven/     cached ElevenLabs takes (index.json maps line to take)
src/Root.tsx           composition and local fonts      src/Film.tsx    hard cuts, studio backgrounds, keyword, DRACK mark
src/Shots.tsx          the 29 shots and their cut words  src/ui.tsx      type, phrases, pills, flip counter, ring, mark, timing
src/three/kit.tsx      3D: studio lighting, chrome and gloss materials, coin, padlock, key, chip, domino, slab, block
tools/                 tts_elevenlabs.py, asr_en.py, timeline.py, mix.py, master_audio.sh
public/fonts, public/audio
```

What is 3D and what is SVG:

- 3D (`@remotion/three`): coin (S02, S20, S21, S33), quantum chip (S05, S12, S14), document slabs (S07, S08, S24),
  padlock (S10, S13, S23), key (S11, S13), dominoes (S17), cubes (S18, S22, S26). Lighting is three's procedural
  `RoomEnvironment` through PMREM, with ACES tone mapping and a soft contact shadow.
- SVG: the keyword and all text, word-by-word phrases, green pills, flip counters (S03, S06, S25), the progress ring (S21),
  the timeline (S22) and the DRACK mark. S01, S04, S09, S18b, S19, S25 and S32 are type only. Shot ids skip S27 to S31 (cut with line L14 and the first sentence of L15).
S18b is new in the English cut: the ETF clause runs longer in English, so it got its own shot to keep shots under 6 s.

## Licences

- Remotion is free for individuals and for companies with up to 3 employees; larger companies need a company licence
  (https://www.remotion.dev/license).
- three.js and @react-three/fiber: MIT. Montserrat and Playfair Display: SIL OFL. Voice: ElevenLabs premade "Liam" under the
  account's plan terms. Music and SFX are synthesised in `tools/mix.py`. Details in `CREDITS`.
