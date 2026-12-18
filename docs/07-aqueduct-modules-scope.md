# Community Foundry: Aqueduct modules vs current scope

This document ties **what the Foundry app has today** (code + Phase 1 product intent) to **Aqueduct Platform modules** so you know what to plan for in the backend and API integration.

The canonical platform module list in this repo is summarized in `apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md` (platform module map paragraph).

---

## 1. What exists in the repo today

| Area | Status |
|------|--------|
| **Frontend** (`apps/foundry/frontend`) | Next.js site: project hub (filters, search, cards), project detail `/p/[slug]`, paths, titles, updates, about. |
| **Data** | Static/mock: `lib/projects.ts`: funding targets, raised amounts, tiers, milestones, wallet *labels* (strings only). `raisedSui` is a hardcoded literal, not a chain read. |
| **Backend** (`apps/foundry/backend`) | Next.js API routes on port 3002. Calls the platform through `lib/services/platform/platform-config-client.ts`, with a browser-safe proxy in `frontend/app/api/config/route.ts`. |
| **On-chain / wallets** | **Not integrated.** The backend holds only a legacy corridor cap pair: no `AppObject`, no executor cap, no module roots. Every write path is blocked until the app is onboarded into the SuiTwo object graph. |

**Conclusion for “so far”:** the Foundry is one platform call away from real integration, not zero. Estuary (wallet connect config) already works. The next step is the object-graph onboard, then **Sonar** for per-project treasury balances, because that is what makes the "zero black box funding" promise true rather than mocked.

---

## 2. Module map: Foundry intent → Aqueduct modules

Below, “product intent” comes from the Foundry docs (`01-core-concept…`, `02-pillars…`, `05-phase-1…`) and from tier/perk language already in `lib/projects.ts` (badges, NFTs, discounts, soulbound “later”).

| Foundry capability (current or planned) | Aqueduct module(s) | Typical platform surface | Notes |
|----------------------------------------|---------------------|---------------------------|--------|
| Remote config: tiers copy, feature flags, which categories are live | **Helm** | `GET/POST/DELETE /api/helm` | Low effort; no chain. Admin writes need `HELM_RUNTIME_CONFIG_OBJECT_ID_*` plus the admin cap. |
| **Advancement / tier / label** rules stored on-chain per app (badges, rank thresholds, discount keys: key–value map) | **Insignia** | `GET /api/insignia`, `GET /api/insignia/[address]`, `/api/insignia/v2/config-status` | Complements **Helm** when config should live in the chart **Insignia** registry. Admin writes need the app executor cap plus `INSIGNIA_CONFIG_OBJECT_ID_*`. The per-player status root is `INSIGNIA_STATUS_ROOT_OBJECT_ID_*` or `AppObject.insignia_object_id`. See `Aqueduct Platform/backend/app/api/insignia/route.ts`. |
| Show real **per-project wallet** balance / activity for transparency | **Sonar** (via platform) | `POST /api/sonar`, `POST /api/sonar/batch`, `POST /api/sonar/balance/[address]` | Platform performs chain reads; Foundry backend should not talk to RPC directly for this if you follow the shooter pattern. Needs no module root, only the corridor cap and API key, so it is the cheapest read to add. |
| **Donate / purchase** perks as defined SKUs (store flow) | **Terminal**, **Provisions**, **Stockroom** | `GET /api/provisions/catalog`, `GET /api/stockroom/catalog/v2`, `GET /api/stockroom/offers`, `POST /api/terminal/purchase` | Aligns with “contribution tier → perk” if modeled as catalog items. |
| Build & submit **signed** transactions from the browser or server | **Channel** | `POST /api/channel/batch`, `POST /api/channel/execute`, `POST /api/channel/estimate` | Platform builds bytes; user or app wallet signs; execute submits. |
| **Badge / soulbound NFT** perks for supporters | **Shipyard** | `GET /api/shipyard/has-badge`, `POST /api/shipyard/mint`, `POST /api/shipyard/upgrade` | Matches tier copy (“Dynamic badge NFT”, “soulbound marker”). Mint needs the app executor cap plus `SHIPYARD_COLLECTION_ROOT_OBJECT_ID_*`. |
| **Distribute** rewards after milestones or funding thresholds | **Sustain** (+ often **Glacier** for vault-style flows) | `POST /api/sustain/v2/evaluate`, `POST /api/sustain/v2/claim`, `GET /api/sustain/v2/claimed`, `POST /api/sustain/build-distribute` | Needed when fulfillment is automated on-chain, not manual. The milestone registry is `SUSTAIN_MILESTONES_REGISTRY_OBJECT_ID_*`. |
| **Vault**-style funding path (per pillar/path docs) | **Glacier** | `GET /api/glacier/vaults`, `POST /api/glacier/[vaultId]/add`, `POST /api/glacier/[vaultId]/release-distribute` | Use if product chooses pooled/vault mechanics vs direct wallet addresses only. |
| **Consumables** (credits, tickets, or other spend-down entitlements managed in-platform) | **Reservoir** | `GET /api/reservoir/holdings/[address]`, `POST /api/reservoir/balance/consume`, `POST /api/reservoir/craft` | **Reservoir** is a **consumables repository**: balances that are **held and consumed** through platform APIs (consume-credit, verify-tickets, merge, etc.). The shooter’s **game-pass / play credits** are the primary example in this repo, not user wallet coin balances, and not a substitute for reading SUI in a project treasury address (use **Sonar** for that). Foundry would use Reservoir only if it introduces a similar consumable model, and only for the ideas in **§3** that survive the product vision. |
| Contributor **stats** or leaderboard surfaces | **Hydroscope** | `GET /api/hydroscope/[address]`, `GET /api/hydroscope/leaderboard` | Optional; fits “recognition” narrative. The shared-scope read is what the Hearth path needs. |
| Structured **events** (e.g. competitive or scored community programs) | **Station**, **Regatta** | `/api/station`, `/api/station/[id]`, `/api/station/[id]/entries`, `/api/regatta/*` | Optional for Foundry unless you run regatta-like programs. See **§4**. |
| **Definitions** driving dynamic UI (large blobs, keyed config) | **Aquifer** | `GET /api/aquifer/definitions`, `GET /api/aquifer/definitions/[key]` | Optional; Helm often enough early. |
| **Claims** (user-claimed entitlements) | **Anchor** | `POST /api/anchor/sessions`, `GET /api/anchor/claims`, `POST /api/anchor/verify` | If perks are claim-based rather than instant mint/store only. |
| **Pricing** (fees, SUI↔display conversion) | **Gauge** | `GET /api/gauge` | If you show fiat hints or need platform fee alignment. |
| **Audit / compliance trail** | **Beacon** | `GET /api/beacon/events`, `/api/beacon/subscriptions`, `/api/beacon/dispatch`, `/api/beacon/deliveries` | **Beacon, not Logbook.** Logbook is *not started* on the platform; see `Aqueduct Platform/docs/decisions/PLATFORM_STATUS_AND_ROADMAP.md`. Beacon is implemented and stable. |

