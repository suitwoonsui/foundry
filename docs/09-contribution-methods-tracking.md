# Contribution methods and tracking (by path)

This document is a **design note** for how the Foundry can tell *which kind* of contribution happened—not only *which path* someone identifies with. Paths are **identities** and earned levels are **recognition**; tracking answers operations questions: “Did they host a Space, lead a raid, ship a PR, or fund a milestone?” and supports fair advancement without turning every lane into a grind.

Related: [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md) (culture and paths), [08-path-ranks-reference.md](08-path-ranks-reference.md) (rank names), [06-backend-and-aqueduct-platform-api.md](06-backend-and-aqueduct-platform-api.md) (when this becomes productized).

---

## 1. Why this is separate from “path”

- **Path** = how someone *shows up* (Heralds, Orators, Forge, …) and how recognition is *framed*.
- **Contribution method** = the *concrete activity* (e.g. hosted X Space, co-led raid, doc review, merged PR, treasury transfer).
- One person can have **multiple methods** in one path (Orator who hosts Spaces *and* runs Discord stages) or **methods across paths** (Forge + Heralds). The ledger should store **methods and events**, then **rollup rules** decide what counts toward each path’s levels.

---

## 2. A small vocabulary

| Term | Meaning |
|------|--------|
| **Method** | A stable code for a kind of contribution (e.g. `social.raid.lead`, `voice.space.host`). Methods map to one *primary* path for UX, but can be tagged for secondary paths if needed. |
| **Event** | One occurrence: who, method, when, evidence links/ids, optional quantity (e.g. attendees estimated, duration minutes). |
| **Evidence** | URLs, platform ids, on-chain tx ids, internal ticket ids—whatever lets a human or job *re-check* the claim later. |
| **Attestation** | Who stands behind the event: **system** (API/webhook), **self** (submitted form), **peer** (co-host confirms), **steward** (mod/staff sign-off). Higher-stakes recognition should require stronger attestation tiers over time. |
| **Rollup** | Rules that aggregate events into “this period” or “lifetime” counters for **level decisions** (still human-judged at first; later policy-driven). |

Design principle: **prefer verifiable signals** (Git history, on-chain receipts) where they exist; use **evidence + steward review** for social platforms where APIs are limited or ToS-sensitive.

---

## 3. Attestation tiers (recommended default)

1. **System** — Automated source (GitHub PR merged, wallet received SUI, game telemetry with privacy gates).
2. **Self + evidence** — Contributor files an event with required fields (see §6); visible to stewards.
3. **Peer** — Second participant confirms (e.g. co-host on a Space).
4. **Steward** — Mod/staff marks verified after spot-check; this is the backstop for X/Discord-native work early on.

Advancement to **higher ranks** on social/voice paths should lean on **steward** or **system** where possible, not on self-report alone.

---

## 4. Methods and signals by path

Below: **what to track**, **typical evidence**, **how to verify**. Method codes are suggestions for a future schema—not final API names.

### The Heralds (`heralds`) — reach, raids, narrative lifts

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `social.raid.participate` | Showed up for a coordinated lift | Link to target post/thread + time window; optional screenshot | Steward batch review; channel log |
| `social.raid.lead` | Organized / called the raid | Same + “lead” named in roster or steward note | Steward |
| `social.campaign.asset` | Produced meme, thread, clip per brief | Link to published work + brief id | Steward or peer from campaign lead |
| `social.narrative.coach` | Trained others on voice/messaging | Session log, calendar, steward note | Steward |

**Raids:** X does not offer a single friendly “raid completed” API for third parties. Practical approach: a **raid log** (Discord channel or Foundry form) with a **fixed template**—target URL, UTC window, lead herald, optional participant checklist. Count **lead** vs **participant** from structured posts, not from scraping.

### The Orators (`orators`) — Spaces, AMAs, stages

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `voice.space.host` | Hosted an X Space | Space URL or id; scheduled time; title | Replay link if public; else steward was present / peer co-host |
| `voice.space.cohost` | Co-hosted | Same + host confirms or steward | Peer or steward |
| `voice.ama.run` | Ran AMA (Discord, forum, X) | Thread link + time + format | Steward |
| `voice.stage.moderate` | Moderated official stage | Event id + roster | Steward |

**X Spaces:** Treat **calendar + URL + one strong proof** as the MVP: replay URL, or steward attendance, or host/co-host mutual attestation. Automating X-specific confirmation may improve later via official tools or exports; until then, **do not depend on brittle scraping**.

### The Council (`council`) — strategy, reviews, written judgment

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `strategy.doc.review` | Substantive review on roadmap/deck/spec | Link to comment thread or PR on docs | System if Git; else steward |
| `strategy.session.notes` | Facilitated or authored decision notes | Doc link + attribution | Steward |
| `strategy.thread.synthesis` | Wove cross-team input into recommendation | Artifact link | Steward |

