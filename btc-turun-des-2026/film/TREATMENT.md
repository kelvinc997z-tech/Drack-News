# TREATMENT: "Bitcoin Anjlok 3 Hari" (Broadcast News Package, Reels 9:16)

**Style:** Broadcast News Package (`styles/news-package/STYLE.md`), laid out again for vertical 1080×1920.
**Topic and script:** `naskah/naskah-btc-turun-des-2026.md` (revised version). The facts, numbers and narration stay the same; changes are listed in the conflicts section.
**Language:** Bahasa Indonesia, one language. Every bilingual label in STYLE.md becomes a single Indonesian line, in the upper line's place and size (DIRECTOR.md §1).
**Voice:** edge-tts `id-ID-ArdiNeural` (male anchor), with `id-ID-GadisNeural` as the alternative. Planned only; no audio generated yet.
**Length:** planned about 92 s; first produced at 113 s (edge-tts), now 144 s with the ElevenLabs voice at natural speed (see §13–14).
**Channel (fictional):** **DRACK News** (renamed from SIARAN SANDI at the user's request). Plate and bug text: `DRACK`; full wordmark `DRACK News` in Barlow Condensed 800. It is not modelled on any real broadcaster.

---

## 1. Three candidate structures

**A. Round-up of three stories (rundown → items → rundown ticked).**
Rundown: 01 PEMICU (Wed 2 Dec) · 02 PASAR (Thu–Sat 3–5 Dec) · 03 GAMBARAN BESAR (2026). Each story opens with its category on the strap tab. The close returns to the rundown with each row ticked, then a "PANTAU PEKAN DEPAN" card and the end card. This follows the naskah's three acts exactly: setup = PEMICU, conflict = PASAR, resolution = GAMBARAN BESAR + pantau.

**B. One lead package plus an "also today" grid.**
One long item about the fall from Thursday to Saturday (price board, threshold line, flash crash, liquidations). The quantum trigger and the extra pressures become a 2×2 "also today" grid at the end. This makes the market story stronger, but it buries the trigger, and the naskah's point ("the threat isn't real yet, the panic is") needs the trigger at the start.

**C. A countdown of days (Rabu → Kamis → Jumat → Sabtu).**
A rundown of four dated rows, one per day, ticked off in order. This is strong on chronology ("date every story"), but the extra pressures and the big picture don't belong to any one day. Saturday would get crowded and the "what to watch" ending would be left hanging.

**Choice: A**, with the opening **"cold open on the biggest graphic, then the sting"** (STYLE.md §12). The naskah's hook has to land in the first 3 s (DIRECTOR.md §3), and in a bulletin the sting and rundown use up 6 s before any fact appears. So the film opens on the biggest graphic: a split-flap board flipping from about $50,700 (Thursday) to about $41,400 (the low end of Saturday's range), with the badge "TERENDAH SEJAK AGUSTUS 2024" set inside the graphic (no strap yet: the strap enters with the first story). Then the sting slams in and becomes the bug, and the rundown follows.
**Ending:** rundown ticked → "PANTAU PEKAN DEPAN" teaser card (FOMC 8–9 Dec, ETF flows, the quantum issue) → end card with the closing line and the disclaimer. The ending echoes the opening: the same split-flap tiles appear small on the end card, now still.

## 2. Logline and arc

**Logline:** One warning about quantum computers, with no attack yet, set off three days of panic that pushed Bitcoin below $50,000. This bulletin sorts the fear from the facts.

- **Setup (PEMICU):** the US asks for faster migration to quantum-resistant cryptography. Anthropic says its findings have no practical impact on systems in use. The NSA says there is no immediate threat. Verdict stamp: **BELUM ADA SERANGAN NYATA**.
- **Turn (PASAR):** Thursday ETF outflows, Friday's break below $50K (one beat of silence, then the heaviest hit of the film), the flash crash, the liquidation cascade, Saturday's range.
- **Ending (GAMBARAN BESAR):** the extra pressures, about 67% below the record, the rundown ticked, what to watch, then the closing line: "Ancamannya belum nyata, tapi kepanikannya nyata sekali."

