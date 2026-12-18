# Foundry projects — project document (model, lifecycle, value, prestige integration)

This is the **Project Document** for the Foundry: a full breakdown of how projects work, how they provide value, and how they connect to the **prestige system** (paths + ranks).

The Foundry’s premise is simple:

- **Projects** are the unit of intent.
- **Per-project wallets** are the unit of funding transparency.
- **Missions/campaigns** are the unit of execution.
- **Event ledger entries** are the unit of proof (and the basis for recognition and compensation).

---

## 1) What is a “project” in the Foundry?

A Foundry project is any initiative that can be:

- described with a clear goal and scope
- funded transparently
- executed through discrete missions/campaigns
- tracked through evidence-backed contribution events

Projects can be products (apps/games), tooling, research spikes, content/media, partnerships, marketing pushes, or operational initiatives.

Projects exist to answer two questions:

- **Outcome**: What will exist in the world when this is done?
- **Participation**: How can a person help—and have that help counted fairly?

---

## 2) The project page (product surface)

Each project page should stand alone and explain:

- **Goal statement** (one sentence, plain language)
- **Problem & approach** (why it matters and what you’ll do)
- **Status** (where it is in its lifecycle)
- **Milestones** (what “done” looks like, staged)
- **Funding** (target + current wallet balance + transaction transparency)
- **Missions board** (how to participate right now)
- **Recognition** (who contributed—by path, not as a single global ladder)
- **Updates** (weekly notes / recaps tied to missions)

Design constraint:

> The project page should make “momentum” visible without turning the system into a popularity contest.

The project page is the user-facing “contract” for a single project, but the **rules that power it** live in this document: what counts as proof, what roles do, how missions are verified, and how recognition becomes prestige.

---

## 3) Per-project wallets (funding transparency)

Default behavior:

- Each project has its own **Sui wallet**.
- Funding transfers to that wallet are the primary source of truth for:
  - **funding totals**
  - **runway**
  - **Vault path recognition**

Recommended rules:

- If the recipient wallet matches a known project wallet, funding is **automatically project-tied**.
- Optional: allow a “general support” wallet that is not project-tied (still counts for Vault, but doesn’t inflate a specific project’s progress).

Transparency principle:

- The wallet address (or explorer link) is public.
- Showing donor identity is **opt-in** (wallet labels are optional).

---

## 4) Missions and campaigns (execution units)

Projects move through missions. A mission is a discrete “thing to do” that can be completed, verified, and credited.

Examples by path:

- **Heralds**: a raid window (start/end, targets, recap) + campaign assets shipped
- **Orators**: a Space episode (title, link, roster, recap)
- **Forge**: a build sprint (issues, PRs, release tag)
- **Diplomats**: an outreach track with steward-attested milestones (privacy-aware)
- **Council**: a review cycle (doc/spec review artifacts, synthesis deliverable)
- **Vault**: a milestone funding push (target, window, wallet receipts)
- **Hearth**: onboarding and meaningful usage milestones (consent-based)

Missions do two jobs simultaneously:

- advance a project toward a milestone (project momentum)
- create verifiable events that advance a person’s prestige on one or more paths (player prestige)

---

## 4.0) Mission spec (living)

This section is a **living component**. It defines the canonical “mission” shape for the Foundry and will evolve as the product and backend harden. The goal is to keep missions:

- **legible** (users immediately understand what to do)
- **verifiable** (proof can be checked later)
- **rewardable** (prestige + optional tokens can be distributed fairly)
- **project-tied** (missions advance the project’s milestones)

### 4.0.1 Mission card: required fields (minimum viable)

Every mission should have:

- **mission_id**: unique id
- **project_slug**: which project it belongs to
- **title**: short and scannable
- **path_primary**: one of `heralds | orators | council | diplomats | forge | vault | hearth`
- **summary**: “what success looks like” in 2–3 lines
- **status**: `draft | open | in_review | accepted | rejected | closed`
- **window**: start/end timestamps (or “evergreen” + cadence)
- **submission_requirements**: what must be provided (evidence types, formats)
- **verification**: required attestation tier (`system | steward | peer | self+evidence`) and who can verify
- **acceptance_criteria**: concrete checks (“must be on-brief,” “must be merged,” “must be inside window”)
- **limits** (optional but recommended): caps/cooldowns, unique-per-user rules, duplicate rules
- **links**: brief/spec, target URLs, repo/issue list, or other mission context

