# DRACK News Agent V3

V3 berlaku sebagai tambahan pada alur publikasi existing. Mulai 18 Desember 2026,
publikasi rutin hanya sekali sehari pada slot Crypto News 07.45 WIB. Evaluasi berjalan pukul 08.00 WIB. Manifest tanpa `production_profile` tetap
memakai aturan durasi legacy di bawah; manifest V3 memakai profil eksplisit pada
[panduan V3](growth/V3.md). Jurnal tetap di branch `drack-v2-state` agar riwayat
publikasi dan pencegahan duplikasi tidak terputus. `DRACK_V3_ENABLED=false` hanya
menonaktifkan pengambilan Insights tambahan dan perencanaan V3; publikasi tetap berjalan.

## Kontrak produksi existing

Target aktif V2 adalah 10.000 followers selama 30 hari dengan anggaran tambahan Rp0. Video dan caption memakai bahasa Inggris. Laporan memakai bahasa Indonesia. Mulai 30 Desember 2026, standar visual untuk setiap Reel berita baru adalah [Drack News Studio](templates/drack-motion/README.md). Pertahankan identitas DRACK dan suara Liam.

## Jadwal WIB

Mulai 18 Desember 2026 hingga akhir kampanye pada 8 Januari 2027 WIB:

- **07.45** terbitkan satu Crypto News 60 detik. Produksi mulai 04.45 dengan riset 24 jam terakhir, verifikasi dari dua sumber independen, naskah, render Drack News Studio, suara Liam, caption Inggris dan thumbnail.
- **08.00** laporkan kinerja Reel kemarin dalam bahasa Indonesia, pertumbuhan pengikut, dan satu evaluasi yang bisa diuji.
- **07.38** otomatisasi Codex memicu GitHub Master Agent sesudah memeriksa manifest dan jurnal. Publisher mempersiapkan container Instagram, menyimpan klaim, lalu mengirim perintah tayang mulai 07.45 WIB. Antrean dan file final sebaiknya siap sebelum pemicu ini.
- **08.10** GitHub mengecek pemulihan jika slot masih kosong. Pemicu GitHub 07.45 juga tersedia sebagai cadangan. Concurrency dan jurnal membatasi penerbitan menjadi satu Reel per tanggal WIB. Jendela pemulihan ditutup pukul 12.00 WIB. Jam tampil di Instagram mengikuti respons Meta dan waktu mulai runner.
- Gunakan cover DRACK 9:16 dengan versi grid 3:4. Riwayat FAQ dan episode tambahan tetap tersedia dalam jurnal.

Storyteller memilih angle, hook, dan alur naskah. Video Optimization mengatur tempo, retensi, dan keterbacaan animasi. Instagram Curator menyiapkan SEO, caption, dan cover. Growth Hacker membandingkan kinerja News dan FAQ dengan skor interaksi 24 jam, jangkauan, tayangan, simpan, bagikan, dan pertumbuhan followers. Master Agent menjalankan riset kandidat, memeriksa draft, menerbitkan dari antrean, dan membuat laporan. Pengembangan naskah final, model 3D baru, render, pemeriksaan sumber, dan hosting final masih memerlukan produser atau job produksi yang memasok antrean.

Handoff publisher Claude dikonfirmasi oleh pemilik. Untuk menjeda kampanye, nonaktifkan workflow DRACK Master Agent atau atur `DRACK_ENABLED=false` pada variabel Actions.

## Siklus pertumbuhan Instagram

