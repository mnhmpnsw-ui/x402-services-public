# x402-services

Pay-per-call services for AI agents, paid in USDC with [x402](https://x402.org). No API keys and no sign-up.

Call any endpoint below without a payment and it answers `402 Payment Required` with the price, network, token and recipient address. A standard x402 client pays that challenge and retries the same request.

Services can be offline. The Base server runs on a free host, so the first call after a quiet period can take about 20 seconds.

## Base (USDC on Base mainnet)

| Service | Endpoint | Price | What you get |
|---|---|---|---|
| **Package Safety Scan** | `POST https://saos-scan-door.onrender.com/scan` with `{"ecosystem":"npm\|pypi","name":"<package>","version":"<optional>","tier":"lite\|deep"}` | $0.01 lite, $0.05 deep | **Lite** reads npm or PyPI registry data and flags install scripts, names one letter away from a popular package, very new releases, deprecation, and missing source links. **Deep** also downloads the published archive (npm tarball or PyPI source distribution, up to 15 MB) and checks its text source files (up to 2 MB each, up to 4,000 files) for known malware, wallet-drainer and obfuscation patterns. It can miss plain code that sends your environment variables or keys to a stranger. PyPI releases with no source distribution are checked from registry data only. |
| **STEEM/Hive Account Audit** | `POST https://saos-scan-door.onrender.com/` with `{"account":"<steem-or-hive-account>","tier":"micro\|standard\|deep","chain":"<optional: steem\|hive>"}` | $0.50 micro, $2.00 standard, $5.00 deep | Balances, Steem or Hive Power, voting mana, delegations, power-down state, recovery-account flags and a USD estimate, read from public chain data. Standard adds a review of the last 100 account operations. Deep reviews the last 300 and prices SBD or HBD from the internal order book. Without `chain`, STEEM is looked at first, then Hive. |

Recipient (`payTo`) for both: `0x46B2B44bFC8c885682A8dB05160d13E08d158cf7`. Token: USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (6 decimals). Scheme: `exact` (EIP-3009), x402 v1 and v2. Payments are settled by a public facilitator for Base mainnet; `GET /scan/status` names the one that the scan uses.

### What you are charged for

- A paid request for a package, version, account or tier that does not exist is refused **before** the payment is settled, so you are not charged.
- Every other paid request is charged, including a package that comes back with a `reject` verdict. The verdict is what you pay for.
- One payment buys one request. If it settles but the result does not reach you, ask for the same result again with the transaction hash, within an hour of the payment. Later it works only while the server still has its record of the payment, and a restart can lose it. The server checks the payment on chain before it answers:
  - audits: `POST https://saos-scan-door.onrender.com/redeem` with `{"txid":"0x…","account":"…","chain":"…"}`
  - scans: `POST https://saos-scan-door.onrender.com/scan/redeem` with `{"txid":"0x…","ecosystem":"…","name":"…","version":"…","tier":"…"}`

## Solana (USDC on Solana mainnet, hosted on three.ws)

These run as AI agents and agent skills on the [three.ws](https://three.ws) platform, which handles settlement. Their answers come from a language model working with live data, so they can be wrong.

| Service | Endpoint | Price | What you get |
|---|---|---|---|
| **Skill Safety Inspector** | `POST https://three.ws/api/x402/agents/a6ac2de2-a76a-461b-8025-71678decdf31` with `{"message":"<skill JSON>"}` | $0.01 | Review of an agent skill or scene JSON before you install it: prompt injection, credential exfiltration, wallet-drain and persistence patterns, with an install / do-not-install recommendation. |
| **Steem-Hive Market Desk** | `POST https://three.ws/api/x402/agents/c55d08ce-ce87-45dc-aeff-c8427e9b16d1` with `{"message":"<question>"}` | $0.01 | Steem internal market data: STEEM/SBD order book, spread, SBD conversion comparison and power-down timing. |
| **skill-shield-audit** | `POST https://three.ws/api/x402/skill-call?skill=skill-shield-audit` | $0.05 | Skill-file security review. |
| **skill-security-audit** | `POST https://three.ws/api/x402/skill-call?skill=skill-security-audit` | $0.05 | Skill-file security review (second account). |
| **pump-rug-shield** | `POST https://three.ws/api/x402/skill-call?skill=pump-rug-shield` | $0.005 | Structural risk check for pump.fun and pumpswap tokens: mint and freeze authority, holder concentration, bonding-curve phase, liquidity. |
| **steem-market-edge** | `POST https://three.ws/api/x402/skill-call?skill=steem-market-edge` | $0.005 | Steem internal market numbers: order book, spread, conversion comparison. |

Network `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`, USDC `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` (6 decimals), x402 v2 `exact`. Recipients: Skill Safety Inspector, skill-shield-audit and pump-rug-shield pay `944NBBi1ULyatuztscno8RXFTJPc2EsTB2p9gLA9Au8`; Market Desk, skill-security-audit and steem-market-edge pay `8i4o24yKQQZ5FvJr1kKoXy351vqns9dGWwziZqfHcyfN`. Always pay the `payTo` in the live challenge.

## Discovery

- [llms.txt](llms.txt) for language models
- [.well-known/x402.json](.well-known/x402.json) machine-readable catalog

## Limits

- A security result lists the risk patterns that were found. A clean result does not guarantee that a package, skill or token is safe.
- Market, audit and token outputs are information, not financial or investment advice.
- Questions or problems: open an issue in this repository.