**The style's native move at the emotional peak:** *Breaking the threshold* (§9.7). The line advances one step at a time toward a dashed sand-gold line at $50,000, the music stops for one beat, and the line crosses in the cyan accent with a shake and a ring.
**The Visual Storyteller's domino motif** is kept only where it fits the package system: the liquidation shot is a row of ink cards with accent top edges (package parts), tipping one after another. The domino bookends in scenes 2 and 11 of the naskah are dropped, because the style allows no extra graphic system and the rundown-ticked close already does the echo.

## 3. Benchmark

- **Learn (grammar only):** evening-news headline menus (rundown rows on the beat); financial-channel market graphics (price boards, a line against a threshold, a source on every number); broadcasters' vertical news Reels (strict safe areas, the headline sitting above the UI's lower dead zone).
- **Don't take:** any broadcaster's name, logo, colours, fonts, idents or music; real anchors; any official agency or company logo.

## 4. Vertical re-layout (1080×1920, Instagram Reels)

IG UI safe areas: no key text in the top 220 px (header/tabs), the bottom 380 px (caption, audio, profile), or the right 120 px (the like/comment/share column, mainly from y ≈ 1000 down).
**Safe work area:** x 60–960, y 220–1540. The left margin of 60 px mirrors the 16:9 version's 96 px, scaled.

| Zone | 16:9 spec | 9:16 (this film) |
|---|---|---|
| Corner tag | top left x 96 y 56, 330×64 | top left x 60 y 236, 300×56: `SKEMATIS` on schematic charts. No generated plates, so no `ILUSTRASI` |
| Channel bug | top right, plate 0.327× | top right, right edge x 960, plate centre (856, 264), 0.34× the sting plate (≈ 177×61) |
| Content | x 96–1824, y 56–840 | x 60–960, y 320–1260. Graphics stack vertically (number above chart, cards in a column). They sit low, right above the strap, so no dead band is left (§2) |
| Strap tab | x 96 y 856, 48 high | x 60 y 1296, 48 high, category in Noto/Barlow 700 26 px, ink on accent |
| Strap | x 96 y 904, 1250×104 + 120 ink end block | x 60 y 1344, 800×112 + 100 px ink end block (x 860–960), headline one line Noto Sans 900 46 px (≤ 26 characters). The English line is gone (one language); the headline takes the upper line's place |
| Source line | right-aligned x 1836, y 950/978, mono 13 px | right-aligned at x 960, y 1490, IBM Plex Mono 500 20 px (scaled for a phone), 75% opacity, ≤ 36 characters |
| Rundown | date block left, 3 rows 1024×140 right | date block on top (y 330–600: big numerals "2–5", DES, 2026), 3 rows 900×150 below (y 660–1180) |
| Under the strap | nothing | y 1540–1920 holds only the content's background (IG caption zone) |

## 4b. Palette (user decision: cyan accent)

STYLE.md §4 structure kept: one accent + one gold-like secondary + paper + ink, and a reserved alarm colour. Ink text sits on the accent.

| Role | Value | Use |
|---|---|---|
| ink / ink2 / ink3 | `#121417` / `#1B1E23` / `#22262C` | backgrounds, cards, map land (unchanged) |
| **accent (cyan)** | `#3EC7F0` (light `#8ADDF7`, dark `#1C9CC9`) | plate gradient (light→dark), glints, band wipe, strap tab, bars, stamps, the line that breaks, ticks, badges |
| **secondary (sand gold)** | `#D9BC82` | thresholds (dashed $50.000), datelines, eyebrows, source lines, corner tag, outlined badges, map borders. A warm, desaturated gold, so it stays clearly secondary next to the cyan |
| paper | `#F4F1E8` | strap, documents, chart line (unchanged) |
| secondary on paper (bronze) | `#685630` | small lines on paper (document sublabels, check marks), in place of the old olive |
| breaking | (reserved, unused) | a 3-day round-up has no BREAKING/LIVE. No red and no green for falls anywhere; falls use the accent + ▼ + words |

WCAG contrast: ink on accent 9.34:1, ink on light 12.10:1, ink on dark 5.84:1 (all ≥ 4.5 AA). Sand gold on ink 10.07:1 (on ink2 9.12:1). Bronze on paper 6.28:1. The old olive on paper was 5.91:1.

## 5. Shot list

All shots are flat full-frame graphics on ink (no camera in 3D). The camera moves are 2D pushes and pans, as in the style. Every cut and wipe sits on the 120 BPM grid, with beat 0 at 7.0 s (end of the sting).

