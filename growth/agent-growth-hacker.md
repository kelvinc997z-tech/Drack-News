# @drack.news: 30-day growth experiment plan (2026-12-09 to 2027-01-07)

Persona: Growth Hacker. Baseline (2026-12-08): 3 followers, 2 following, 6 Reels, 0 likes, 0 comments on the last post.
Constraints: Instagram only, English, 35 to 55 s Reels, no bots, no bought followers, no follow/unfollow, no pods,
no hype, no price predictions. Metrics available: followers, likes, comments (reach/views blocked until
`instagram_manage_insights` is granted).

## 1. Starting truth
- With 3 followers, almost all early views come from Instagram's non-follower distribution test (Explore/Reels feed).
  Each Reel gets a small test batch; if watch time and shares are good, it widens. We cannot see this, so we infer it.
- Our scarce resource is not ideas, it is shots on goal: 30 Reels in 30 days, so each must test one variable.
- Crypto news is a crowded niche (large accounts post same-day). Our edge must be one of: speed on the right story,
  plain-English clarity, or a distinct visual identity (the 3D explainer look). The plan tests which one wins.
- Zero-follower profile conversion is weak: a stranger needs a reason to follow after one Reel. Profile and series
  branding matter as much as the Reel (see Week 1 hypotheses).

## 2. Weekly hypotheses and experiments
Week 1 (Dec 9 to 15): "Does a recognisable series beat one-off stories?"
- H1: A repeated opening line and on-screen series tag ("Drack in 45 seconds") raises follows per like.
- H2: A hook that states the stakes in 2 s ("Your exchange may be next") beats a neutral headline hook.
- H3: Post time 12:00 vs 19:00 WIB makes a visible difference (alternate days, same format weekdays only).
- Actions: pin the 3 best existing Reels, propose bio/name keyword changes to owner (name field: "Drack | Crypto News"),
  end every Reel with the same one-line follow prompt ("Follow for one crypto story a day").
Week 2 (Dec 16 to 22): "Which format earns saves and comments, not just likes?"
- H4: "Crypto 101" single-term explainers get more comments/likes per post than breaking news (evergreen, searchable).
- H5: A question as the final line ("Would you use this? Tell me below") raises comments vs a statement ending.
- Actions: begin outreach (section 4), reply to every comment within 2 hours.
Week 3 (Dec 23 to 29): "Does speed on breaking news pay?"
- H6: Posting a breaking explainer within 3 hours of the story beats the next-day version.
- H7: Holiday weeks lower engagement overall; compare against week-2 baseline, do not over-read it.
- Actions: run the breaking-news protocol (section 5) on 3 stories; keep the 101 and spotlight formats as control.
Week 4 (Dec 30 to Jan 7): "Double down and compound."
- H8: Repeating the top format for 5 of 7 days beats the mixed rhythm.
- H9: A "best of the month" recap Reel recruits new followers who missed earlier posts.
- Actions: apply decision rules (section 7), make the final recap, write the post-mortem.

## 3. Formats to A/B test (one variable per test, 3+ posts per arm)
| Test | Arm A | Arm B | Primary read |
|---|---|---|---|
| Hook | Headline hook | Stakes/question hook | likes + comments per post |
| Length | 30 to 38 s | 50 to 55 s | likes + comments per post |
| Format | Breaking news | Crypto 101 term | likes, comments, follower delta |
| Ending | Follow prompt only | Follow prompt + question | comments |
| Visual | 3D hero object on cover | Bold text-only cover | likes (cover affects first tap) |
| Time | 12:00 WIB | 19:00 WIB | likes within 24 h |
| Caption | Keyword first line | Question first line | comments |
Rules: change one variable per pair, keep topic difficulty comparable, never test two things in one post, log arm in a
`format` column added to `growth/daily-log.csv` (propose adding: format, hook_type, post_time, arm).
Order of priority: hook, format, time, then the rest. Skip tests that cannot reach 3 posts per arm.

## 4. Collaboration and shoutout tactics (all legit, no automation)
- Genuine comments: 5 to 10 useful comments per day on mid-size crypto education accounts (10k to 200k), adding a fact or a
  correction with a source, never a link drop, never "follow me". Reply in the first 30 minutes of their posts. Done by hand.
- Collab posts (Instagram Collab feature): approach 15 to 20 small crypto/finance explainer creators (1k to 20k followers)
  via a polite DM, one message, no follow-up spam. Offer something concrete: a free 3D-visual explainer of a term they chose,
  credited to them, posted as a Collab. Expect 1 to 3 yes answers in 30 days.
- Story shoutouts / "recommended accounts" swaps with accounts of similar size, only where audiences overlap and the owner
  agrees. Swap, do not pay.
- Credit-based content: when a Reel covers a project, journalist or researcher's finding, tag and credit them accurately.
  Some will reshare; none should be pressured.
- Owner's own network: ask friends and community in crypto groups to follow only if they actually want it (real people, no
  incentives). Share Reel links in communities where it is allowed by the rules; one post, no spam.
- Never: paid shoutout farms, giveaways that require follow/tag (these attract low-quality followers and risk policy flags),
  follow trains, DM mass-blasts, comment copy-paste.

