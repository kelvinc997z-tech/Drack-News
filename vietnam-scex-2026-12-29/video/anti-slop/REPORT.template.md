# antislop Delivery Gate: DRACK News explainer #<N>, <language> <length> cut

Copy to the episode as `anti-slop/report-YYYY-MM-DD-<lang>.md` and fill it in at the end (TEMPLATE.md step 13). Each rule gets
PASS, FAIL or N/A with a reason. Measured values come from `tools/checks.py all --video <mp4>` and ffprobe. No FAIL may remain
at delivery. Owner overrides use the exact R-37 wording from episode 2's reports, with the date changed.

Date: YYYY-MM-DD. Mode: during (<session override | global preference>). Skills: antislop core v<version>, antislop-copywriting, antislop-human, antislop-code.

**Deliverable:** `<meta.output.video>` + `.srt`, a rendered vertical video. 1080×1920, 30 fps, <duration> s, <shots> shots.
**Source:** <built from templates/drack-explainer>. <What changed from the template.>
**N/A rules:** a video has no navigation, controls, data states or keyboard use; the IG safe area stands in for mobile layout, a full render plus inspection for the click-through.
**Design Read:** DESIGN.md. Dials: ENERGY 1 / RHYTHM 2 / MOTION 3 <or as declared>.

## Block 1: Hard Gate
- **R-02 <PASS>.** No em dashes in script, SRT, screen strings, docs or comments (grep: <0>).
- **R-03 <PASS> (video equivalent).** Text inside x 60–960, y 220–1540 (`checks.py safe`; 3D overhang noted: <...>); phrases auto-fit to 860 px; end-of-shot sheet reviewed.
- **R-17 <PASS>.** Every number maps to episode/facts.md (`checks.py numbers`); estimates marked "estimate" or "reported".
- **R-18 <N/A>.** <No testimonials; attributed statements labelled "statement summary, reported".>
- **R-23 <PASS>.** Assets: 3D, music and SFX made in code; DRACK mark; Montserrat and Playfair (OFL); ElevenLabs <voice>. <New assets and approval.>
- **R-24 N/A.** No navigation.
- **R-25 <PASS>.** Contrast: <pairs and ratios, or "palette unchanged: #111111/#D0D0CD 12.22, #54575B/#D0D0CD 4.70, #EEEFEF/#242424 13.47, #A3A6AA/#242424 6.35, white on pill greens >= 5.86, flip tiles 13.05">.
- **R-26, R-27, R-28, R-32 N/A.** No controls, data UI, FAQ or interactive UI.
- **R-33 <PASS>.** All features in source; no patch scripts.
- **R-34 <N/A>.** No theme toggle; both studios contrast-checked.
- **R-35 <PASS>.** Render exit <0>; ffprobe <video s, file s, MB, h264 yuv420p bt709, AAC 48 kHz, faststart>; audio <LUFS, dBTP>; cuts <n, spacing >= 1.26 s, 0 flash windows>; sync <median, p90>.
- **R-36 <PASS>.** Nothing fabricated, no change of meaning.
- **R-37 <PASS>.** Direction settled before building (DESIGN.md). <Owner override line if any.>
- **R-38 <PASS>.** No disguised placeholders.
- **R-39, R-40 N/A.** Not an HTML document or web page.

## Block 2: Purpose-Gate
- R-01 one green accent; R-04 each object = one idea (<list>); R-06 Montserrat + Playfair italic for <word>; R-07, R-08, R-10, R-14, R-22 none of patterns/arrows/glass/card grids/illustrations; R-09 pills carry real dates or CTA; R-12 contact shadows only; R-13 at most two glows per shot; R-19 motion on spoken words. <PASS each>

## Block 3: Liveliness
- Dials matched; rhythm breakers <...>; shot lengths median <s>, range <s>; one focal point per shot; identity motifs kept (keyword, word-by-word phrases, green pill).

## Block 4: Craftsmanship and Quality Locks
- C-1..C-5, R-05, R-11, R-15 (<CTA>), R-16, R-20, R-21, R-29, R-30, R-31: <PASS / N/A with reason>.

## Skill checklists
- **Copywriting (<language>):** <PASS>. **Signposting item:** <PASS or override line>. **Human:** <PASS>, smallest text <px>. **Code comments:** <PASS>. **Caption:** checked, figures match facts.md.

## Result
<No FAIL. Overrides: none | R-xx by owner override. Nothing is open.>