### 4.0.2 Evidence and attestation (how a submission becomes credit)

A mission defines what counts as proof. A submission should include:

- **contributor identity** (linked wallet/handle as required by the path)
- **evidence** (URL, tx id, PR link, artifact link, etc.)
- **timestamp** (or derived from the evidence)
- **mission_id + project_slug** (for deterministic tying)

Attestation guidance:

- **Forge / Vault**: prefer **system** (Git merges, chain receipts).
- **Heralds / Orators**: usually **steward** early (social platforms are noisy).
- **Diplomats**: generally **steward** with privacy-aware evidence (often not public).
- **Council**: steward or system if reviews live in repos/docs-as-code.
- **Hearth**: system only if consent-based and privacy-safe; otherwise steward for edge cases.

### 4.0.3 Rewards: prestige-only vs prestige + tokens

Every mission must declare its reward mode:

- **prestige_only**: awards path credit when accepted; no token payout.
- **prestige_plus_tokens**: awards path credit + token compensation when accepted.

If `prestige_plus_tokens`, the mission must also declare:

- **mission_budget**: token amount (or band) allocated to this mission
- **payout_policy**: how accepted contributions split the budget (equal split, weighted, tiered)
- **payout_timing**: on accept / on mission close / on milestone close
- **dispute_window**: how long disputes can be raised before payout finalizes

Design note:

> **Tokens are per-mission by default** to keep incentives bounded and auditable. High-paying missions require stronger verification.

### 4.0.4 Acceptance and dispute handling (operational integrity)

Missions should be explicit about:

- **who can accept**: system, mission lead, steward (and when each applies)
- **what gets rejected**: duplicates, off-brief work, out-of-window evidence, policy violations
- **appeals**: where disputes are filed, who decides, and that decisions are logged

Suggested workflow:

- `open` → submissions land as `in_review`
- accepted submissions create or update **events** with final attestation
- mission can be `closed` when the window ends or criteria are met

### 4.0.5 Path-specific mission templates (starting set)

These are starting patterns for mission authors; expand over time.

- **Heralds**
  - Raid Window (timeboxed, target URLs, brief, recap required)
  - Campaign Asset (brief id, quality gate)
- **Orators**
  - Space Episode (URL/id, roster, recap, optional attendance estimate)
- **Forge**
  - Issue/PR batch (allowlisted repos, labels, merge required)
- **Vault**
  - Milestone funding push (wallet receipts, optional donor incentive unlock)

---

## 4.1) Value distribution philosophy (hybrid templates by project)

Because Foundry projects vary (games, tools, infra, marketing, content), **value distribution should be hybrid**: each project selects a standardized **distribution template** at launch so donors and contributors know what they’re opting into.

This keeps the Foundry consistent while allowing different project types to behave differently.

### Core rule

> **Contributors can earn both prestige and tokens.** Donors can earn incentives (early access, items, unlocks, and future perk types), without converting funding into unilateral control.

### Distribution templates (recommended set)

Keep the number of templates small (2–4). Each template defines how incoming value is allocated.

**Template A — Runway-heavy**

- **Purpose**: maximize project runway (contractors, infra, audits, paid media).
- **Contributor tokens**: smaller, selective (targeted bounties, milestone bonuses).
- **When to use**: infra/ops-heavy projects, early-stage credibility, high cash-cost work.
- **Risks**: harder to recruit execution at speed if compensation feels too thin.

**Template B — Balanced**

- **Purpose**: fund the project and reliably compensate verified execution.
- **Contributor tokens**: meaningful, policy-driven, tied to verified mission completion.
- **When to use**: most product/tool projects with clear deliverables.
- **Risks**: requires solid verification + dispute handling to avoid credit conflict.

**Template C — Execution-heavy**

- **Purpose**: maximize throughput by routing a significant share to verified contributors.
- **Contributor tokens**: strong; mission-based distribution is central.
- **When to use**: time-sensitive campaigns, growth pushes, “task marketplace” style work.
- **Risks**: highest sybil/farming pressure; must be steward/system-verified for top payouts.

