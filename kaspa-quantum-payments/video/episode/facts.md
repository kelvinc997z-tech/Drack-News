# Facts: DRACK News explainer #7, "Kaspa's quantum-safe vault, and what it costs payments"

Sources read on 2026-12-06:
- [R] Michael Sutton, kaspa-ots-chain repository README (primary source), https://github.com/michaelsutton/kaspa-ots-chain
  (raw README fetched from the master branch; repository last pushed 2026-12-03 per the GitHub search API)
- [H] Hokanews, "Kaspa Developer Michael Sutton Unveils Experimental Quantum-Resistant KAS Vault", 2026-12-05
  https://www.hokanews.com/2026/12/kaspa-developer-michael-sutton-unveils.html
- [A] rusty-kaspa crypto/addresses/src/lib.rs (Kaspa's node code): address versions PubKey (0, 32-byte payload),
  PubKey ECDSA (1, 33 bytes), ScriptHash (8, 32 bytes)
  https://raw.githubusercontent.com/kaspanet/rusty-kaspa/master/crypto/addresses/src/lib.rs
- [F] KaspaFAQ, "Is Kaspa quantum resistant?": "Kaspa is not quantum resistant today"
  https://kaspafaq.com/faq/about-kaspa/is-kaspa-quantum-resistant/
- [K] KIP-17, "Covenants and Improved Scripting Capabilities", status Active, updated 2026-05-31: "activated as part of the
  Toccata hard fork" https://raw.githubusercontent.com/kaspanet/kips/master/kip-0017.md
- [N] Cryptonews.net, "Kaspa Bridged USDT (kUSDT) Now Accepted for Payments Through KasperoPay Beta", 2026-12-02
  https://cryptonews.net/news/altcoins/33836827/

| # | Claim on air | Line | Source |
|---|---|---|---|
| 1 | a Kaspa core developer built a vault meant to protect KAS from quantum computers | L01 | [H] "Kaspa core developer Michael Sutton"; [R] "post-quantum vault payments" |
| 2 | this week Michael Sutton published the code, called KOC | L02 | [R] "Kaspa One-Time Signature Chain (KOC)"; repo pushed 2026-12-03; [H] 2026-12-05 |
| 3 | a standard Kaspa address contains its public key | L03 | [A] the default PubKey address carries the 32-byte public key as its payload |
| 4 | a powerful quantum computer could work out the private key and move the coins | L04 | general property of elliptic-curve keys; [F] "completely broken against a sufficiently powerful quantum computer" |
| 5 | KOC signs each payment with one-time hash chains | L05 | [R] "A signing key starts with 64 secret values. Hash each value forward 15 times"; "Those 64 short chains sign one payment" |
| 6 | each key signs once, then the vault moves to the next key | L06 | [R] "A second chain links successive keys ... A spend opens one link and installs the next guard"; [H] |
| 7 | the code says forging a payment would require breaking BLAKE3 | L07 | [R] "forging a different payment with a quantum computer would yield an attack on BLAKE3's keyed mode, collision resistance, or one-wayness" |
| 8 | each signature is 2,080 bytes | L08 | [R] "a 2,080-byte hash-based signature"; "64 chain values and a 32-byte salt" |
| 9 | the full input is about a quarter the size of an older Lamport design | L09 | [R] complete input script 8,711 B vs packed Lamport 35,842 B, "75.7% smaller" (24.3%) |
| 10 | room for 26 payments out of these vaults in an otherwise empty block | L11 | [R] "26 self-funded outgoing payments" (also 32 inbox sweeps or 14 vault-to-vault credits) |
| 11 | the vault runs on covenants; covenants let a coin set rules for how it is spent next | L12 | [R] "covenant scripts", "recreating it with the same locking script"; [K] "constrain properties of the spending transaction" |
| 12 | Kaspa added covenants this year in a hard fork called Toccata | L13 | [K] Active, updated 2026-05-31, "activated as part of the Toccata hard fork"; mainnet activation reported June 30, 2026 (search summaries of release notes, not said on air) |
| 13 | KasperoPay accepts kUSDT, a bridged dollar token, in beta | L14 | [N] "KasperoPay ... has added support for kUSDT, the bridged version of USDT on the Kaspa network. The feature is in beta." |
| 14 | shoppers can pay from four wallets | L15 | [N] "Kasware, Kaspire, Kasla and Trestly's kUSDT wallet" |
| 15 | KOC is experimental, opt-in, and has only run locally | L16 | [R] "Experimental."; "All measurements come from local execution in Rusty Kaspa's VM"; [H] "KOC is also opt-in" |
| 16 | it still needs an independent audit | L17 | [R] "still need independent audit" |

## On screen only
- "2,080 B" vs "8,711 B / 35,842 B" input sizes (S for L08/L09): [R].
- "32 inbox sweeps · 14 vault-to-vault": [R].
- "Checkout · invoice" and the four wallet names: [N].
- Michael Sutton: no freely licensed photo found (Wikimedia Commons search: none); he appears as a name card.

## Left out on purpose
- KASVERSE store and the Kasplex exploit: not about KOC or KasperoPay; would need their own reporting.
- Exact Toccata activation date and DAA score: only from secondary summaries.
- KAS price.
