# Facts: DRACK News explainer #6, "A quantum-safe way to spend bitcoin, no fork needed"

Sources read on 2026-12-06:
- [P] Phemex News, "Espresso Releases Quantum-Safe Bitcoin Method With Fast Spends That Bypass the Mempool", 2026-12-04 17:02
  https://phemex.com/news/article/espresso-releases-quantumsafe-bitcoin-method-with-fast-spends-that-bypass-the-mempool-105684
  (cites Espresso's paper, explorer and repository)
- [B] Blockonomi, "Espresso Tests a Quantum Defense in a live Bitcoin Transaction", 2026-12-06
  https://blockonomi.com/espresso-tests-a-quantum-defense-in-a-live-bitcoin-transaction/
- [C] Crypto Briefing via TradingView, "Yale and NYU cryptographers send a quantum-resistant Bitcoin transaction from a laptop"
  https://www.tradingview.com/news/cryptobriefing:5a915a333094b:0-yale-and-nyu-cryptographers-send-a-quantum-resistant-bitcoin-transaction-from-a-laptop/
- [T] The Block, 2026-12-04 (search snippet only; the page refused the fetch): paper title "Practical Quantum Safe Bitcoin:
  Hash-Based One-Time Signatures for Bitcoin Scripts"; "research and has not been audited"; Ben Fisch is Espresso's CEO.
The paper and Espresso's own blog were not reachable from this session (owner check before posting: see bottom).

| # | Claim on air | Line | Source |
|---|---|---|---|
| 1 | works without changing Bitcoin's rules | L01 | [P] "works under Bitcoin's current rules"; [B] "followed Bitcoin's existing rules"; [C] "without changing a single rule" |
| 2 | published December 4 by Espresso Systems, called PQSB | L02 | [P] "Espresso Systems published a quantum-safe Bitcoin scheme on December 4"; [B] confirmed on December 4 |
| 3 | a researcher known as "gets" proposed it; Yale's Ben Fisch and NYU's Benedikt Bünz helped develop it | L03, L03b | [B] "A researcher who goes by “gets” proposed the method. Yale’s Ben Fisch and NYU’s Benedikt Bünz helped develop it." [C] says Fisch and Bünz run Espresso together; [T] Fisch is CEO |
| 4 | bitcoin is spent with an elliptic-curve signature | L04 | [B] "Wallets typically authorize a Bitcoin transaction with an elliptic-curve signature." |
| 5 | a powerful quantum computer could derive the private key from a public key and spend the coins | L05 | [B] "A sufficiently powerful quantum computer could derive a private key from an exposed public key. With that key, someone else could spend the coins." |
| 6 | one-time secrets checked with hashes | L06 | [P] "replaces elliptic-curve signatures with one-time secrets verified by hashes" |
| 7 | each payment carries a puzzle tied to its recipient | L07 | [B] "a puzzle tied to each payment. Changing the recipient changes the puzzle." [P] "proof-of-work-style search puzzle" |
| 8 | Apple M3 laptop, faster version about 17 seconds | L08 | [P] PQSB-legacy "averaged 17.1 seconds to sign on an Apple M3 laptop"; [B] 16.7 s puzzle average over five local tests. Said as "about 17". |
| 9 | nonstandard, sent straight to a mining pool | L09 | [P] "Because its transactions are nonstandard, users must submit them directly to a mining pool."; [B] sent directly to MARA Pool |
| 10 | SegWit version relays normally, weaker forgery protection at the start | L10 | [P] "PQSB-segwit, fits standard relay limits"; "Relayed SegWit spends start at only 80 bits" vs legacy 124 bits |
| 11 | seven test spends mined on mainnet by six pools | L11 | [P] two Legacy spends mined by MARA Pool + five SegWit spends by Foundry USA, SpiderPool, Luxor, F2Pool, Poolin (Espresso's explorer) |
| 12 | fees a few dollars | L12 | [P] SegWit fees "$1.25 to $4.12", Legacy spend "about $3.11" (funding a Legacy lock about $18); [B] "about $2" |
| 13 | each test held under 0.001 bitcoin | L12 | [P] "Each mainnet test lock held less than 0.001 BTC." |
| 14 | opt-in, move coins to a new PQSB address | L13 | [B] "Holders opt in by sending a Bitcoin transaction to a new PQSB address."; [C] "The approach is opt-in." |
| 15 | each spend needs fresh secrets | L14 | [B] "Each spend requires fresh signing secrets." |
| 16 | code not audited | L14 | [P] repository: "Nothing here has been audited"; [B] "yet to undergo an independent audit"; [T] |
| 17 | one developer asked whether it protects payments before confirmation | L15 | [B] "Developer Albert Renshaw questioned whether the design could protect a payment before confirmation." |
| 18 | no post-quantum address type active on Bitcoin yet | L16 | [P] "No post-quantum output type is currently active on Bitcoin" |
| 19 | nine developers plan proposals by end of January 2027 | L17 | [P] "nine developers said December 3 they plan to draft proposals by end of January 2027" (same as DRACK episode 3) |

## On screen only
- "124-bit" and "80-bit" forgery security labels (S-shots for L08, L10): [P].
- Photo of Benedikt Bünz: Wikimedia Commons "File:Benedikt Bünz.png", CC0, frame from the Scaling Bitcoin YouTube channel (2018).
  No freely licensed photo of Ben Fisch was found; he appears as a name card. "gets" is a pseudonym; no photo.

## Left out on purpose
- "30,000 times faster" ([C] only), "147 seconds on an RTX 5090" ([B]) vs "about one second on an RTX 5090" ([P]): conflicting.
- Forgery cost in BTC (33,000 / 3,300 BTC): needs the paper's context.
- Bitcoin price and the market sections of [B]: not this story.

## Owner check before posting
Read Espresso's paper or blog post once; confirm the "gets" credit and the seven-spend count.