### What each project must declare (operational fields)

Every project must declare:

- **template_id**: `runway_heavy | balanced | execution_heavy` (or your final naming)
- **compensation_policy**: how tokens are distributed to contributors (**per-mission**), including eligibility and timing
- **donor_incentives_policy**: what donors can receive and how it unlocks
- **non_governance_constraint**: explicit statement that funding earns recognition, not unilateral control
- **verification_requirements**: which methods require steward vs system attestation for compensation eligibility

Recommended minimum fields for `compensation_policy` (per mission):

- **payout_unit**: `mission` (default for the Foundry)
- **mission_budget**: token amount (or budget band) allocated to that mission
- **eligibility**: required evidence + attestation tier (and any cooldown/caps)
- **scoring/weights**: how contributions within the mission are weighted (if not equal split)
- **acceptance**: who marks a mission contribution “accepted” (steward/mission lead/system)
- **payout_timing**: on accept / on mission close / on milestone close
- **dispute_window**: how long contributors can appeal credit before payout finalizes

### Where templates show up in the UI

- On the project page near the funding module: “Distribution: Balanced (execution earns + runway).”
- On donation CTAs: a short “what happens to funds” summary.
- On the mission board: whether a mission is prestige-only or prestige+token eligible.

---

## 5) Project lifecycle and statuses

Recommended lifecycle (simple and legible):

- **Ideation**: concept is being formed; scope is draft
- **In Review**: steward/core team decides if it becomes an official Foundry project
- **Funding Open**: wallet is live; funding targets are published (if applicable)
- **Building**: active execution (missions running)
- **Paused**: temporarily halted; reasons and next check-in published
- **Complete**: delivered; post-mortem and outcomes published

Optional “meta” flags:

- **Evergreen** (ongoing program like a weekly show)
- **Seasonal** (bounded by a season/epoch)

---

## 6) Roles: keep governance light, keep execution clear

The Foundry is designed to avoid “pay-to-influence.” Projects need roles for execution, not a heavy voting bureaucracy.

Recommended project roles:

- **Project lead**: owns scope, milestones, and what “done” means
- **Steward(s)**: verification + quality gating + dispute resolution for events
- **Mission leads**: own specific mission streams (e.g., raid lead, release captain)
- **Contributors**: execute missions; earn prestige and (if applicable) compensation

Policy constraint:

> A donor can be a steward or lead only by *earned trust and assignment*, not by donation size.

---

## 7) How project activity becomes “proof” (event ledger)

The Foundry tracks contributions as **events** (who/what/when/evidence/attestation), optionally tied to:

- a **project** (`project_slug`)
- a **mission/campaign instance** (`mission_id` / `campaign_id`)

Attestation tiers (recommended):

- **System**: strongest (chain receipts, Git merge events, allowlisted telemetry)
- **Self + evidence**: acceptable for low ranks / early stages
- **Peer**: useful for co-host/co-lead confirmation
- **Steward**: backstop for social and relationship work; required for higher ranks where automation is weak

Outcome:

- prestige remains credible (not just self-claims)
- project contribution lists remain defensible (audit-able)

### 7.1 Required event fields (operational)

At minimum, every credited event should carry:

- **who**: a wallet / identity handle (privacy-aware)
- **what**: method type + short description
- **where**: project id + (optional) mission/campaign id
- **when**: timestamp window
- **evidence**: links, chain receipts, artifacts
- **attestation**: system/self/peer/steward
- **path credit**: which path(s) the event advances (and at what weight)

This prevents “projects” from becoming just a blog feed; it makes them a *creditable* unit of execution.

---

## 8) How projects “provide value” to users

Projects provide value through two linked outcomes:

- **Shipped outcomes**: products, tools, content, campaigns, integrations.
- **Prestige outcomes**: durable, evidence-backed recognition for participants.

Users receive value depending on how they engage:

- **Contributors (execution)**: earn prestige, and may earn compensation from a project’s donation pool (policy-defined).
- **Donors (fuel)**: earn Vault prestige and may receive incentives (project-defined; TBD globally).
- **Users (Hearth)**: earn player prestige for real adoption and return behavior; this is recognition for “living in the product,” not for paying or grinding.