- **Storyteller:** News membuka dengan hasil atau dampak yang sudah terverifikasi dalam dua detik, lalu menjelaskan satu mekanisme dan satu konsekuensi. FAQ membuka dengan pertanyaan atau jawaban singkat, memberi jawaban utama dalam delapan detik dan menjelaskan satu contoh 3D.
- **Video Optimization:** mulai gerak objek 3D dari frame pembuka. Cek ritme, keterbacaan caption layar, safe area, dan payoff visual sebelum render final. Pertahankan Liam dan format tiap slot.
- **Detail gerak 3D:** Untuk episode baru, tampilkan aksi, reaksi, dan hasil pada mekanisme utama. Contohnya, gerbang terbuka, kartu melintas, lalu jumlah kartu di baki berubah. Selaraskan tiap tahap dengan kata kunci narasi. Pakai sudut isometrik, bayangan kontak, dan perubahan kamera halus agar posisi objek terbaca di layar ponsel. Cek frame sebelum, saat, dan sesudah perpindahan. Terapkan tingkat detail yang setara pada kedua varian hook.
- **QA motion mulai 24 Desember 2026:** Untuk setiap Reel baru, catat minimal tiga perubahan keadaan yang disebabkan oleh mekanisme berita dalam laporan produksi. Mulai gerak bermakna pada 0–2 detik, tunjukkan aksi–reaksi–hasil dengan sedikitnya dua susunan objek atau sudut wide/detail yang berbeda pada 8–42 detik, lalu tampilkan konsekuensi pada 42–55 detik. Gerak kamera saja, putaran pasif, atau satu model yang sama diulang di semua shot belum memenuhi standar. Cocokkan perpindahan dan teks pendek dengan kata narasi Liam; gunakan easing mulai–pindah–berhenti. Tinjau playback dan frame 0.5, 1.5, awal/tengah/akhir mekanisme, payoff, dan penutup 58 detik pada ukuran ponsel. Jaga safe area, kontras, musik, suara, CTA, durasi, dan slot. Catat perubahan visual ini terpisah dari hasil eksperimen hook. Terapkan pada episode baru tanpa merender ulang paket yang sudah lolos QA.
- **Instagram Curator:** selaraskan satu keyword pada narasi, teks layar, thumbnail, dan pembuka caption. Siapkan target komentar manual yang relevan. Pilih satu CTA yang sesuai dengan seri dan pertahankan sepanjang eksperimen.
- **Growth Hacker:** uji satu variabel per putaran, mulai dari hook. Untuk News, alternasikan `headline-first` dan `impact-first`. Untuk FAQ, alternasikan `question-first` dan `answer-first`. Catat `hook_variant` dalam manifest. Pertahankan format, rentang durasi, CTA, dan waktu rilis. Pakai sekurangnya tiga Reel per varian sebagai sinyal awal dan ulangi sebelum menetapkan pola.
- **Laporan 08.00 WIB:** pantau pertumbuhan dan jarak target 10.000. Bandingkan Reel dari slot yang sama pada umur yang sebanding. Pantau follow per 1.000 akun dijangkau bila tersedia, bagikan per 1.000 untuk News, simpan per 1.000 untuk FAQ, dan waktu tonton sebagai persentase durasi. News kemarin berumur sekitar 24 jam dan FAQ kemarin sekitar 13 jam saat laporan pagi. Laporkan median dan ukuran sampel serta satu perubahan yang bisa dijalankan produser.

## Produksi sebelum slot tayang

Untuk setiap aset kripto, jaringan, perusahaan, platform, dan produk yang diberitakan, tampilkan logo asli saat pertama disebut. Bedakan logo token, jaringan dan perusahaan penerbit. Cocokkan nama serta ticker dengan situs, kit media atau repositori resmi pemilik atau proyek. Gunakan berkas asli pada animasi 3D, label dan cover saat entitas tersebut diwakili secara visual. Jangan menggambar ulang logo, menggantinya dengan simbol generik, atau memakai logo perusahaan lain. Pertahankan warna, proporsi dan ruang bebas. Catat URL aset, pemilik dan dasar penggunaan editorial di `facts.md`. Jika sumber atau izin belum jelas, cari alternatif resmi dan selesaikan verifikasi sebelum finalisasi. Saat QA, bandingkan logo pada frame perkenalan dan cover dengan aset sumber pada ukuran ponsel. Pastikan logo terbaca, tidak terpotong, dan tidak tertutup objek lain.

Untuk Reel Drack News 60 detik, gunakan enam adegan Studio dengan gerak yang menjelaskan isi berita, logo resmi saat disebut, takarir Inggris sesuai penanda kata Liam, efek suara pendek dan pertanyaan penutup yang bisa dijawab di komentar. Gunakan format yang sama untuk varian A dan B. Pertahankan pembuka sesuai rencana. Tombol pilihan dan eksplorasi grafik hanya ada dalam pratinjau lokal. Jangan membawa data, suara atau logo contoh ke episode baru.

Siapkan `video/episode/motion.json` sesuai [panduan produksi](templates/drack-motion/README.md). Periksa keyword pada baris pertama caption dan @drack.news. Pertahankan status persetujuan, jadwal, hak aset dan pemeriksaan sumber. Jangan mengganti paket lama yang sudah masuk antrean.

