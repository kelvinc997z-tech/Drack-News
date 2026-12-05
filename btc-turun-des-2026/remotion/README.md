# DRACK News · "Bitcoin anjlok 3 hari" — Remotion version

Instagram Reels 1080×1920, 30 fps, 144 s, Bahasa Indonesia. Broadcast News Package look (cyan accent), rebuilt in
[Remotion](https://www.remotion.dev/). Real BTC/USDT price data drives the market shots. The canvas version in `../film/`
is the reference and is unchanged.

Final files: `out/btc-turun-des-2026_remotion.mp4` (H.264 + AAC, faststart) and `out/btc-turun-des-2026_remotion.srt`
(subtitles are a separate file; nothing is burned in).

## Commands

```sh
npm install                      # pinned: remotion / @remotion/cli 4.0.548, react 19.2.0
npx remotion studio              # preview and scrub in the browser
npx remotion render DrackBTC out/btc-turun-des-2026_remotion.mp4
npx remotion still DrackBTC out/still.jpg --frame=1767     # one frame (frame = seconds × 30)
python3 tools/check_numbers.py   # recompute every real-data number shown on screen from the raw JSON
```

- **Browser.** `remotion.config.ts` points Remotion at a local Chrome headless shell, because Remotion's own Chrome download is blocked in some networks. To use another binary, set `REMOTION_BROWSER=/path/to/chrome` or pass `--browser-executable`. If that path doesn't exist, Remotion downloads its own.
- **Fonts.** Fonts are local (`public/fonts/`: Noto Sans, Barlow Condensed, IBM Plex Mono, all SIL OFL); nothing is fetched from Google Fonts at render time.
- **Audio.** `public/audio/drack_mix.flac` is the mastered mix (−14 LUFS, true peak ≤ −1 dBTP), made by `tools/master_audio.sh` from `../film/mix.py`'s output. It contains the orchestral score (VSCO 2 CE / VCSL, CC0), synthesised foley, and the ElevenLabs "Liam" narration (cached takes in `../film/vo/`). The picture keeps the canvas version's timings, so the same mix fits frame for frame.

## Structure

| Path | What |
|---|---|
| `src/Root.tsx` | composition `DrackBTC` (1080×1920, 30 fps, 4320 frames); loads the local fonts before the first frame |
| `src/Film.tsx` | per frame: package canvas **under** → React/SVG real-data shot(s) → package canvas **over**, plus `<Audio>` |
| `src/package/drack.js` | the package graphics ported from `../film/main.js`: shot table, retiming to the voice, backgrounds, sting/bug, strap, rundown, wipes. Its event list is identical to `../film/events.json`, which the mix was built from |
| `src/real/btc.ts` | loads `../data/btcusdt_binance_15m_24h.json`; high, low, change, crossing and number formatting (`$49.794`, `−15,7%`) |
| `src/real/Break09.tsx` | 09: real closes draw in, real crossing of $50.000 on the break hit, live readout |
| `src/real/Crash10.tsx` | 10: flash-crash zoom into 15-minute candles, real lows on the beats; reported figures on flap boards |
| `src/real/Sat12.tsx` | 12: full 24-hour candles, high, low and change; reported Saturday range as a labelled band |
| `src/real/beats.ts` | reads the sound beats (break, flap, clock, chip) from the event list, so the charts land on the existing sounds |

## Real data

- **Source.** Binance spot BTC/USDT, 96 × 15-minute bars, 4 Dec 2026 15:15 → 5 Dec 2026 15:00 **UTC**. Fetched by the user's OpenMarket connection; the last bar is partial.
- **Times.** On-screen times are bar **open** times in **UTC**. UTC keeps the narration's days true: in WIB (UTC+7), the $50k break (18:00 UTC) and the flash crash (22:30–23:15 UTC) would both fall on Saturday morning, but the narration says "Jumat".
- **Discrepancy with the narration.**
  - The narration says Saturday was "41 sampai 44 ribu dolar", and the strap and flap boards show the reported $41.400–44.000. In shot 12 that range is a gold band labelled **KISARAN LAPORAN MEDIA**.
  - The real Binance 24-hour low ($40.833, Sat 13:00 UTC) is drawn from the data and dips below the band. The note "Low Binance $40.833 sempat di bawah kisaran laporan" says so.
  - The flash-crash figures ($48.100 → $42.000 in 35 minutes) stay labelled DILAPORKAN. The 15-minute data agrees: open 22:30 $48.153, low $42.000 in the 23:00 bar.
- **What isn't real data.** Shots 01 and 07 (Thursday ≈ $50.700, lowest since August 2024), 08 (ETF flows), 11 (liquidations), 13 and 14 (year view) are outside the 24-hour window. They keep the reported figures from `../film/FACTS.md`.

## Licences

- **Remotion** is free for individuals and for companies with up to 3 employees; larger companies need a company licence (https://www.remotion.dev/license).
- Fonts SIL OFL; music samples CC0; foley synthesised; map Natural Earth (public domain). The voice is ElevenLabs, under the account's plan terms.
- Figures are approximate. Not financial advice.
