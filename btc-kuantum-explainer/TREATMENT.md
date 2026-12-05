# TREATMENT — DRACK News explainer #2 · "Bitcoin, kuantum, dan rasa takut"

Instagram Reels 1080×1920, 30 fps, Bahasa Indonesia, about 90 s. Remotion. The voice is ElevenLabs "Liam" (premade, eleven_multilingual_v2), the same as episode 1.

## Story spine (the reference's grammar, with our own content)
1. **Cold hook**, as a typographic fact card instead of a news clip: "Terendah sejak Agustus 2024."
2. **The big number**: a flip counter from ≈ $50.700 to ≈ $41.400 on a chrome ₿ coin.
3. **"Let us explain"**: "Pemicunya bukan peretasan. Tapi satu kata: kuantum."
4. **The trigger**: 2 Dec, NSA · CISA · Gedung Putih, three document slabs with a date pill.
5. **One metaphor**: the wallet is a padlock, the private key is its key. A big enough quantum chip could, in theory, guess the key from the padlock.
6. **Reality check**: the machine doesn't exist; Anthropic says no practical impact; NSA says no immediate threat. "Yang bergerak adalah rasa takut": dominoes, plus liquidations and ETF outflows (DILAPORKAN).
7. **"Kita pernah melihat ini"**: Bitcoin changed its signature rules before. Taproot, June 2021: 90% signalling (a progress ring); 14 Nov 2021: active (date pills on a timeline). And the recipe exists: NIST post-quantum standards, Aug 2024.
8. **The turn**: a flip counter "2021" and an italic serif "lagi." The real question is who needs to migrate, and when (an isometric grid of blocks, some turning cyan).
9. **What to watch**: FOMC 8–9 Des, arus ETF, isu kuantum.
10. **Close**: "Ancamannya belum nyata. Kepanikannya nyata." + disclaimer, then the DRACK mark and **Follow DRACK News**.

## Look rules
- Minimal monochrome studio: soft light-grey radial gradients alternating with near-black ones. One object per scene, lots of empty space, slow push/orbit.
- 3D (@remotion/three + react-three-fiber): chrome/white objects lit by a locally generated studio environment (three.js RoomEnvironment through PMREM; no HDR download), with soft contact shadows. Objects are built from primitives in code: the ₿ coin (a generic token, no logo copy), padlock + key, a quantum chip, dominoes, document slabs, a block grid.
- 2D (SVG/HTML): the karaoke keyword, phrases, pills, progress ring, flip counters, DRACK mark.
- **One accent:** DRACK cyan #3EC7F0, used sparingly for highlights, rings, pills and glowing parts. Nothing else is coloured.
- **Type:** Noto Sans (sans) and Barlow Condensed (numbers); one italic serif word is drawn in SVG ("lagi."). Text is centred inside the IG safe area (x 60–960, y 220–1540).
- **Top keyword:** one lowercase Indonesian word at the top centre (y ≈ 300), switched by the voice's Whisper word timestamps (karaoke, a single word).
- **Subtitles:** a separate .srt only.

## Sound
A calm ambient bed (a synthesised pad, D major/B minor, slow), soft UI ticks on pills and counters, gentle whooshes on scene changes, domino clacks and a soft shimmer as the ring fills. Everything is synthesised in code. The voice sits on top (the bed ducks under speech). Master −14 LUFS, ≤ −1 dBTP.
