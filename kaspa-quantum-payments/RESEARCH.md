# Research: Kaspa, quantum safety and payments (for a possible DRACK News #7)

Read on 2026-12-06. The pages marked "read" were opened in full; the ones marked "search" are known only from search-result summaries and should be opened before anything goes on air.

## 1. The quantum story: Michael Sutton's KOC prototype (December 5, 2026)

Source: Hokanews, "Kaspa Developer Michael Sutton Unveils Experimental Quantum-Resistant KAS Vault", 2026-12-05 (read). The underlying GitHub repository was not linked on the page and was not found by search; find it before posting.

- Kaspa core developer Michael Sutton published an experimental prototype called KOC, the Kaspa One-Time Signature Chain.
- It authorizes payments with a **2,080-byte hash-based signature**. Each key signs **only once**, then the vault moves to a fresh key.
- Sutton's benchmarks put the payment signature at **about a quarter of the size** of an older hash-based design.
- Two versions: **KOC1**, the original payment vault, and **KOC2**, a receive vault.
- Public key: each value is hashed forward 15 times, and the 64 resulting endpoints are hashed together into one 32-byte key.
- Capacity in an otherwise empty Kaspa block (KOC2): **26** self-funded outgoing payments, **32** sponsored sweeps from a reusable inbox address, or **14** sponsored vault-to-vault credits.
- Ordinary wallets can send to a reusable inbox address; wallets that support covenants can deposit straight into the live vault.
- Security claim (the repository's, not an audit's): forging a different payment with a quantum computer, from an honest key that has signed at most one payment, would need an attack on the **BLAKE3** hash function.
- Status: experimental, tested only locally, **no independent audit**. **Opt-in**: existing KAS addresses work as before; users need compatible wallets.

Why it matters: Kaspa is not quantum resistant today (KaspaFAQ, read: "Kaspa is not quantum resistant today, and neither is virtually any other cryptocurrency"). Search summaries say Kaspa uses Schnorr signatures on secp256k1, and its default addresses contain the public key itself, so funded addresses expose the key (search; check).

Link to episode 6: the same idea as Bitcoin's PQSB (one-time secrets checked with hashes, opt-in, unaudited), but Kaspa can do it with covenants it gained this year, while Bitcoin needed workarounds.

## 2. The payments story

### KasperoPay accepts kUSDT (beta), reported 2026-12-02
Source: Cryptonews.net, "Kaspa Bridged USDT (kUSDT) Now Accepted for Payments Through KasperoPay Beta", 2026-12-02 (read; also on bsc.news, which refused the fetch).
- KasperoPay, a payment service built for Kaspa, added **kUSDT**, the bridged version of USDT on Kaspa. **Beta**, no date for general availability.
- Merchants can take kUSDT at checkout or send invoices.
- Customers pay from **four wallets**: Kasware, Kaspire, Kasla and Trestly's kUSDT wallet.
- Why: merchants so far took KAS, whose price moves; a dollar-pegged token lets them price in dollars.
- Context in the article: Trestly enabled kUSDT and single-sided KAS liquidity via KasPool in November; Kaspa Dollar whitepaper update set an hourly oracle rate limit; covenant apps still being tested on the TN10 testnet.

### Toccata hard fork (June 30, 2026)
Sources: search summaries of the rusty-kaspa v2.0.0 release notes, KIP-17, and a Tapbit explainer (search; open KIP-17 and the release notes before use).
- Toccata activated on Kaspa mainnet on **June 30, 2026** (DAA score 474,165,565 per Tapbit). Earlier coverage gave June 5 to 20 or May 5 targets.
- Adds **covenants** (KIP-17, extended script opcodes; KIP-20, covenant IDs) and zero-knowledge proof verification at layer 1.
- Non-backward-compatible; exchanges paused deposits and withdrawals while upgrading.
- This is what lets KOC deposit directly into a vault.

### Trust warnings (for balance)
- KASVERSE electronics store, launched 2026-12-01, takes only KAS, direct payment, no escrow; community members raised trust concerns (CaptainAltcoin, search).
- A September 2026 exploit hit Kasplex KRC-20 infrastructure (search).

## 3. Possible episode angle

"Kaspa's quantum-safe vault: what it is, and what it costs in payments." Kaspa sells itself on fast payments, and post-quantum signatures are big, so the 2,080-byte signature and the 26 / 32 / 14 payments-per-block figures are the hook. Then: opt-in, unaudited, needs wallet support; payments today (KasperoPay kUSDT beta, four wallets). Not financial advice; no price talk.

## 4. To check before scripting
- Find Sutton's KOC repository (or his post) and confirm 2,080 bytes, "a quarter of the size", 26 / 32 / 14, BLAKE3.
- Confirm the Toccata date and features from KIP-17 / the rusty-kaspa v2.0.0 release.
- Confirm Kaspa's current signature scheme and address format from Kaspa docs.
- Photo: Michael Sutton only if a freely licensed photo exists; otherwise a name card, as with Ben Fisch.

## Sources
- Hokanews, 2026-12-05: https://www.hokanews.com/2026/12/kaspa-developer-michael-sutton-unveils.html
- KaspaFAQ, "Is Kaspa quantum resistant?": https://kaspafaq.com/faq/about-kaspa/is-kaspa-quantum-resistant/
- Cryptonews.net, 2026-12-02: https://cryptonews.net/news/altcoins/33836827/
- BSC News (same story, fetch refused): https://bsc.news/news/kasperopay-kusdt-payments-kaspa-beta
- Michael Sutton, "Kaspa Covenants++ Toccata Hard-Fork Outlook": https://medium.com/@michaelsuttonil/kaspa-covenants-toccata-hard-fork-outlook-a4d81a40900c
- KIP-17: https://raw.githubusercontent.com/kaspanet/kips/master/kip-0017.md
- rusty-kaspa v2.0.0 release: https://newreleases.io/project/github/kaspanet/rusty-kaspa/release/v2.0.0
- Tapbit, "Toccata Is Live": https://www.tapbit.com/en/learn/article/kaspa-toccata-upgrade-programmability-infrastructure-20260902
- CaptainAltcoin on KASVERSE: https://captainaltcoin.com/kaspa-community-raises-serious-red-flags-over-newly-launched-kasverse-store