### 8.1 Value loops (why the system stays healthy)

A project should create at least one “tight loop” where:

- **funding** enables missions (Vault)
- **missions** produce shipped outcomes (Forge + Council + Diplomats + Heralds + Orators)
- **shipping** creates product usage (Hearth)
- **usage + proofs** attract more participants and funding (Hearth → Vault)

Prestige is the public representation of this loop: it makes work legible and repeatable across projects without forcing a single global ladder.

---

## 9) Donations, compensation, and incentives (policy-level)

This section defines the project’s **value flow**. For each project, the exact mechanics should be explicit on the project page via its chosen distribution template and policies.

### 9.1 Donation flow (Vault)

- Donors fund a project wallet.
- Funding is transparently visible and counts toward the **Vault** path.

### 9.2 Contributor compensation (execution earns)

Those who participate in executing the project can earn **both**:

- **Prestige** (path ranks, earned via verified events)
- **Tokens** (compensation, distributed by project policy)

Compensation is **per-mission by default** (mission-based budgets/bounties). It is tied to **verified, project-tied events**. “Work happened” and “work counted” must be defensible.

Recommended policy framing:

- Eligibility requires **verified, project-tied events**.
- Distributions are governed by a **published project policy** (weights by method/mission, steward sign-off, and an appeals process).
- Missions must declare whether they are **prestige-only** or **prestige + token eligible**, and the **mission budget** if token-eligible.

### 9.4 How projects connect to prestige (paths + ranks)

Projects are the unit of **where** work happens; paths are the unit of **how** work is recognized.

- A project’s missions are tagged with one or more **paths** (Forge, Heralds, Orators, Council, Diplomats, Vault, Hearth).
- Completing a mission generates one or more **events**.
- Events award **path-specific credit** (not “global XP”) which advances a person’s **rank** on that path.

Design rule:

> **Prestige accrues by path**, inside and across projects, using evidence-backed events. Projects never invent their own incompatible ranking systems.

Practical implication for the UI:

- A project page shows contributor lists and recent events **grouped by path** (e.g., Forge contributors vs Heralds contributors), not a single “top contributors” list.
- A person’s profile shows their prestige **by path**, and which projects produced the evidence that earned it.

### 9.3 Donor incentives (fuel earns)

Donors may receive incentives. The incentive kinds are early access, items and
unlocks, identity perks, and project-defined types.

**Model:** [20-rewards-and-incentives.md](20-rewards-and-incentives.md). A donor
incentive is a reference to a registered catalog entry, not free text. A tier
lists catalog entries, and each entry has a family (access, item, consumable,
price, recognition), a holding, a representation, an issuer and its terms. The
issuer registers what it can deliver, the Foundry curates the families and
displays the catalog, and a project selects from it.

Projects choose which entries apply to their tiers, and how they unlock, via
`donor_incentives_policy`. They cannot author a perk that no issuer registered.

Cultural constraint:

- incentives must not convert donations into unilateral control over scope, messaging, or staffing.
- a reward changes what you get, not what gets decided. No catalog entry may carry a decision right.
- path ranks are earned and are never purchasable. A tier may grant a project-scoped marker, never a rank.

---

## 10) What to show publicly (metrics that motivate without corrupting)

Recommended public project metrics:

- funding raised vs target (and wallet link)
- missions completed (count + recent recaps)
- “momentum feed” of verified events (curated)
- shipped artifacts (releases, PRs, assets, episodes)

Recommended public contributor metrics (by path):

- credible counts (merged PRs, verified funding events, approved raid participation)
- reliability indicators (approval rates, consistency over time)

Avoid:

- raw spam-volume leaderboards
- global “rank ladder” across different paths

---

## 11) Cross-links

- Paths and culture: [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md)
- Rank names: [08-path-ranks-reference.md](08-path-ranks-reference.md)
- Methods, evidence, attestation: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md)
- Path-specific project tie-ins:
  - Heralds: [10-pillars-tracking-heralds.md](10-pillars-tracking-heralds.md)
  - Forge: [14-pillars-tracking-forge.md](14-pillars-tracking-forge.md)
  - Vault: [15-pillars-tracking-vault.md](15-pillars-tracking-vault.md)