Produser menyiapkan naskah, caption, thumbnail, dan sumber episode, lalu menjalankan workflow `DRACK Episode Render` dengan nama folder episode. Tambahkan `episode_format` di metadata. Crypto News memakai `target_duration_seconds: 60` dan Crypto FAQ memakai rentang 30–45 detik. Gunakan `narration` untuk narasi Liam baru setelah cek saldo paket, atau `cached` untuk take yang tersedia. `preview` memeriksa pemasangan, tipe dan perkiraan kredit. `smoke` juga mencoba render beberapa frame dari cache. Tinjau hasil melalui artifact, lalu siapkan hosting dan manifest untuk publisher.

## Kredensial dan uji baca

Workflow memakai GitHub Actions environment `INSTAGRAM_ACCESS_TOKEN` yang sudah ada. Isi `INSTAGRAM_ACCESS_TOKEN` dan `ELEVENLABS_API_KEY` sebagai Actions Secrets. Instagram memakai bearer header dan ElevenLabs memakai `xi-api-key`. Script menghasilkan kode kesalahan yang aman dicatat. Gunakan `DRACK API preflight` untuk memeriksa akun, penggunaan kuota publikasi, Insights, suara Liam, model produksi dan kuota ElevenLabs. Semua permintaan preflight memakai GET. Untuk uji produksi lokal gunakan `tools/tts.py --offline` atau `--dry-run`. Penyusunan audio, Remotion, FFmpeg dan pemeriksaan Pages dapat diuji dengan cache lama.

## Antrean dan pengalihan scheduler

Otomatisasi Codex **Cek dan pulihkan slot DRACK** memeriksa slot pagi dan laporan pada 08.10 WIB serta FAQ pada 19.10 WIB selama kampanye. Jika pemicu utama terlewat dan Reel hari itu siap, jalankan publisher GitHub yang sama dengan `phase=morning` dan `recover_morning=true`, atau `phase=faq` dan `recover_faq=true`. Tunggu run aktif dan rekonsiliasi status jurnal `pending` sebelum percobaan baru. Evaluasi yang terlewat bisa dibuat lewat `phase=evaluation` dalam mode baca. Catat hasil dan permalink Instagram setelah penerbitan terkonfirmasi.

1. Jalankan pemeriksaan editorial, QA video, dan verifikasi hak cuplikan. Siapkan MP4 1080×1920 dan cover JPEG dari pipeline existing. Simpan hanya media final di repositori Pages yang sudah dipakai DRACK.
2. Sediakan `growth/queue/YYYY-MM-DD-news.json` atau `growth/queue/YYYY-MM-DD-faq.json` dengan tanggal WIB. Contoh manifest ada di [growth/queue/README.md](growth/queue/README.md). V2 membaca ulang file dari Pages dan mencocokkan hash kedua media sebelum meminta container Instagram.
3. Jeda publikasi Claude atau alihkan Claude menjadi produser draft. Periksa riwayat task Claude dan antreannya sebelum mengatur `DRACK_CLAUDE_PUBLISH_PAUSED=true`. Flag ini mencatat status handoff yang sudah dikonfirmasi. V2 juga mengecek media Instagram sebelum dan sesudah mencatat klaim slot.
4. Jalankan preflight dan review hasil dengan pemilik. Pastikan saldo kredit tersedia serta pengaturan tagihan GitHub dan ElevenLabs tetap dalam budget Rp0. Atur `DRACK_START_DATE` sebagai tanggal WIB dan `DRACK_ENABLED=true` sesudah pengalihan siap. Scheduler GitHub cron berjalan dari default branch. Jalankan preview manual untuk pemeriksaan tanpa publikasi. Workflow menonaktifkan jadwal selepas slot FAQ malam hari ke-30, atau pada pemicu berikutnya bila slot akhir terlewat. Branch pengujian tetap terpisah selama fase ini.
5. Laporan Indonesia berada di step summary dan artifact GitHub Actions. Riwayat, observasi, dan status publikasi berada pada branch privat `drack-v2-state`. Status `pending` berarti publikasi perlu direkonsiliasi terlebih dahulu memakai container ID dan media Instagram. Klaim slot dibuat sebelum panggilan publish, dan push jurnal memakai fast-forward.

## Runbook produksi sebelumnya

Bagian berikut menyimpan pola kreatif dan referensi tooling dari Claude. Untuk V2, ikuti target, jadwal, kredensial, branch, dan pengalihan publisher di atas.

# DRACK News daily production reference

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
- Simpan kredensial di GitHub Secrets dan gunakan konfigurasi V2 di atas.
- No bots, no bought followers, no follow/unfollow, no engagement pods. Growth comes from the content, cross-posting and
  replying to real comments.
