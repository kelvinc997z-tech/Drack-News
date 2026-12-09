# DRACK News: daily runbook (1 video per day, 30-day growth plan from 2026-12-09)

Goal set by the owner: one crypto-update video every day for 30 days, growing the Instagram account `drack.news` as far as
possible toward 20,000 followers. The target is the owner's; nobody can guarantee it, so success is measured by what is in our
control (30 videos, retention, follower growth per week) and reported honestly every day.

## Settings (the owner can change these)
- `auto_post`: **true** (owner enabled it on 2026-12-08). After every check passes (numbers sourced, loudness, safe area, sheets
  reviewed, no em dash, caption lint), publish without waiting, then send the video, caption, link and daily report to the owner.
  If any check fails or a fact has only one weak source, do NOT post: send the draft and the reason instead. Never post on a hack
  or breaking story that fails the go/no-go checklist. The owner can say "auto-post mati" to switch it back to false.
  Owner standing instruction (2026-12-09): "kamu auto posting aja cukup kasih saya laporan video nya aja". Post daily videos
  and Crypto Facts without asking; afterwards send only the report (video file, post link, numbers).
- Language: videos and captions in English; replies to the owner in Indonesian.
- Length: 35 to 55 seconds (the 90 s explainer is for a big story only).

## Hard rules (never break)
- Never read, print or store an API key. ElevenLabs: send `xi-api-key: proxy-injected`. Instagram (graph.facebook.com): no
  header; the proxy injects the token. New keys only through the `request_credential` form, never in chat.
- No bots, no bought followers, no follow/unfollow, no engagement pods. Growth comes from the content, cross-posting and
  replying to real comments.
- Copy: no em dashes, no hype, no price predictions, no unsupported claims. Every number on air is in `episode/facts.md` with a
  source; drop anything only one weak source supports. If a company that helps make this film (Anthropic) is in the story,
  name it in type only and disclose it in the caption.
- Every episode's 3D assets must be all new (no model from an earlier episode). Photos only if freely licensed and credited.
- Do not push to third-party repos (lemo-opuscar, agency-agents, anti-slop are read-only). Push to origin main of drack-news.
- Public hosting of videos is the separate repo `kelvinc997z-tech/drack-news-media` (GitHub Pages); put only final videos and
  covers there, never code or keys.
- Commits end with the attribution lines the session gives. Keep the owner's email private.

## Daily steps
1. **Report** the account: `python3 -I social/ig_report.py` (followers, posts, likes and comments per post; it appends to
   `growth/daily-log.csv`). Views and reach need the `instagram_manage_insights` permission on the token; until the owner adds it,
   say so once, then leave it out.
2. **Pick the story** (weekly rhythm below). Read `growth/seo-next.md` (written by the 18:17 SEO task) and use its keyword,
   caption first line, hashtags and on-screen keyword unless the story makes them wrong. Search with WebSearch, read primary articles (hosts allowed in the environment;
   Cloudflare-protected sites return 403, so use Decrypt, Fox Business, Yahoo, crypto.news, PrimeXBT and similar). Check the
   date; prefer news from the last 24 hours; cross-check numbers across two sources when possible.
3. **Build the episode** in `<slug>/video` by copying the latest episode folder
   (`tar --exclude=node_modules --exclude='out/*' --exclude=episode/build --exclude=episode/vo/cache -cf - .`, then
   `cp -al node_modules`, and copy `episode/vo/cache`). Replace `episode/lines.json`, `meta.json`, `facts.md`, all 3D models
   (`src/three/models/epN/`, `models/index.ts`, `ModelGallery.tsx`, `Cover.tsx` HERO) and `episode/shots.tsx`.
   Tooling (read-only third-party repo `lemo-opuscar`): `PATH=/home/user/lemomo-ai/lemo-opuscar/films/btc-turun-des-2026/tools/ffmpeg7/bin:$PATH`,
   `PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python`. If that path is missing, re-attach the repo with add_repo (read) and
   check it again before anything else.
   Pipeline, in order: `$PY tools/tts.py --dry-run`, then `$PY tools/tts.py && $PY tools/asr.py && python3 tools/timeline.py`;
   `$PY tools/mix.py` and `sh tools/master_audio.sh out/mix.wav public/audio/episode_mix.flac`;
   `npx remotion render DrackExplainer out/<name>.mp4 --concurrency=4` (about 4 min, run in the background, one render at a
   time); `$PY tools/checks.py all --video out/<name>.mp4`; read `out/sheet_mid.jpg` and `out/sheet_end.jpg` and fix any object
   over text; `node tools/cover.js` plus the 3x4 crop; `npx remotion render ModelGallery out/model_gallery.mp4`.
   Voice: ElevenLabs Liam (`TX3LPaxmHKxFdv7VOQHJ`), model `eleven_v4`, key proxy-injected. Sound effects: the library in
   `episode/sfx_lib` (make new ones with `tools/sfx_gen.py` only when needed; credits are shared with narration, 30,021 per month).
   Write `CAPTION.md` (EN and ID), `CREDITS`, `anti-slop/report-<date>-en.md`; keep `out/` files named in `.gitignore`.
4. **Draft to the owner**: send the mp4, cover and caption with SendUserFile and wait for "posting" (unless `auto_post` is true).
5. **Publish**: copy the mp4 and a JPEG cover into `/home/user/drack-news-media` (clone it if missing), commit, push; wait 2 to 3
   minutes for Pages; then
   `python3 -I social/ig_publish.py --video https://kelvinc997z-tech.github.io/drack-news-media/<file>.mp4 --cover https://kelvinc997z-tech.github.io/drack-news-media/<cover>.jpg --caption <caption.txt> --publish`
   (without `--publish` it only prepares the post). The caption file is the English caption, with the real handle `@drack.news`.