| # | Time | Dur | Part | Framing / move | Graphic | Why |
|---|---|---|---|---|---|---|
| 01 | 0.0–5.5 | 5.5 | cold open | full, slow push 1.00→1.04 | split-flap board: KAMIS ≈$50.700 → SABTU ≈$41.400 (range $41.400–$44.000 noted), ▼ badge "TERENDAH SEJAK AGUSTUS 2024" | the biggest graphic first: the hook in the first frame |
| 02 | 5.5–7.0 | 1.5 | sting | full, plate slams in, flies to the top right | brand plate DRACK → becomes the bug | opening and programme are one object |
| 03 | 7.0–11.0 | 4.0 | rundown | full, rows flip in on beats | date block "2–5 DES" + 3 rows | the bulletin promises its stories |
| 04 | 11.0–19.0 | 8.0 | item 1 | map long take: push to Washington, then pan down | US map, Washington DC point, 3 documents (NSA · CISA · ONCD) fly out to "SISTEM KEAMANAN NASIONAL" | City sends the letters (§9.9): one place, three senders, one message |
| 05 | 19.0–25.5 | 6.5 | item 1 | medium, card pushed up from a mask | statement card (no quote marks, a summary): "Satu sumber mengaitkan dengan riset Anthropic" → "Anthropic: tidak berdampak praktis pada sistem saat ini" | a statement, not a quotation: we don't have the official wording |
| 06 | 25.5–32.5 | 7.0 | item 1 | medium → stamp | NSA statement card + check box "ancaman langsung meluas: TIDAK" → stamp **BELUM ADA SERANGAN NYATA** | verdict for story 1 |
| 07 | 32.5–36.5 | 4.0 | item 2 | full | split-flap KAMIS 3 DES: ≈$50.700, eyebrow "TERENDAH SEJAK AGT 2024" | what: the number |
| 08 | 36.5–41.5 | 5.0 | item 2 | full | bars grow downward from zero: ETF net flows, one bar −$715,6 JT with badge "TERBESAR SEJAK AKHIR MEI" | how big. Schematic: the other bars carry no values |
| 09 | 41.5–47.0 | 5.5 | item 2 | full, line advances, shake on the crossing | threshold chart: schematic line, dashed gold $50.000, crossing in accent; readout "DI BAWAH $50.000 · PERTAMA SEJAK AGT 2024", chip "+ AKSI JUAL SAHAM AI" | the native move at the peak |
| 10 | 47.0–53.5 | 6.5 | item 2 | full, hard cut + timpani | split-flap $48.100 → $42.000, timer 00:00 → 35:00, label "DILAPORKAN" | flash crash, attributed |
| 11 | 53.5–60.5 | 7.0 | item 2 | full, cards tip left to right | 5 ink cards "POSISI LONG · LEVERAGE" tip in a chain; counter panel "LIKUIDASI 24 JAM ≈ $3,8–3,9 M" set with a mask push | the domino motif, inside the package system |
| 12 | 60.5–64.0 | 3.5 | item 2 | full | split-flap SABTU 5 DES: ≈$41.400 – $44.000 (range on two rows) | where it stands now |
| 13 | 64.0–73.0 | 9.0 | item 3 | full, cards fill one by one (≥2.5 s each in full view) | 2×2 grid of ink cards: STRATEGY ≈$3 M buyback (DILAPORKAN) · YIELD AS ▲ · DOLAR ▲ · STANDARD CHARTERED: target akhir 2026 $60.000 | the comparison, held until all four can be read |
| 14 | 73.0–80.0 | 7.0 | item 3 | full | two loss bars on one scale: "SEJAK AWAL 2026: > −50%" and "DARI REKOR OKT 2025 (> $126.000): ≈ −67%" | reveal of scale, with the reference named |
| 15 | 80.0–82.0 | 2.0 | recap | full; strap slides out | rundown returns, 3 ticks land on the beats | the bulletin closes its promise |
| 16 | 82.0–87.5 | 5.5 | teaser | full | "PANTAU PEKAN DEPAN" card: FOMC 8–9 DES · ARUS ETF · ISU KUANTUM | the resolution: what to watch, not what to do |
| 17 | 87.5–92.0 | 4.5 | end card | full, slanted wipe in | plate DRACK + closing line + "Angka perkiraan · Bukan saran keuangan" | closing line and disclaimer |

