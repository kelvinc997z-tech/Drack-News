# Prompt: DRACK News episode 7 (Kaspa KOC)

Reusable prompts for this episode. Prompt A rebuilds it with Claude Code in this repository, the way it was made.
Prompt B is for an AI video generator (Veo, Sora, Kling, Runway). Copy one block as is.

## A. Claude Code (full pipeline in this repo)

```text
Make DRACK News explainer #7 in English, about 85 to 90 seconds, vertical 1080x1920, in the drack-news repo.

Topic: Kaspa's quantum-safe vault and what it costs payments.
- Michael Sutton (Kaspa core developer) published KOC, the Kaspa One-Time Signature Chain.
- A standard Kaspa address contains its public key; a powerful quantum computer could derive the private key.
- KOC signs each payment with one-time hash chains; each key signs once, then the vault moves to the next key.
- The code says forging a payment would require breaking BLAKE3.
- Cost: 2,080-byte signature; full input about a quarter of an older Lamport design (8,711 B vs 35,842 B);
  26 vault payments fit in an otherwise empty block.
- Runs on covenants, added this year in the Toccata hard fork.
- Payments: KasperoPay accepts kUSDT (bridged dollar token) in beta, from four wallets.
- Experimental, opt-in, only run locally, needs an independent audit.

Research first and use primary sources: Sutton's kaspa-ots-chain README on GitHub, rusty-kaspa address code,
KIP-17, KaspaFAQ, plus news (Hokanews, Cryptonews). Write episode/facts.md with a claim table; every number on
air must be in it. Leave out anything only one weak source supports.

Build from the previous episode's folder (copy, new episode/). Script in storyteller style, antislop DURING mode:
no em dashes, no hype, no price talk, "Let us explain." after the hook, disclaimer and "Follow DRACK News." at the end.
Voice: ElevenLabs Liam, cached takes reused. Then ASR check, timeline, SFX, mix and master to -14 LUFS.

3D: all-new models for this episode (three.js primitives, shared ModelProps API, added to ModelGallery):
KAS coin with the official Kaspa logo from kaspa.org/icon.svg (shape and colour unchanged), round safe,
qubit orb, address tag with a key in its window, hash chains, key ring, byte stacks, glass block crate with
payment tiles, guide rail with a coin, payment terminal, wallet phones, approval stamp.

Motion must be interactive: objects pop in with a small overshoot, float, swell on their key word, and act on the
spoken word (safe door shuts on "protect", key drops on "once", chains light on "hash", bricks stack to "2,080",
block fills while a counter runs to 26, coin runs its rail on "rules", terminal turns green on "accepts").
One idea per shot, light and dark studios alternating, cuts at least 1.26 s apart.

People: real photo only if freely licensed and credited; otherwise a name card that says "no licensed photo".

Render, run checks (numbers, loudness, cuts, sync, safe area), review the contact sheets and fix any object
over text. Make the cover (KAS coin on the safe, headline "Kaspa's *quantum-safe* vault", pill
"Experimental · Dec 2026"), caption EN/ID, CREDITS and the antislop report. Commit and push.
```

## B. AI video generator (one 8 to 10 second hero clip)

```text
Vertical 9:16 3D motion graphic, clean studio product-render look, soft grey seamless background, soft contact
shadows, slow camera push-in. A thick silver coin with a teal circular emblem and a white letter K on its face
bounces in with a small overshoot and spins slowly. A squat matte-black safe with a round chrome door and dial
pops in below it; the coin drops into the safe and the door swings shut, its rim lighting up soft green. Above,
a dark glass sphere with three thin chrome orbit rings and glowing beads descends and pulses. Minimal, calm,
premium, no text, no people, no logos other than the coin emblem, 30 fps, smooth easing.
```

Note for B: generators may not reproduce the Kaspa logo exactly. Add the real logo afterwards, or use the
rendered video from this repo for anything that must show it correctly.