The paths above were read from the platform source on 2026-11-04. The pre-Greenfield paths that used to sit in this table (`/api/app-config`, `/api/nfts/*`, `/api/stats/*`, `/api/store/*`) are no longer top-level platform routes. That functionality now lives at `/api/helm`, `/api/shipyard/*`, `/api/hydroscope/*`, and `/api/terminal/*` with `/api/stockroom/*` and `/api/provisions/*`.

The full vision-to-module mapping, including what the platform must **not** own, is in [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md).

---

## 3. Reservoir consumables in Foundry: idea backlog

**Purpose:** brainstorm **where a consumables repository** (balances you **increment** when someone earns or buys, and **decrement** when they use something) could strengthen Foundry, without committing to build any of it. **Trim later.** Many items can instead be one-shot mints, flags in Helm, or plain chain transfers.

**Filter applied 2026-11-04:** ideas that would make *recognition* purchasable, or that would let money buy influence, were moved to **§3.10**. They are not deleted, but they are not active backlog. The Foundry’s vision states that recognition is earned and not purchased, and that funders do not get more governance power. Anything that sells ranking, votes, or visibility walks straight into that.

**Not consumables:** displaying SUI in a treasury address, generic coin balances in a user’s wallet, or permanent soulbound “you have it” state (those lean **Sonar**, **Shipyard**, **Helm**, **Anchor**, etc.).

### 3.1 Tiers, perks, and project detail (closest to current mock tiers)

- **Playtest / build access**: N sessions or N downloads per supporter; each launch consumes one credit (ties to “Closed build access”, “Playtester” tiers).
- **AMA / Q&A priority**: queue skips or guaranteed questions; consume per use (“Priority AMA questions”).
- **Whitelist / allowlist entries**: N guaranteed mint or drop slots; consume when claiming (“Whitelist-first drops”).
- **Early recap / insider links**: N-time access keys or time-boxed “peek” credits (“Early recap links”).
- **Contributor spotlight / title slots**: rotating title: consume to activate a week in the spotlight, or N shout-outs (“Title in contributor spotlight”).
- **Office hours or 1:1 blocks**: bookable slots backed by consumable tokens issued to patrons.
- **Feedback or design-review tokens**: submit N structured reviews per quarter.
- **Cosmetic or name-in-credits redemptions**: spend credits to trigger a one-time on-chain or off-chain fulfillment workflow.
- **Patch-notes / changelog “insider” digest**: N issues unlocked per credit pack.