## 6. Beat sheet (VO line → shot)

The VO starts 0.1 s after each cut; one sentence per graphic.

| t | Shot | VO (from the naskah) | Strap (tab · headline) |
|---|---|---|---|
| 0.1 | 01 | "Bitcoin jatuh ke level terendah sejak Agustus 2024. Dan pemicunya… kekhawatiran soal komputer kuantum." | none (the badge sits inside the graphic; the strap enters at 04) |
| 5.5 | 02 | (sting, no VO) | (none: the strap belongs to the stories) |
| 7.0 | 03 | (rundown, music only, glockenspiel per row) | none |
| 11.1 | 04 | "Rabu, 2 Desember. NSA, CISA, dan Gedung Putih meminta sistem keamanan nasional AS segera beralih ke kriptografi tahan kuantum." | KEAMANAN SIBER · AS MINTA KRIPTO TAHAN KUANTUM |
| 19.1 | 05 | "Satu sumber mengaitkannya dengan riset Anthropic. Tapi Anthropic menyebut temuannya tidak berdampak praktis pada sistem saat ini." | KEAMANAN SIBER · ANTHROPIC: TAK BERDAMPAK PRAKTIS |
| 25.6 | 06 | "NSA pun bilang: tak ada ancaman langsung. Belum ada serangan nyata ke kriptografi Bitcoin. Yang bergerak adalah rasa takut." | KEAMANAN SIBER · NSA: TAK ADA ANCAMAN LANGSUNG |
| 32.6 | 07 | "Kamis, Bitcoin turun ke sekitar 50.700 dolar." | PASAR · BTC KE ≈ $50.700 |
| 36.6 | 08 | "ETF Bitcoin spot AS kehilangan sekitar 715 juta dolar dalam sehari, terbesar sejak akhir Mei." | PASAR · ETF SPOT AS: −$715,6 JUTA |
| 41.6 | 09 | "Jumat, Bitcoin jebol di bawah 50 ribu dolar, ditekan juga aksi jual saham AI." | PASAR · JEBOL DI BAWAH $50.000 |
| 47.1 | 10 | "Lalu dilaporkan flash crash: dari 48.100 ke 42.000 dolar dalam 35 menit." | PASAR · FLASH CRASH 35 MENIT |
| 53.6 | 11 | "Kenapa secepat itu? Efek domino: posisi leverage dilikuidasi berantai, sekitar 3,8 miliar dolar dalam 24 jam." | PASAR · LIKUIDASI BERANTAI |
| 60.6 | 12 | "Sabtu ini, Bitcoin di kisaran 41 sampai 44 ribu dolar." | PASAR · SABTU: ≈ $41.400–44.000 |
| 64.1 | 13 | "Tekanan lain menumpuk. Strategy dilaporkan … ke 60 ribu dolar." | GAMBARAN BESAR · TEKANAN LAIN MENUMPUK |
| 73.1 | 14 | "Gambaran besarnya: sejak awal 2026 … di atas 126 ribu dolar." | GAMBARAN BESAR · ≈ 67% DI BAWAH REKOR |
| 80.0 | 15 | (music, ticks) | strap slides out |
| 82.1 | 16 | "Yang perlu dipantau: rapat FOMC The Fed 8–9 Desember, arus ETF, dan kabar lanjutan isu kuantum." | none (recap) |
| 87.6 | 17 | "Ancamannya belum nyata, tapi kepanikannya nyata sekali. Angka bersifat perkiraan, dan ini bukan saran keuangan." | none |

**Package action every 0.5–1 s:** tile flips, document arcs, check ticks, the line's steps, card tips, the strap flip, the stamp, the counter mask push.
**Dates on every story:** rundown rows, the eyebrow lines (`NSA/CISA/ONCD · 2 DES 2026`, `KAMIS 3 DES`, …) and the boards.

## 7. Cue map