## 5. Trend-jacking rules for breaking crypto news
Go/no-go checklist (all must be yes within 20 minutes):
1. Is the story confirmed by 2 independent sources (not one tweet, not one anonymous account)?
2. Can we explain it in one idea and one number that is in `episode/facts.md` with a source?
3. Is it bigger than a price move (hack, ETF/regulation decision, major exchange event, protocol outage)?
4. Is nobody harmed by our framing (no accusing named people, no unverified hack attribution)?
If any answer is no, hold the story or post the "what we know and do not know" version.
Do:
- Lead with what happened, why it matters, what is still unknown. State uncertainty plainly.
- Use the keyword and entity name in the first caption line and on screen (searchability).
- Update or follow up when facts change; correct errors publicly in a pinned comment.
- Cap at 1 breaking post per day, 3 per week, so quality holds and the series does not drift to rumor-chasing.
Do not:
- No price predictions, no "to the moon/crash incoming", no "buy/sell" language, no hype music cues on loss stories.
- No posting on hacks with unconfirmed amounts or victims; no screenshots of private messages.
- Disclose relationships (e.g. Anthropic in the story) in the caption as the runbook requires.
Speed vs accuracy: accuracy wins. A correct post at hour 6 beats a wrong one at hour 1; our edge is clarity.

## 6. What to measure with only followers, likes, comments
Daily from `growth/daily-log.csv` (the script appends followers, following, posts, last_post_likes, last_post_comments).
- Net follower delta per day, and per post (delta in the 24 h after each Reel, given a fixed posting time).
- Engagement proxy per post: (likes + 3 x comments) at 24 h. Comments are weighted because they signal conversation.
- Follow conversion proxy: follower delta divided by (likes + comments) at 24 h. High = the Reel brings followers, not just taps.
- Comment quality: count of non-owner comments, count of replies by us, count of question-style comments.
- 7-day rolling follower delta and the best/worst post of each week.
- Noise warning: at under 100 followers, a gain of 1 to 5 is noise. Judge on 3-post medians, not single posts. Log the
  `arm`, `format`, `hook_type`, `post_time` and any collab or shoutout that day, or the data cannot be interpreted.
- Attribution caveat: a shoutout and a Reel on the same day cannot be separated; stagger them by 48 h when possible.
- Ask the owner once to enable `instagram_manage_insights`. It adds views, reach, watch time and shares, the real signals
  for the distribution test. Until then rely on likes/comments and say so in the weekly review.

## 7. Decision rules (weekly review, every Sunday)
Unit of decision: median of 3+ posts per arm. Ties go to the cheaper format to produce.
- Double down: arm median engagement proxy is at least 1.5x the other arm AND at least 3 posts AND follower delta not
  lower. Move that format to 4 of 7 days next week.
- Keep testing: ratio between 0.8x and 1.5x, or fewer than 3 posts. Run another week, change the hook instead.
- Drop: arm median is below 0.6x the account's 7-day median for 2 consecutive weeks, or produces 0 comments over 3 posts.
  Drop it except as a rhythm anchor (e.g. keep a weekly recap even if weak, for series identity).
- Breakout rule: if any single Reel reaches 5x the account's median likes, within 48 h make a follow-up on the same
  topic or structure, pin it, and reply to every comment. Study what was different (hook, topic, length) before copying.
- Stop rule: if follower delta is flat for 10 days despite varied formats, change the hook and cover first, then topic
  niche (e.g. security-only), before changing anything about frequency.
- Never trade accuracy for engagement. A format that wins by sensationalism is dropped.
- Guard against overfitting: no more than one major change per week outside the active test.

## 8. Honest follower range (30 days)
Scenario reasoning:
- New account, 3 followers, no cross-platform audience (Instagram only), crowded topic, a faceless explainer style.
  Typical organic growth for such accounts posting daily Reels is a few to a few dozen followers per week unless a
  Reel breaks out. Most daily Reels get under a few hundred views; breakouts are rare, luck-driven and not controllable.
- Compounding exists but is slow: collabs and comment work convert small numbers of real people.
- Ranges (end of day 30):
  - Pessimistic (no breakout, weak collabs): 15 to 60 followers.
  - Base case (steady execution, 1 or 2 mini-hits, 1 to 2 collabs): 80 to 400 followers. Most likely 150 to 250.
  - Optimistic (one Reel gets pushed hard, e.g. 50k+ views, plus a good collab): 600 to 2,500.
  - Tail (viral story timing plus a large account reshare): 3,000 to 6,000. Under 5% probability.
- 20,000 in 30 days: not realistic without paid ads or an existing audience. It would need roughly 650 net followers
  a day. Probability well below 1%. Paid promotion is outside the rules we were given; if the owner wants it, that
  is a separate decision with its own budget and compliance review.
- Why 30 days understates the effort: the goal for month 1 is learning which format, hook and niche angle earn
  followers, so month 2 and 3 can compound. Success criteria we can control: 30 Reels posted, replies to all comments,
  at least 10 collab or shoutout approaches, one clear winning format identified, weekly report delivered.
- If the account passes 100 followers and a format has a clear 1.5x advantage by day 14, upgrade the base case by one tier.

## 9. Immediate next steps (day 1)
1. Add `format`, `hook_type`, `post_time`, `arm` columns to the log (owner approval of schema change).
2. Ask the owner to grant `instagram_manage_insights` and to approve name/bio keyword edits.
3. Build the list of 20 target collab accounts and 10 comment targets (public profiles only, hand-picked).
4. Pin the 3 strongest existing Reels; set the series tag and end-line used on every Reel from day 1.
5. Post at 12:00 WIB on odd days and 19:00 WIB on even days for the first week to start the time test.