### 3.2 Hub-wide, discovery, and community programs

- **Cross-promo between projects**: “Foundry credits” earned on project A redeemable for a perk on project B (ecosystem glue).
- **Season or quarterly battle pass**: bundle of small consumables across several projects (heavy product, but Reservoir-friendly).

### 3.3 Funding mechanics and treasury-adjacent (still not “wallet balance display”)

- **Matching pool draws**: each eligible donation mints or credits a match token; matcher’s pool consumes when applied.
- **Milestone unlock keys**: when a funding bar hits a threshold, supporters with unused “milestone keys” can consume to unlock a perk wave.
- **Stretch-goal triggers**: consumable “pledge amplifiers” that count toward a goal only when spent during a window.
- **Refund / rollover credits**: if a project cancels, supporters receive consumable credits redeemable only on other Foundry projects.
- **Recurring supporter stamps**: monthly patronage grants a consumable stamp; N stamps unlock a tier bump or merch code.

### 3.4 Paths, pillars, and recognition (Seven Pillars / paths narrative)

- **Path progression chits**: generic “I showed up” consumables convertible at thresholds into titles or Discord roles (fulfillment may be off-platform).
- **Herald / Council / Orator-style ceremony tokens**: consume to nominate, second, or schedule a recognition moment.
- **Vault-path participation**: consumable receipts for deposits or vault actions that later unlock perks (pairs with **Glacier** for the on-chain vault side).

### 3.5 Events, Spaces, and community programs

- **Event RSVP or attendance proofs**: attendance mints a consumable; spend at merch table or for recording access.
- **AMA series season pass**: one consumable pool for a run of Spaces (enter N events).
- **Workshop or hackathon**: consume for mentor slot, judging credit, or submission upload.
- **IRL / conference**: redeem consumables for swag pickup codes or side-event entry.

### 3.6 Content, media, and drops

- **Art / music drop windows**: entry pass consumable per wave or per edition.
- **Bonus episode / deep-dive unlock**: N credits for premium posts or files.
- **License or API trial extensions**: developer tools projects issue time-boxed consumable extensions.

### 3.7 Partners, listings, and B2B-style rows (from category list)

- **DEX / CEX listing review tokens**: partner spends consumable to enter review queue (governance + transparency rules separate).
- **Integration spike credits**: N hours of eng review consumable by partners.
- **Co-marketing slots**: consumable for joint tweet/Live slot booking.

### 3.8 Fairness, limits, and abuse resistance

- **Human-verification or invite quotas**: consumable invites that refill slowly (sybil friction, not a silver bullet).
- **Appeal or dispute tokens**: limited consumables to escalate a moderation or listing dispute.

### 3.9 How this pairs with other modules

| Pattern | Often pairs with |
|--------|------------------|
| User **buys** a pack of N uses | **Terminal** / **Provisions** (SKU) → credits **Reservoir** |
| User **earns** N uses from a milestone | **Sustain** / **Glacier** / custom backend → **Reservoir** |
| User **spends** one use at click time | **Reservoir** `consume` / verify flows; may trigger **Channel** tx afterward |
| Permanent proof of support | **Shipyard** / **Anchor** / on-chain NFT, not always a consumable |

### 3.10 Quarantined: ideas that conflict with the product vision

Moved out of the active backlog on 2026-11-04. These are not bad ideas in isolation. They are the exact mechanics the Foundry vision names as the thing to avoid, so they are parked here with their reasoning preserved. They should only return through an explicit product decision that changes the vision itself.

| Quarantined idea | Why it conflicts | What to do instead |
|---|---|---|
| Roadmap / milestone votes, spend-down voting tokens per funding round | Recognition is **earned, not voted on**, and funders get no extra governance power. Selling votes turns funding into leverage | Keep milestones as *progress disclosure*, not as a ballot. Recognition levels are set by the team when the criteria are met |
| Recognition budget, community managers issue N kudos credits | Makes recognition *issued* rather than *earned*, and then lets those credits buy perks. That is purchase wearing recognition’s clothes | Team grants path status directly through **Insignia** when criteria are met. If kudos are wanted, keep them as a thank-you with no path effect |
| Trending / impact signal boosts, consumable signal that nudges sort weight | Sorts become purchasable. Whatever cap you set, the top slot is still for sale | Sort by contribution recency, raised amount, and editorial curation. If a boost is ever needed, make it a clearly-labelled slot that cannot outrank earned signals |
| Project boost / featuring credits | Pay-to-visibility. It breaks the “support what you truly believe in” premise and lets treasuries buy their way past community curation | Curated placements, decided by the community team and disclosed in the update log |
| Category takeover or tag highlight | The same problem as a project boost, one level up | Time-boxed editorial campaigns, not sold inventory |
| Soft rate limits, expensive actions cost consumables for verified supporters | Makes participation a paid activity, which contradicts the Hearth path and the idea that showing up is itself the contribution | Rate limit everyone equally and fund capacity instead of metering access |