- **Tempo:** 120 BPM, 4/4, minor key (D minor). Beat 0 = 7.0 s, one bar = 2.0 s.
- **0–5.5 cold open:** low string drone plus a 16th saw pulse, low-passed; a timpani hit at 0.0; flap clicks at the tile flips.
- **5.5 sting:** slashes, then a tutti hit within 0.4 s (at 5.66 when the plate lands).
- **7.0–11.0 rundown (bars 1–2):** full news theme (spiccato violins root–fifth–octave, pizzicato bass, horns, kick 1/3, snare 2/4). Glockenspiel on beats 2, 4, 6 as the rows land.
- **11.0–32.5 item 1 (policy mood, bars 3–13):** pizzicato and horns only, sonar ping on Washington (12.0), paper on each document (13.0 / 13.5 / 14.0), typewriter ticks on the cards, stamp thump at 30.0, then a held drone until the wipe.
- **32.5–64.0 item 2 (markets mood):** violins down an octave in tremolo, heartbeat kick, trading-room ticks. Hard cuts get timpani. **Silence for one beat at 42.5–43.0**, the crossing at 43.0 with the heaviest hit of the film. Flap clicks in 07, 10 and 12, a clock tick in 10, and a soft wood clack per card in 11 (low-passed, 0.25 s apart).
- **64.0–80.0 item 3:** back to the main theme, thinner (no snare); card clicks; low drone under 14.
- **80.0–82.0 recap:** click plus glockenspiel per tick (80.5 / 81.0 / 81.5).
- **82.0–92.0:** a major-key lift (F major) for the teaser; tutti on the end card at 87.5; the last chord rings out to 92.0.

## 8. Sound design table

| Section | Bed | Main foley | Music |
|---|---|---|---|
| Cold open | soft air | flap clicks, timpani | drone + pulse |
| Sting | none | slash whooshes, impact | tutti |
| Rundown | none | glockenspiel, row whoosh | full theme |
| Item 1 | soft air under the map | sonar ping, paper, typewriter, stamp | pizz + horns |
| Item 2 | trading-room ticks | flap clicks, timpani, card clacks, clock tick | tremolo + heartbeat, a beat of silence before the break |
| Item 3 | very low | card clicks | thinned theme |
| Recap/teaser/end | none | ticks + glockenspiel, slanted-wipe whoosh | major lift → tutti |

The voice sits about 10 dB above the music, which is ducked about 7 dB under speech. Master −14 LUFS, TP ≤ −1 dBTP.

## 9. Subtitles and titles

