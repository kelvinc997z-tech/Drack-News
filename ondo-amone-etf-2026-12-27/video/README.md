# DRACK explainer template

A Remotion project for DRACK News vertical explainers (Reels, 1080×1920, 30 fps): grey and near-black studios with hard cuts,
chrome and gloss 3D objects, one green accent, a small keyword at the top that follows the voice word by word, and a calm
ElevenLabs narrator. It was made from episode 2's English 90 s cut (`../../btc-kuantum-explainer-v2-en-90/`), and the
`episode/` folder ships filled with that cut as a working example. Rendering it gives the same film.

Start with **TEMPLATE.md**: the step-by-step workflow for a new episode, the commands, and the conventions.
**DESIGN.md** is the visual and sound direction, with the values measured from the reference.

## antislop

antislop runs in **DURING** mode for every episode made from this template: the rules apply while the script, the shots,
the on-screen copy and the code comments are written, and the episode ends with the Delivery Gate report. The skills are in
`/home/user/drack-news/.claude/skills/` (`antislop`, `antislop-copywriting`, `antislop-human`, `antislop-code`). Use
antislop-copywriting for the script and the caption. Copy `anti-slop/REPORT.template.md` to
`anti-slop/report-YYYY-MM-DD-<lang>.md` and fill it in at the end. An owner override is recorded word for word in the
wording used in episode 2's reports (`../../btc-kuantum-explainer-v2-en-90/anti-slop/`, rule R-37), with the date changed.

## Layout

```
episode/                 THE ONLY FOLDER A NEW EPISODE EDITS
  meta.json              title, language, CTA, disclaimer, output names, timing, voice, ASR prompt, cover words
  lines.json             the script: id, text (shown and subtitled), say (spoken), optional clip / asr
  shots.tsx              the shots (React) and the cut list (which word each shot cuts on)
  sfx.json               sound events anchored to words (whoosh, tick, flip, clack, thump, click, shimmer, chime, hum)
  facts.md               a source for every claim and number
  vo/cache/              cached ElevenLabs takes (mp3) and index.json  (committed: the voice is paid for once)
  build/                 generated: dur.json, words.json, timeline.json (committed, small); wav/ (not committed)
src/
  kit/                   2D kit: tokens.ts (palette, type, safe area, keyword and mark placement: ONE file), timing,
                         cut logic, Keyword (with the carry-over fix), Say phrases, Pill, Flip counter, Ring, DrackMark, fonts
  three/                 3D layer: Stage, materials, models/ (one file per object), ModelGallery, README.md
  Film.tsx               the film: hard cuts, studio backgrounds, keyword, mark, end fade, audio
  Cover.tsx              the cover still
  Root.tsx               compositions: DrackExplainer, ModelGallery, Cover
tools/                   tts.py, asr.py, timeline.py, mix.py, master_audio.sh, checks.py, cover.js, episode.py (shared paths)
public/                  fonts (OFL), brand/ (DRACK logo), audio/ (the mastered mix, generated)
anti-slop/               REPORT.template.md
CAPTION.template.md      Instagram caption structure, English and Indonesian
DESIGN.md  TEMPLATE.md
out/                     renders (only the three proof files are tracked)
```

## Quick start

```sh
npm install
npx remotion studio                       # preview DrackExplainer, ModelGallery and Cover
```

The full offline build of the example (no ElevenLabs requests) is in TEMPLATE.md, "Build from cache".

## Where the caches live

| what | where | in git |
|---|---|---|
| ElevenLabs takes | `episode/vo/cache/*.mp3` + `index.json` (1.6 MB for the example) | yes |
| trimmed voice wavs | `episode/build/wav/` (rebuilt by `tools/tts.py --offline`) | no |
| word timings, durations, timeline | `episode/build/*.json` | yes (small; needed for typecheck) |
| mix and master | `out/mix.wav`, `public/audio/episode_mix.flac` (rebuilt by mix.py + master_audio.sh) | no |
| Whisper model | faster-whisper's own cache (`~/.cache/huggingface`) | no |
| npm packages | `node_modules/` | no |
| Remotion bundler cache | `.cache/` and `node_modules/.cache` (several hundred MB) | no |

Because the mastered audio is not in git, a fresh clone runs the "Build from cache" steps once before rendering the film.

## Proof renders (tracked)

- `out/drack_btc_quantum_en_90s.mp4`: the example episode rendered from this template (89.8 s).
- `out/model_gallery.mp4`: every model on the light and dark studios (32 s).
- `out/cover.png`: the cover from `node tools/cover.js`.

## Licences

Remotion is free for individuals and companies with up to 3 employees; larger companies need a company licence
(https://www.remotion.dev/license). three.js and @react-three/fiber: MIT. Montserrat and Playfair Display: SIL OFL
(`public/fonts/OFL-Montserrat.txt`). Voice: ElevenLabs premade "Liam" under the account's plan terms. Music and SFX are
synthesised in `tools/mix.py`. Each episode keeps its own CREDITS list.