The rule underneath all six: **sell perks, grant recognition.** A supporter can buy a badge, a session pass, or a t-shirt. They cannot buy a higher path level, a louder voice, or a better sort position. Those are granted when the criteria are met, and they are not for sale at any price.

---

## 4. Modules unlikely to matter at Foundry launch

| Module | Why defer |
|--------|-----------|
| **Regatta** / heavy **Station** | Unless Foundry runs scored tournaments or formal events through the same machinery as the shooter. Station is separable: the app can be onboarded without it and the registry created later through `POST /api/harbor-master/object-graph/v2/bootstrap-station`. |
| **Reservoir** | Unless an idea in **§3** ships. Transparency for “how much SUI is in a project wallet” is **Sonar**, not Reservoir. |
| **Hydroscope** | Until you expose global stats or leaderboards for supporters. The shared-scope read is the exception: it is what the Hearth path needs. |
| **Glacier** | Until the per-project treasury custody question is answered. Vaults are runtime-created, so they are not an onboard blocker either way. |
| **Logbook** | Not an option. It is not started on the platform. Use **Beacon** for audit and operational trail. |

---

## 5. Suggested sequencing

The backend exists. The app is not yet in the object graph. So the order starts there, not with a module.

1. **Onboard into the object graph.** The Foundry joins SuiTwo as `SuiTwoFoundryTest`. This mints the CapV2 pair, the executor cap, the `AppObject`, the module roots, the API key, and the Estuary namespace grants. **Every write path is blocked until this lands.** See [19-identity-and-onboarding.md](19-identity-and-onboarding.md).
2. **Sonar** (read-only). Real per-project treasury balances and transaction history. This is the first thing that makes “zero black box funding” true, it needs no module root, and it sells nothing.
3. **Helm.** Tier copy, live categories, feature flags. Config without chain risk.
4. **Sustain.** Funding milestones and contribution receipts, so “this contribution counts toward Vault recognition” becomes provable.
5. **Insignia.** Path and recognition-level status, once the criteria that grant a level are written down.
6. **Shipyard.** Badge and soulbound identity NFTs.
7. **Provisions + Stockroom + Terminal.** Tier perks as purchasable SKUs.
8. **Reservoir + Anchor.** Consumable perks and claim-based entitlements.
9. **Station.** Only if the Foundry runs structured, judged events. It is separable from the onboard.
10. **Estuary + Hydroscope.** The Hearth cross-app path. Needs a SuiTwo ecosystem decision about which apps publish a shared `wake` namespace.

This order can shift if you prioritize vault-based funding (**Glacier**) before a classic store catalog. If you lean into **consumables**, plan **Reservoir** alongside **Terminal**/**Sustain** (see **§3.9**), and keep **§3.10** out of scope unless the vision changes.

The reasoning behind this order, including what the platform must not own, is in [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md).

---

## 6. References

| Document | Relevance |
|----------|-----------|
| [19-identity-and-onboarding.md](19-identity-and-onboarding.md) | Foundry identity: testnet handles, object ids, and what changes for mainnet |
| [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md) | Vision-to-platform mapping, non-negotiables, and integration sequence |
| `apps/foundry/docs/06-backend-and-aqueduct-platform-api.md` | How to call the platform from the Foundry backend. |
| `apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md` | Module map and game ↔ platform boundary. |
| `apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md` | API path ↔ platform client map (living). |
| `apps/foundry/docs/05-phase-1-site-ia-and-ux.md` | Phase 1 scope (site-only, payments later). |
| `Aqueduct Platform/docs/decisions/PLATFORM_STATUS_AND_ROADMAP.md` | Which platform modules exist, and which have not started |

---

*Summary: the Foundry backend exists and Estuary works, but the app is not yet in the object graph, so no write path is available. **§2** maps product intent to modules with verified routes; **§3** is a backlog of consumable ideas minus the ones that would sell recognition, which are parked in **§3.10**; **§5** is the sequence to follow.*