- **No burned-in subtitles** (STYLE.md §1.5). Subtitles ship as `btc-turun-des-2026.srt`, which can be uploaded as an Instagram caption file (or IG's auto-captions can be turned on). The frame stays clean: graphic + strap + bug + source line.
- **Type:** Noto Sans 900/700 for Indonesian headlines and labels (Latin script; Noto Sans covers it, so SC isn't needed), Barlow Condensed 800 for numbers and the plate, IBM Plex Mono 500 for datelines and sources, in caps with tracking.
- **Indonesian number format on screen:** dot for thousands ($50.700), comma for decimals ($3,8 M, $715,6 JUTA). "≈" on every price.
- **TTS text spells numbers out** ("lima puluh ribu tujuh ratus dolar"; "empat puluh delapan ribu seratus"; "FOMC" → "ef-o-em-si"; "ETF" → "e-te-ef"; "CISA" → "sisa"; "NSA" → "en-es-a"; "Anthropic" → "Entropik"; "flash crash" → "flesy kresy"). The `.srt` keeps the real spelling.

## 10. Conflicts between the naskah and the style (resolved in the style's favour)

| Naskah (caption-news plan) | News-package rule | Decision |
|---|---|---|
| Huge slammed captions, yellow keyword blocks | type small and orderly; the graphics lead | the strap headline carries the words; no caption cards |
| Burned-in subtitles | clean panel, `.srt` only | `.srt` for IG; nothing burned in |
| Rolling numbers on prices | rolling counters on a schematic close are a pitfall | split-flap boards (old → new) and mask pushes; nothing rolls through values that never existed |
| Red for falls | breaking colour only for BREAKING/LIVE | no red. Falls use the accent, ▼ and the words "turun"/"jebol" (also colour-blind safe) |
| Domino motif in scenes 2, 7, 11 | one package system | kept only in shot 11, as package cards |
| Bilingual-ready STYLE labels | one-language film | Indonesian line alone |
| Price chart "as data" | real series only, otherwise `SCHEMATIC` | all lines and bars are schematic, tagged `SKEMATIS`, labelled only at known points |
| Source tags like "Data arus ETF spot AS" | every number from an official source in `FACTS.md`; report-only claims attributed | `FACTS.md` lists every claim. The source is the user's brief for now, **to be verified with URLs before production**. Flash crash, Strategy buyback and the Anthropic link carry "DILAPORKAN" / "dilaporkan" |
| NSA / Anthropic as statements | quote cards need the official wording; never paraphrase inside quote marks | statement cards without quotation marks, labelled "RINGKASAN PERNYATAAN" |
| "Dan pemicunya… komputer kuantum" | words never stronger than the source | small fix in the VO: "…kekhawatiran soal komputer kuantum" (the warning drove fear; it isn't a proven cause) |
| Logos (NSA, CISA, Gedung Putih, Anthropic, Strategy, StanChart) | no logos; names in type | names in type only |
| Fictional channel | original name | DRACK News / plate DRACK |
| "Gedung Putih" short form | precise naming | the VO keeps the short form; the document card says "KANTOR DIREKTUR SIBER NASIONAL (GEDUNG PUTIH)" |
| Thumbnail alt text, glossary | (no conflict) | kept for the IG post description |
| Disclaimer | (no conflict) | spoken in 17 and set on the end card; also in the IG caption |

## 11. Changes made while drawing the storyboard

- The cold open has no strap. In this style the strap belongs to the stories, so the hook badge sits inside the graphic.
- The cold-open board ends on ≈$41.400, the low end of Saturday's reported range. ≈$42.000 was the flash-crash low and would mix two facts.
- The rundown has no voice-over. The naskah has no line for it, and adding one would change the narration.
- Shots after a wipe start their entry animation 0.15 s early, under the band (STYLE.md §3).

## 12. Production notes for later (not done now)

- Voice: `core/tts/tts_zh.py` drives edge-tts. Check that it accepts an `id-ID` voice, or write a small wrapper in the project folder; check with `asr_check.py` in Indonesian (whisper `--lang id`), not `zh`.
- Install the voice tier when we produce: `sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice` (edge-tts needs a network connection).
- ffmpeg is 6.x here; `mux.sh` wants 7+ (loudnorm under-reports length). It has to be upgraded before the final mux.

## 13. Production (what changed from the storyboard)

- **Voice:** edge-tts `id-ID-ArdiNeural` at **+10%**, through `tools/tts_id.py`. This wrapper only adds the session's proxy CA to edge-tts's own SSL context; verification stays on, and `core/tts/tts_zh.py` is unchanged. The spoken text (`say`) spells numbers and abbreviations out; subtitles keep the digits.
- **Speech check:** `tools/asr_id.py` (faster-whisper `small`, language id), because `core/tts/asr_check.py` only compares en/zh/ja/ko. It normalises Indonesian numbers, and a line passes at word similarity ≥ 0.85 with every number heard. All 14 lines pass. v05 carries an `asr` field because Whisper writes "Anthropic" as "antropik". Shot 04's spoken text got a comma after "Gedung Putih" for clarity.
- **Length:** the measured voice is 96.9 s at +10% (106 s at +0%). Without cutting narration, the film is **113 s**: about 97 s of voice plus sting, rundown and recap. That is over the ≤ 90 s target. The end card was already trimmed to the voice (7.5 s including the fade). A shorter cut would need narration trimmed.
- **Retiming:** every shot keeps its storyboard animation and is warped onto the voice with anchors from the word timestamps (`NEW` table in `main.js`). Each graphic beat lands on the word that names it: the documents on NSA/CISA/Gedung Putih, the $50.000 crossing on "jebol", the second flap board on "ke 42.000", the 2×2 cards on Strategy/Yield/dolar/Standard Chartered, the −67% bar on "sekitar 67". The cuts stay on the 120 BPM half-beat grid.
- **Music:** an original score in D minor at 120 BPM (`mix.py`), sampled from VSCO 2 CE and VCSL (both CC0), plus a synthesised saw pulse. The foley is synthesised (`core/audio/sfx.py`). There is one beat of silence before the $50.000 break.
- **ffmpeg:** a 7.0.2 static build (johnvansickle.com, GPLv3) sits in `tools/ffmpeg7/bin/`, put first on PATH only for this film's commands. The system ffmpeg 6.x is untouched.
- **Channel:** renamed to DRACK News.

## 14. Second production pass: ElevenLabs voice and a richer sound layer

- **Voice:** ElevenLabs premade voice **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, young male) with `eleven_multilingual_v2`. Settings: stability 0.50, similarity_boost 0.75, style 0.10, speaker boost on, seed 20261205, **no speed change**. Each line is sent with `previous_text`/`next_text` (the neighbouring lines' spoken text) so the intonation carries across the cuts. The user's first choice, the library voice "Senandika", is refused on the current plan (402), so only premade voices were used.
- **Audition:** three premade male voices read the hook line (v01): Charlie, Liam and Eric. All passed the speech check. Whisper's language ID on the dry take: Liam id 0.992, Eric 0.987, Charlie 0.894 (with ms/en leakage, an accent tell). Liam is the young, confident, clear voice the user asked for, with a lively pitch range (≈ 9.5 semitones) and natural pauses at the ellipsis. Eric sounded older; Charlie's Indonesian was less clean.
- **Wrapper:** `tools/tts_elevenlabs.py` sends only the placeholder header `xi-api-key: proxy-injected`; the session proxy injects the real key, and no key is stored. The mp3 takes are cached in `vo/.eleven/` (keyed by voice, model, settings and spoken text; `index.json` maps lines to takes). `build.sh` rebuilds the wavs from the cache with `--offline`, so it needs neither network nor ElevenLabs. `VOICE_FETCH=1 sh build.sh` re-records only the lines whose text changed.
- **Speech check:** all 14 lines pass `tools/asr_id.py`. Fixes:
  - v13 "Yield obligasi A-S" was read with English letter names ("IS"). The spoken text is now `a-es` (Indonesian letter names); this one retake was the only regenerated line.
  - v05's "riset" was heard as "reset" only when Whisper was primed with names. Without the prompt it reads "riset". The domain prompt now includes "riset", and the checker accepts Whisper's spellings of the English pronunciation of Anthropic (anthropik/antropik/entropik). The voice says "Anthropic" the English way, which is correct for the name.
  - The checker's normaliser now reads "$50.700", "42.000 $" and English-format "44,000".
- **Pronunciation of the names:** Anthropic (English), CISA ("sisa"), ETF ("e-te-ef"), FOMC ("ef-o-em-si") and Standard Chartered all came through. "Strategy" is transcribed as "strategi" (Indonesian-leaning vowel), which is still understood as the company name.
- **API use:** 3 audition samples + 14 lines + 1 retake = 18 text-to-speech requests. No sound-generation requests.
- **Length:** the voice is 128.6 s at natural speed. Shots are ceil-to-0.5 s of (voice + 0.35 s), so the film is **144 s**, and every VO ends 0.26–0.74 s before its cut. The cuts stay on the beat grid.
- **Retiming:** the old anchors were rebuilt by decoding the cached edge-tts takes (no network), transcribing them, and moving each anchor to the same word boundary in the new take. Shot 13 got extra anchors so the first card's number and lines arrive on "3 miliar", "membeli kembali" and "bukan Bitcoin".
- **Sound (STYLE.md §8 foley, extended), all synthesised in `mix.py` from filtered noise, sines and clicks:**
  - air-sweep whooshes on every band wipe and the slant wipe
  - a swoosh into the sting slam and a swish as the plate flies to the bug
  - a teletype/keyboard chatter bed on the 16th grid (with carriage returns) under the rundown, and briefly under the ticked rundown
  - split-flap clatter runs (12 flicks slowing to a settle)
  - irregular paper flutter on the documents
  - pen-tick plus glockenspiel on every checkbox and rundown tick
  - a rubber-stamp thud (pitch-dropping body, slap, paper crack)
  - descending tones on falling charts
  - a tick-tock clock on the beat under the 35-minute board until the cut
  - wooden domino clacks, with the cascade running on after the five counted cards
  - a 2 s soft riser cut dead into the beat of silence, then a low sub impact (55 to 28 Hz) on the $50.000 break, kept below ~200 Hz so it doesn't mask "jebol"
  - market ticks under the market story
- **Ducking:** music −7 dB with the 1.2–5 kHz band thinned under speech; continuous textures (teletype, clock, ticks) about −5 dB; one-shots about −2 dB.

