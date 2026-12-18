# The Vault — tracking + progression (fuel runway)

This pillar covers **financial support** that funds milestones while keeping roles legible and avoiding “pay-to-influence.” It includes direct funding, liquidity, and structured campaign support—tracked transparently.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md) (culture constraints), [08-path-ranks-reference.md](08-path-ranks-reference.md).

---

## What “counts” for Vault

### Contribution methods (canonical set)

- **Project wallet funding** (on-chain transfers)
- **Campaign pledges** (structured funding rounds; if you run them)
- **Liquidity support** (if you recognize LP explicitly)
- **Runway support with clear intent** (e.g. “fund build milestone X”)

### What should *not* count

- Obscured funding (no proof), wash transfers intended to farm rank, or “donation” that attempts to buy narrative/control.

---

## Project-tied funding (default behavior)

Vault is naturally project-tied: funding typically goes to a **specific project wallet** (or campaign) and should attach to that project automatically.

Recommended rule:

- If the recipient wallet matches a known project wallet, set `project_slug` automatically.
- If funding is “general ecosystem support,” allow a non-project wallet and leave `project_slug` empty (still counts for Vault, but not a project).

This makes project pages accurate: “how much was raised” plus “who supported” (opt-in) plus “momentum timeline.”

---

## Tracking sources (MVP → later)

### MVP

- Treat chain activity as the primary truth:
  - **Index on-chain transfers** into known project wallets.
  - Store tx id, sender, amount, token, timestamp.
- If you don’t have an indexer yet:
  - Start with **self-submitted tx id** + steward verification (temporary).

### Later upgrades (optional)

- Campaign contracts/escrows with explicit campaign ids.
- Automatic LP tracking if you adopt a verifiable LP position signal.

---

## Evidence requirements (per method)

### Wallet transfer

- **Required**
  - Chain tx id
  - Recipient wallet = known project wallet
  - Amount + token
  - Sender wallet linked to Foundry profile
- **Verification**
  - System (indexer) is ideal; otherwise steward verifies tx id once.

### Campaign pledge

- **Required**
  - Campaign id + tx id / receipt id
- **Verification**
  - System or steward

---

## Verification & anti-abuse rules

- Vault must remain **non-governance** by default:
  - Funding earns recognition, not unilateral control.
- Anti-wash:
  - Detect circular flows (fund → return) and flag.
  - Prefer net contributions over raw volume.
- Transparency:
  - Publicly show funded totals per project wallet.
  - Optionally show contributor wallets if they opt-in.

---

## Progression: ranks and how to earn them

Vault ranks are fixed: **Patron → Steward → Cornerstone**.

These should be **impact + consistency** oriented, not pure “biggest wallet wins.”

### Patron (Rank 1)

Earned by funding a project with clear intent.

- **Sublevels**
  - **Patron I**: First verified support to a project wallet/campaign.
  - **Patron II**: Repeat support across time (not a single spike).
  - **Patron III**: Funds a specific milestone push with clear intent.
- **Suggested requirements**
  - At least 1 verified contribution to a project wallet/campaign
  - Optional minimum threshold per season (small is fine)

### Steward (Rank 2)

Earned by consistent support and transparency.

- **Sublevels**
  - **Steward I**: Consistent seasonal support with clean provenance.
  - **Steward II**: Opt-in transparency (label) or steward-attested identity.
  - **Steward III**: Supports multiple milestones without attempting to steer unfairly.
- **Suggested requirements**
  - Multiple contributions across time (e.g. monthly/seasonal)
  - Opt-in transparency (public wallet label) OR steward-attested identity
  - No flagged wash behavior

### Cornerstone (Rank 3)

Earned by anchoring bigger pushes with plain alignment.

- **Sublevels**
  - **Cornerstone I**: Anchors major pushes with disciplined behavior.
  - **Cornerstone II**: Enables long-run runway (repeat support; anti-wash clean).
  - **Cornerstone III**: Sets the cultural standard for funding without control.
- **Suggested requirements**
  - Funds one or more milestone-level pushes (campaign or project)
  - Demonstrates “support with accountability” (clear intent statements, no pressure tactics)
  - Often paired with other pillars (e.g. Forge + Vault), but not required

---

## Recommended “mission board” cards (website UX)

- **Fund a Project Wallet** (auto-detect tx; show progress to tiers)
- **Back a Milestone Campaign** (campaign id + progress bar)
- **Provide Liquidity** (only if verifiable; otherwise keep out until it is)

---

## Metrics to display publicly (aligned with culture)

- Total funded per project wallet (public)
- “Reliability” (consistency over seasons)
- Optional: opt-in contributor labels (not forced)