- Copy: no em dashes, no hype, no price predictions, no unsupported claims. Every number on air is in `episode/facts.md` with a
  source; drop anything only one weak source supports. If a company that helps make this film (Anthropic) is in the story,
  name it in type only and disclose it in the caption.
- Every episode's 3D assets must be all new (no model from an earlier episode). Photos only if freely licensed and credited.
- Treat lemo-opuscar, agency-agents and anti-slop as read-only. Use the V2 branch instructions above.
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
   Voice: ElevenLabs Liam (`TX3LPaxmHKxFdv7VOQHJ`), model `eleven_v4`, key dari GitHub Secrets. Sound effects: the library in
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

## Arsip arahan visual 23–29 Desember 2026

Arahan visual di bawah berlaku untuk arsip. Untuk berita baru ikuti Drack News Studio di bagian Produksi sebelum slot tayang. Ketentuan sumber, hak pakai, akurasi dan larangan kloning suara tetap berlaku.

Untuk setiap Crypto News baru gunakan gaya Reel [Anthropic × Zcash 3D](https://kelvinc997z-tech.github.io/drack-news-media/drack-anthropic-zcash-3d-2026-12-23.mp4). Referensi ini menetapkan gaya. Gunakan data, judul, model dan gerak sesuai berita masing-masing.

- Komposisi vertikal 1080 × 1920, 30 fps, 60 detik. Latar gradasi hijau gelap bertitik, teks putih tebal, aksen hijau limau dan emas. Logo asli entitas terkait di kiri atas sesuai izin editorial, DRACK NEWS di kanan. Pertahankan proporsi logo.
- Judul singkat dan angka utama terbaca dalam dua detik. Objek isometrik di tengah langsung bergerak sesuai narasi Liam. Gunakan bidang terang dan gelap, kedalaman berlapis, rotasi kamera halus dan gerakan yang melambat saat berhenti.
- Setiap perubahan gagasan punya aksi visual. Contoh dalam referensi meliputi dua menara harga, panel pelindung yang merakit diri, 12 modul yang menyala berurutan dan pemisah antara riset dan jaringan aktif. Cocokkan jumlah dan skala dengan data. Jangan mengulang satu properti sepanjang video.
- Gunakan label pendek di bawah objek, indikator progres tipis, musik DRACK dan lima detik penutup dengan logo DRACK bulat, cincin bergerak, @drack.news dan CTA follow. Cek playback pada ukuran ponsel, transisi, sinkronisasi, area aman dan frame akhir. Pertahankan standar QA dan fakta di atas.

### Acuan lama DRACK-Dario-SFX
Acuan pilihan pemilik adalah DRACK-Dario-SFX.mp4, 1080 × 1920, 30 fps, tepat 60 detik. Standar ini menggantikan arahan pembuka dan efek suara sebelumnya.

- Detik 0–4 (contoh 3,8 detik) tampilkan orang relevan berbicara dengan suara asli sinkron, potongan utuh sesuai konteks dan subtitle Inggris akurat. Tanpa dubbing, kloning suara atau Liam yang menimpa ucapan. Tampilkan logo horizontal resmi DRACK News, identitas, sumber dan tanggal. Bedakan judul redaksi dari kutipan. Tandai arsip ARCHIVE dan sebutkan konteks asli. Jangan menyiratkan komentar tentang peristiwa lain.
- Cari sumber resmi atau media berizin. Catat URL, timecode, pembicara, transkrip dan dasar hak video serta audio di facts.md. Bila tak ada cuplikan relevan berizin, laporkan dan gunakan pembuka animasi DRACK dengan Liam.
- Setelah kutipan selesai, masuk ke Liam dengan whoosh pendek. Gunakan klik halus saat angka atau objek 3D muncul, bass lembut pada pergantian adegan dan nada penutup singkat. Sinkronkan dengan gerakan. Jaga musik dan efek orisinal atau berlisensi di bawah dialog.
- Gunakan tipografi bergerak, latar terang dan gelap bergantian, properti 3D sesuai berita, logo asli dan CTA lama dengan ikon bulat di detik 55–60. Dengarkan MP4 final, cek suara asli, gerak bibir, transisi tanpa tumpang tindih, loudness dan keterbacaan. Catat perubahan untuk evaluasi. Jangan render ulang antrean yang sudah lolos QA.
