<!-- TEMPLATE NOTE (delete for a new episode's facts, keep the format):
One row per claim used on air or on screen: # | claim as used (same rounding and labels as the screen) | line id | source
(the brief with its date, or a URL with the date it was checked). tools/checks.py numbers fails if a number in
episode/lines.json "text" is missing here. A number that cannot be verified is not used. The rows below are the
example episode (episode 2, English 90 s cut). -->

# FACTS: DRACK News explainer #2, English 90 s cut ("Bitcoin, quantum and fear")

Every claim in the narration or on screen, with its source. Market and policy items come from the user's brief (5 Dec 2026), the
same fact sheet as episode 1 (`../btc-turun-des-2026/film/FACTS.md`). Prices are approximate ("about"), and reported items carry the
word "reported" or "estimate" on screen. Same claims and sources as the Indonesian version 2; line numbers match its script. The 90 s cut drops claim 14 (FOMC dates, line L14) and the restatement of claim 5 in L15. Historical and technical items were checked on the web on 5 Dec 2026 (URLs below).
A number that could not be verified is not used.

| # | Claim (as used) | Line | Source |
|---|---|---|---|
| 1 | Bitcoin at its lowest level since Aug 2024 (3 to 5 Dec 2026) | L01 | brief (ep. 1 FACTS #6, #8) |
| 2 | From about $50,700 (Thu 3 Dec) to about $41,400 (Sat 5 Dec) | L02 | brief (ep. 1 FACTS #6: Thu ≈ $50,700; #10: Sat ≈ $41,400 to $44,000; $41,400 is the reported low end). The Binance 24-hour low was $40,833 (`../btc-turun-des-2026/data/`), so the screen says "estimate" |
| 3 | Wed 2 Dec: NSA, CISA and the White House (ONCD) asked US national-security systems to move to quantum-resistant cryptography | L04 | brief (ep. 1 FACTS #1) |
| 4 | A large enough quantum computer could, in theory, break today's public-key cryptography (the padlock and key metaphor) | L05, L06 | NIST PQC project: "If large-scale quantum computers are ever built, they will be able to break many of the public-key cryptosystems currently in use" (https://csrc.nist.gov/projects/post-quantum-cryptography) |
| 5 | Such a machine does not exist yet; no practical attack on Bitcoin's keys has been shown | L07 | brief (ep. 1 FACTS #5) |
| 6 | Anthropic: its findings have no practical impact on systems in use today | L07 | brief (ep. 1 FACTS #3); a summary, not a quotation |
| 7 | NSA: no immediate threat | L07 | brief (ep. 1 FACTS #4); a summary |
| 8 | Selling followed: liquidations of about $3.8 billion in 24 hours (brief: $3.8 to 3.9B) | L08 | brief (ep. 1 FACTS #11); estimate, shown as "reported, estimate" |
| 9 | US spot Bitcoin ETFs: about $715 million net outflow in one day ($715.6 million in the brief) | L08 | brief (ep. 1 FACTS #7) |
| 10 | Bitcoin has changed its signature rules before: Taproot brought Schnorr signatures | L10 | The Block, "Bitcoin's long-anticipated Taproot upgrade is activated" (https://www.theblock.co/linked/124276/bitcoin-taproot-activated) |
| 11 | June 2021: miner signalling reached the 90% threshold (at least 1,815 of 2,016 blocks in one difficulty period, Speedy Trial) and Taproot locked in | L10 | The Block, 12 Jun 2021 (https://www.theblock.co/news/ecosystems/2021-06-12-taproot-bitcoins-long-in-the-making-upgrade-achieves-activation-lock-in); BIP 343 (https://bitcoin.org/bip/343/) |
| 12 | 14 Nov 2021: Taproot active at block 709,632 | L10 | Blockchain.com block 709,632 (https://www.blockchain.com/explorer/blocks/btc/709632); CNBC (https://www.cnbc.com/amp/2021/11/12/what-investors-should-know-about-the-bitcoin-taproot-upgrade.html) |
| 13 | 13 Aug 2024: NIST published the first finalized post-quantum standards, FIPS 203, 204 and 205 | L11 | NIST (https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards); NIST CSRC (https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved) |

No price predictions and no buy or sell calls. "This is 2021 again" is an analogy about an upgrade decision, not a market comparison.
