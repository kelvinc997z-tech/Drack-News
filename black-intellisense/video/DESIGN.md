# DESIGN: the DRACK explainer format (template)

The look rules every episode built from this template follows. Taken from the reference video the user supplied (720×1280, 111.9 s, an English explainer about
tokenised stocks). We copy its grammar and measurements. We do not copy its footage, photo, script, icons, compositions or audio.
Every number below was measured from the reference with ffmpeg and numpy (frames at 2 fps); 720 px values are multiplied by 1.5.

Design Read: a vertical news explainer for viewers who follow crypto and markets (Indonesian or English), in a monochrome
chrome-studio language with one green accent. Every new episode restates its own Design Read in its antislop report. Dial: ENERGY 1 / RHYTHM 2 / MOTION 3.

- ENERGY 1: calm narrator, grey studio, one accent; nothing shouts.
- RHYTHM 2: one grammar throughout (keyword, centred object, short phrase), broken on purpose by type-only beats, the flip-counter
  turn and the light/dark cuts.
- MOTION 3: every shot is choreographed. Objects assemble or move in on the beat they are named, and the camera always pushes or orbits.

## Palette (measured)

| Role | Value | Where it was measured |
|---|---|---|
| Light background | centre #F4F4F1, top #EFEFEF, bottom #D0D0CD | light studio frames (t = 38 s) |
| Dark background | edges #111111, centre up to #242424, bottom #0C0C0C | dark frames (t = 9 s, 75 s) |
| Accent glow (3D emissive, light leak) | #4CD359 core, #7FE9B2 faces, #C4FCF9 hot highlight | glowing cubes (t = 64 s) |
| Pill fill (vertical gloss) | top #4ED958, body #2F7237, bottom #1C3020, fading to dark grey-green #2D3730 on the right | date pill (t = 40.5 s) |
| Progress ring | #6BA086 in the reference; we use #4F8A6A | ring (t = 50 s) |
| Text on light / on dark | #111111 / #EEEFEF | keyword pixels |
| Secondary text | #54575B on light, #A3A6AA on dark | our choice, checked for contrast |

Reasons, one line each:
- Green: the user asked for the reference's accent. It replaces DRACK cyan everywhere, including the DRACK mark.
- One accent per shot: green lights exactly one thing per shot (a pill, a glowing core, a ring, a lit cube), so the eye goes there first.
- Ring #4F8A6A instead of #6BA086: same hue, darker, so it reaches 3:1 non-text contrast on #F4F4F1 (3.68:1). #6BA086 only gives 2.72:1.
- Text is never green on light, because #4CD359 on #F4F4F1 fails AA. Green text appears only on dark (9.68:1 on #111111).
- White pill text sits on the #2F7237 body (5.86:1). The bright #4ED958 band stays above the cap height.

## Type

- Montserrat (OFL), weights 500/600/700. It is the closest open geometric sans to the reference's lettering (round o and wide, even geometric
  proportions), and it covers Indonesian and English.
- Playfair Display Italic (OFL), for one serif accent word per film (episode 2: "again." / "lagi.").

| Element | Reference (720) | Ours (1080) |
|---|---|---|
| Top keyword | Medium, ascender height 25 px, baseline y 177 | Montserrat 500, 52 px, baseline y 266, centred |
| Short phrase | SemiBold, cap height 26 to 40 px | Montserrat 600, 64 to 84 px, centred |
| Pill label | SemiBold caps, letter-spaced, pill 79 px tall | Montserrat 700, 30 to 40 px, tracking 2 px, pill 76 to 96 px tall |
| Flip counter | dark tiles, white SemiBold digits, small dots between tiles | the same build in SVG, Montserrat 600 digits |
| Small caption | Medium, about 14 px | Montserrat 500, 28 to 30 px, sentence case |

The keyword shows the spoken word as written: lowercase, with names and acronyms keeping their capitals ("Bitcoin", "NSA"), as the
reference does ("Nvidia", "New York"). Phrases reveal word by word as they are spoken: the incoming word starts at 35% opacity and rises 10 px.

## Layout and spacing

- 1080×1920, all text inside the Instagram safe area x 60 to 960, y 220 to 1540. The keyword sits at the top of that area.
- One object per shot, centred a little above the middle (y 700 to 1000). Phrases go either near the top (y about 430, as for a number) or
  under the object (y 1250 to 1450). Never both in the same shot.
- Everything else is empty studio. Whitespace separates the keyword, the object and the phrase into three bands.

## Motion

- One visual idea every 2 to 4 s. The reference's median cut is 3.6 s; episode 2 ran 3.2 to 3.4 s (shots 1.2 to 6.0 s). Keep shots under about 6 s; split a long line into two shots.
- Hard cuts on the spoken word, alternating light and dark studios, as in the reference (one-frame luma jumps of 160 to 190 levels).
  A cut is a single change, not a flash. Cuts are never closer than 1.26 s (the reference's minimum), so there are no flashes.
- The camera pushes in slowly (about 6% over a shot) or orbits; objects assemble or move in on their word (pins slide in, slabs rise,
  shackles close, dominoes fall, cubes light up).
- No fades between shots. The film fades only at the very end, over 0.6 s.

## Sound

- Calm narrator: ElevenLabs Liam (eleven_multilingual_v2), lines joined with 0.30 to 0.32 s gaps (meta.json timing), as the reference narration runs. No speed change.
- Minimal bed: a quiet synthesised pad under the voice. Soft whooshes on cuts, a soft tick when a pill or flip tile lands. Nothing else.
- Master -14 LUFS integrated, true peak at or below -1 dBTP.

## What deliberately differs from the reference

- No real person, no news footage, no photo: the cold open is a typographic fact card.
- The objects are ours, built from primitives (coin, padlock, key, chip, document slab, domino, cube grid). No buildings, gears, clocks,
  pipes or logos from the reference.
- A small green DRACK mark stays bottom-left, which the reference does not have.
- Subtitles are a separate SRT. The only text burned into the picture besides the shot text is the keyword.

## Where each rule lives in code

All colours, fonts, the safe area, keyword and mark positions are in `src/kit/tokens.ts`; lighting and materials in
`src/three/materials.ts`; camera moves in `src/three/Stage.tsx` (`push`, `orbit`). Change them there, not in shots.