6. **Commit and push** the episode folder to drack-news (not `.env`, not keys).
7. **Daily target list**: write `growth/targets/<date>.md` with 10 accounts or hashtag searches that match today's topic
   (handles from public lists, checked by the owner; the Graph API cannot read other accounts with this token), and send it with
   the report. The owner comments by hand; never automate comments, follows or DMs.
8. **Report to the owner (Indonesian)**: followers now and change since yesterday and since 2026-12-08 (3 followers), the link
   of today's post, yesterday's post performance, what was learned, and what changes tomorrow.

## Weekly rhythm
Mon preview of the week | Tue explainer of the biggest story | Wed "Crypto 101" one term | Thu breaking news or security |
Fri market recap | Sat one-project spotlight | Sun one number of the week. Big news on a day overrides the rhythm.

## Growth levers that are allowed
Hook in the first 2 seconds; one idea per video; same time every day (test 12:00 and 19:00 WIB in week 1); Focus: Instagram only for now (no TikTok or Shorts).
reply to every comment; useful comments on
larger crypto accounts; save-worthy "Crypto 101" posts; weekly review: drop the weakest format, repeat the strongest.

## SEO (Instagram search and web discoverability), checked daily at 18:17 WIB
Instagram has no rank tracker for us, so this checks the inputs we control and what is trending.
- Name field and bio carry the searchable keywords (crypto news, bitcoin, explained). Propose changes to the owner; never edit the bio unasked.
- Caption: the first line has the main keyword in plain words (people search it); 3 to 5 relevant hashtags only, no spam blocks; add the keyword as on-screen text and in the spoken line.
- Cover text and alt text use the same keyword as the caption. Keep the handle `@drack.news` consistent everywhere.
- Each day: WebSearch today's trending crypto terms, compare with the last 3 captions, write findings to `growth/seo-log.md`, report in Indonesian what changes tomorrow.
- Web side: the media repo README links the Instagram account; keep video file names keyword-based.
- Measure by follower and like trend in `growth/daily-log.csv` (reach needs the insights permission).

## Playbook merged from the three marketing agents (details in growth/agent-*.md)
Honest range for day 30 (agents agree): 15 to 60 pessimistic, 80 to 400 base (likely 150 to 250), 600 to 2,500 optimistic. 20k is a stretch ceiling, not a forecast.
- **Caption template** (under 700 chars; first 125 carry the keyword): 1 keyword sentence | 2 key fact + source name | 3 one CTA (save, share, vote or follow, one per Reel) | 4 a specific question | 5 Sources (names only) | 6 Not financial advice, plus the Anthropic disclosure if relevant | 7 three to five hashtags (1 broad, 1 or 2 topical, 1 format).
- **Same keyword in three places**: spoken line, on-screen text in the first 2 s, caption line 1; add alt text.
- **Series identity**: every Reel ends with the same follow line ("Follow for one crypto story a day"). Use the hook bank in `agent-content-creator.md`; max 8 words per on-screen card.
- **Tests (one variable at a time, at least 3 posts per arm)**: week 1 series tag, stakes hook vs headline hook, 12:00 vs 19:00 WIB; week 2 Crypto 101 vs news, question ending; week 3 breaking speed; week 4 double down on the winner. Decide on 3-post medians; engagement proxy = likes + 3 x comments at 24 h.
- **Breaking news go/no-go** (all yes): two independent sources; one idea and one number in facts.md; bigger than a price move; no unverified accusations. Max 1 breaking post per day and 3 per week. Accuracy beats speed.
- **Evergreen buffer**: pre-build the Wednesday Crypto 101 videos and 2 spare evergreen videos in the first 10 days (all-new 3D assets are the bottleneck).
- **Manual community work (the owner or a reply draft I prepare, never automated)**: 5 to 10 useful comments a day on mid-size crypto education accounts; reply to every comment within 2 hours; Collab offers to 15 to 20 small creators by polite one-time DM, owner approves each.
- **Never**: follow-gated giveaways, follow trains, mass DMs, paid shoutout farms.
- **Weekly review (Sunday)**: double down at 1.5x or more over 3+ posts, keep testing at 0.8x to 1.5x, drop below 0.6x two weeks running; a Reel at 5x median likes gets a follow-up within 48 h. If day 14 followers are under 60, change format, not volume.

## Series: Crypto Fact (owner request, 2026-12-09)
A short, save-worthy fact in a 15 to 20 s Reel (or a 3-slide carousel), on top of the daily video, never instead of it.
- One sourced fact, one number or date, one 3D object, cover title "Crypto Fact #N". Same voice, same copy rules, sourced in facts.md.
- Examples: the first bitcoin purchase (pizza, May 2010), the 21 million supply cap, halvings every 210,000 blocks, the
  genesis block headline, the smallest unit (1 satoshi = 0.00000001 BTC).
- Frequency: start with 2 a week (Tue and Sat, posted 8 to 10 hours after the main video); judge it in the Sunday review
  like any format.
- It reuses the episode pipeline with 3 to 4 lines, so it costs about 300 voice characters each.

## Agent team (owner handed control to Claude on 2026-12-09; target 20,000 followers)
Claude runs the account with these roles, using the persona files in msitarzewski/agency-agents/marketing:
- Content Creator + Video Optimization: daily topic, script, hook, retention beats (daily 07:41 WIB task).
- Instagram Curator: caption, hashtags, cover, profile and grid suggestions (daily task + 18:17 WIB SEO task).
- Growth Hacker: experiments, decision rules, weekly review (Sunday 20:23 WIB task, three agents in parallel).
Claude decides and posts; the owner gets reports. Changes to the bio, name or anything needing the owner's login are
proposed to the owner, never done behind their back. The hard rules above bind every agent.
