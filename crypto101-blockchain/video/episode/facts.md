# Facts: DRACK News daily #10, Crypto 101 #1, "What is a blockchain"

Evergreen explainer. Sources read on 2026-12-09:
- [WB] Wikipedia, "Blockchain" https://en.wikipedia.org/wiki/Blockchain
- [WBTC] Wikipedia, "Bitcoin" https://en.wikipedia.org/wiki/Bitcoin
(bitcoin.org and developer.bitcoin.org, the primary sources, are not reachable from this environment.)

| # | Claim on air | Line | Source |
|---|---|---|---|
| 1 | a blockchain is a shared record book kept by many computers | L02 | [WB] "a decentralized, distributed, and often public, digital ledger consisting of records called blocks that are used to record transactions across many computers"; [WBTC] "Each node maintains a copy of the blockchain" |
| 2 | new records are packed into blocks | L03 | [WB] "Each block contains a cryptographic hash of the previous block, a timestamp, and transaction data" |
| 3 | on Bitcoin a new block arrives about every 10 minutes | L03 | [WBTC] "A new block is created every 10 minutes on average" |
| 4 | each block carries a fingerprint (hash) of the block before it, linking a chain | L04 | [WB] "Each block contains a cryptographic hash of the previous block"; "securely linked together via cryptographic hashes" |
| 5 | changing an old record breaks every block after it | L05 | [WB] "any involved block cannot be altered retroactively, without the alteration of all subsequent blocks" |
| 6 | the other computers check and reject the change | L06 | [WB] "cannot be changed retroactively without altering all subsequent blocks and obtaining network consensus to accept these changes"; [WBTC] "Nodes validate and broadcast transactions" |
| 7 | no one company in charge | L07 | [WBTC] "updating the blockchain across all nodes without central oversight" |
| 8 | Bitcoin's chain since January 2009 | L08 | [WBTC] infobox "Ledger start 3 January 2009" |

"Fingerprint" is the plain-English word for a cryptographic hash; the caption says so.

Left out: proof of work and mining (next Crypto 101), the 51% attack nuance, prices.