### The Diplomats (`diplomats`) — intros, partnerships

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `partner.intro.logged` | Warm intro with follow-up | Partner-facing ticket id (non-public) + steward flag | Steward |
| `partner.milestone.public` | Listing, integration, co-marketing shipped | Public URL (exchange, blog, changelog) | System/public page or steward |
| `partner.relationship.own` | Owns a partner track | Internal role + milestone history | Steward |

Balance **privacy** (intros are sensitive) with **recognition**—often “steward-attested milestone” without publishing counterpart names.

### The Forge (`forge`) — build and ship

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `build.pr.merge` | Merged PR to agreed repos | GitHub/GitLab API | **System** |
| `build.issue.close` | Meaningful issue resolution | Link + label policy | System or steward |
| `build.design.deliver` | Design artifact landed in repo/handoff | PR or Figma export policy | Steward or system |

This path has the strongest case for **fully automated** rollups tied to repo allowlists.

### The Vault (`vault`) — funding and runway

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `fund.wallet.transfer` | Transfer to project/funding wallet | Chain tx id, amount, token | **System** (indexer) |
| `fund.campaign.pledge` | Pledged in a structured campaign | Campaign platform or internal ledger | System or steward |

Align wallet addresses and networks with the transparent funding story in [01-core-concept-wallets-and-layout.md](01-core-concept-wallets-and-layout.md).

### The Hearth (`hearth`) — real product use

| Suggested method code | What it is | Evidence | Verification leaning |
|----------------------|------------|----------|----------------------|
| `product.session.qualifying` | Meaningful session (policy-defined) | Game/platform telemetry | **System**, privacy policy + opt-in |
| `product.milestone.onchain` | Wallet-connected milestone (e.g. first win) | On-chain or platform insignia events | System |
| `product.community.presence` | Recurring participation not reducible to one metric | Composite policy | System + steward for edge cases |

Hearth tracking must stay **consent-based**, **anti-sybil aware**, and honest about what “Visitor / Resident / Fixture” means in data terms (see product legal/privacy review before shipping).

---

## 5. Cross-cutting concerns

- **Sybil resistance:** Self-reported social events should not, alone, unlock top ranks; pair with steward review or correlated signals (e.g. known campaign roster).
- **Double counting:** One Space might generate `voice.space.host` and a related `social.raid.lead` if the same person did both—store **one event**, **multiple method tags**, or **primary method + secondary**; document the rule.
- **Disputes:** Short policy: who can override, audit log for steward actions, appeal window.
- **Retention:** How long raw evidence URLs are kept vs aggregated stats.

---

## 6. Minimal event schema (implementation-agnostic)

When you add a backend or ledger, each stored event can look like:

- **subject** — contributor identity (Discord id, wallet, or internal user id).
- **path_primary** — e.g. `orators` (for display and default rollup).
- **methods** — list of codes, e.g. `["voice.space.host"]`.
- **project_slug?** — optional: which Foundry project this contribution supported (e.g. a specific “raid push” project). If omitted, the event still counts for the path, but not toward a specific project.
- **mission_id? / campaign_id?** — optional: links the event to a specific mission/campaign instance (raid window, Space episode, build sprint).
- **occurred_at** — UTC timestamp (start; optional end/duration).
- **evidence** — list of `{ type: url | tx | platform_id, value }`.
- **attestation** — `{ tier: system | self | peer | steward, by?: id, at }`.
- **source** — `form_id`, `discord_message_id`, `github_delivery_id`, etc., for idempotency.

Idempotency matters: the same Space URL should not become five events because five people submitted it—merge or **link** submissions.

---

## 7. MVP recommendation

1. **Ship a method catalog** (this doc’s tables, versioned) and a **single submission surface** (form or Discord bot) with **required evidence fields per method**.
2. **Automate Forge and Vault** first (Git + chain).
3. **Use steward verification** for Heralds and Orators until stronger platform hooks exist.
4. **Define rollup policies per rank** in a separate “recognition policy” doc or config when you are ready to operationalize—keep human sign-off for early seasons.

---

## 8. Open questions (to decide with stewards)

- Which **repos** and **wallets** are in scope for system attestation?
- Is **peer attestation** trusted for Orators at rank 2+, or only steward?
- For Hearth, which **telemetry** is ethically and legally acceptable in each jurisdiction?
- Do you publish a **public** contributor leaderboard, or only **internal** stewards’ views?

This file should evolve as the Foundry backend and Aqueduct integrations land; cross-link from [06-backend-and-aqueduct-platform-api.md](06-backend-and-aqueduct-platform-api.md) when event ingestion is implemented.
