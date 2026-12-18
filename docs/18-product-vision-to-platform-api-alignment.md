# Foundry product vision vs Aqueduct Platform API: alignment analysis

- **Audience:** Foundry product and engineering, agent operators
- **Status:** Analysis and recommendation. **Not an adopted spec.** Nothing here is locked until the operator says so.
- **Date:** 2026-11-03 (revised same day after the operator confirmed the SuiTwo ecosystem and the pre-Greenfield origin)
- **Scope:** Does Aqueduct Platform API integration *serve* the Foundry product vision, and if so, how? What is wired today, what is missing, and in what order should it be built?
- **Living list:** §11 holds the open questions. It is updated in place as we work.
- **Companions:** [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md) (the vision), [06-backend-and-aqueduct-platform-api.md](06-backend-and-aqueduct-platform-api.md) (how to call the platform), [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) (module mapping, **now partly stale, see §9**)

---

## 1. The short answer

Yes, the platform integration serves the vision. But **not** by mapping Foundry features one-to-one onto platform modules. The vision is a narrative-and-culture product. The platform is a set of on-chain execution primitives. They fit together at a **trust boundary**, not at a feature level:

> **The platform holds the verifiable facts. The Foundry holds the meaning.**

Concretely: the platform can prove that address X put 40 SUI into project Y's treasury on date Z, that address X holds badge B, that address X played 12 sessions of the shooter game. It cannot and should not decide what that means, what tier it earns, what the path is called, or what story the project tells. The platform's own operating rules say exactly this:

> Platform executes; app defines. Typed predicates and orchestration only; opaque keys/meaning stay app-owned.
> Platform must not invent milestone/stat/badge catalogs.
> Source: `.cursor/rules/aqueduct-module-optionality-audit.mdc`

The Seven Pillars, the path names, the recognition ladders, the tier copy, the "why this matters" copy, the FAQ answers, the milestones themselves: **all of that is product meaning and it stays in the Foundry.** The platform's job is to make the facts behind it tamper-evident and cross-app.

That boundary is also what keeps the vision's non-negotiables intact. If Foundry's product meaning lived on-chain through platform-owned catalogs, the platform would be inventing a milestone and badge catalog, which its own rules forbid.

There is a second thing to settle before any feature work: the Foundry's platform setup predates the Greenfield rebuild. It holds a legacy corridor cap and none of the object-graph identifiers. That makes a re-onboard the first step, not a cleanup item. See §7.1.

---

## 2. The vision in one page

From `02-pillars-paths-and-funding-page.md` and `foundry-initial-full.md`:

- A funding hub where the community funds **specific projects**, each with **its own Sui wallet**, so funding is transparent and traceable.
- **Seven Pillars / seven paths**: Heralds, Council, Orators, Diplomats, Forge, Vault, Hearth. Each path has three earned recognition levels.
- **The Hearth** is the path for people who participate by *using* the apps (play the games, run the tools, connect wallets).
- Recognition is **earned, not purchased, not voted on**.
- Funding is **one path among seven**. Funders get no extra governance power and no automatic rank over others.
- "Team drives, community fuels." Supporters become stakeholders, not spectators.
- Trust comes from on-chain transparency: no black box funding, no donor guilt.

The roadmap in `foundry-initial-full.md` runs Phase 1 (project visibility) through Phase 11 (platform expansion / the model becomes reusable by other communities).

---

## 3. Non-negotiables: what an integration must not break

These are the constraints any Foundry/platform work is measured against. They come from the vision, and several of them rule out otherwise attractive platform features.

| # | Constraint | Source | What it rules out |
|---|---|---|---|
| N1 | Recognition is **earned, not purchased** | Vision | Selling recognition levels as SKUs; paid rank boosts |
| N2 | Funding is **one path among seven**; no extra governance power | Vision | Governance tokens, voting credits tied to donation size |
| N3 | **Not bought, not voted on, not given loosely** | Vision | Auctioned or community-voted recognition levels |
| N4 | No pay-to-win, no whale direction control | Vision | Weighted influence proportional to donation amount |
| N5 | Per-project wallets, **transparent by default** | Vision | Pooled treasury with no per-project attribution |
| N6 | Contribution ≠ charity; participation has meaning | Vision | Pure purchase flow with no earned path |
| N7 | Platform **must not invent** product meaning | Platform rules | Moving tier/milestone/badge definitions into platform-owned catalogs |

---

## 4. The ownership boundary

| Concern | Owner | Why |
|---|---|---|
| Project catalog: name, goal, why-it-matters, FAQs, team, milestones, status | **Foundry** | Editorial, changes weekly, long-form, no on-chain need |
| Path and recognition-level definitions and names | **Foundry** | Product meaning (N7) |
| Tier definitions and the mapping tier → perk | **Foundry** | Product meaning (N7) |
| Which perks are consumables vs one-time claims vs NFTs | **Foundry** | Foundry chooses the lane; platform provides each lane |
| Project treasury addresses | **Foundry config** | Address list, read on demand |
| On-chain balance, transaction history | **Platform (Sonar)** | Verifiable fact, chain read |
| On-chain proof a contribution happened | **Platform (Sustain / Reservoir)** | Verifiable fact, receipt |
| Player recognition status | **Platform (Insignia)** | Verifiable state, opaque keys |
| Badge NFTs | **Platform (Shipyard)** | Verifiable asset |
| Cross-app usage evidence | **Platform (Estuary + Wake/Hydroscope)** | Verifiable, consent-gated |
| Entitlement fulfillment (consume a perk) | **Platform (Reservoir / Anchor)** | Verifiable action |
| Commerce (buy a perk) | **Platform (Provisions + Stockroom + Terminal)** | Verifiable transaction |
| Remote copy and feature flags | **Platform (Helm)** | Config, cheap to change, no chain risk |

---

## 5. Capability-to-module map

Every route below was read from the platform source (`Aqueduct Platform/backend/app/api/**`) or from `Aqueduct Platform/docs/reference/PLATFORM_V2_ROUTE_REFERENCE.md`, not from the Foundry's existing scope doc.

### 5.1 Serves the vision directly

| Vision capability | Platform primitive | Surface (verified) | Write needs | Status |
|---|---|---|---|---|
| "Current wallet balance", "transaction transparency log", "zero black box funding" (N5) | **Sonar** | `POST /api/sonar`, `POST /api/sonar/batch`, `POST /api/sonar/balance/[address]` | Cap + API key only | **Not wired** |
| Contribution proof for Vault recognition | **Sustain** | `POST /api/sustain/v2/evaluate` (off-chain), `POST /api/sustain/v2/claim`, `GET /api/sustain/v2/claimed` | `sustain-claim-milestone`: Executor **or** Cap **or** player-signed; registry from config | **Not wired** |
| Path and level status (N1) | **Insignia** | `GET /api/insignia/[address]?storage=v2&scope=app`, `insignia-v2-set-status` | Executor + `gameWalletAddress` + `playerAddress`; config write needs AdminCap + `insigniaConfigObjectId` | **Not wired** |
| "Dynamic badge NFT", soulbound identity marker | **Shipyard** | `GET /api/shipyard/has-badge`, `shipyard-v2-mint`, `shipyard-v2-mint-soulbound` | Executor + `collectionRootObjectId` (+ Eco/App) | **Not wired** |
| Hearth path: participation proven by app usage | **Estuary** (consent) + **Wake/Hydroscope** (evidence) | `estuary-admin-allow-namespace`, `estuary-player-grant-namespace`, `GET /api/hydroscope/[address]?scope=shared&includeSustainClaims` | AdminCap + `ecosystemAccessPolicyObjectId` + Eco/App; player consent required | **Not wired. Long pole.** |
| Perks that are consumables (N sessions, N uses) | **Reservoir** | `GET /api/reservoir/holdings/[address]?storage=v2`, `reservoir-v2-fund-fungible`, `reservoir-v2-consume-fungible` | `holdingsObjectId` + Executor or player signer | **Not wired** |
| Perks that are claims (entitlements) | **Anchor** | `anchor-create-session`, `anchor-submit-claim`, `GET /api/anchor/claims` | Anchor registry wired; Executor or Cap; `gasOwnerAddress` | **Not wired** |
| Perks that are purchases at a tier price | **Provisions + Stockroom + Terminal** | `catalog-set-definition`, `GET /api/stockroom/catalog/v2`, `stockroom-v2-set-offer`, `store-cart-purchase` | AdminCap + `provisionsCatalogObjectId` / `stockroomCatalogV2ObjectId` + `senderAddress`; purchase needs Cap + `playerAddress` + offer lines | **Not wired** |
| Tier copy, live categories, feature flags | **Helm** | `GET/POST/DELETE /api/helm` | AdminCap + `runtimeConfigObjectId` + `senderAddress` | **Not wired** |
| Milestone-triggered reward release | **Sustain** | `sustain-build-distribute`, `POST /api/sustain/build-distribute` | AdminCap + event/station context + often Executor | **Not wired** |
| Community events (Spaces, AMAs) as first-class objects | **Station** | `POST /api/station`, `GET /api/station`, `events-enter`, `events-submit` | AdminCap + `STATION_EVENT_REGISTRY_ID_*` (opt-in) | **Not wired** |
| Contribution telemetry / counters | **Metrics** | `metrics-v2-add-counter` | Executor + `metricStoreObjectId` | **Not wired** |
| Audit and operational trail | **Beacon** | `GET /api/beacon/events`, `/api/beacon/subscriptions`, `/api/beacon/dispatch`, `/api/beacon/deliveries` | API key + Corridor | **Not wired** |
| Recognition leaderboards | **Hydroscope** | `GET /api/hydroscope/leaderboard?scope&statKey&subject=player\|team` | Read only | **Not wired** |
| Pooled or staged treasury mechanics | **Glacier** | `GET /api/glacier/vaults`, `POST /api/glacier/[vaultId]/add`, `/release-distribute` | AdminCap + `vaultId` + `senderAddress` | **Not wired** |
| Price hints / SUI conversion | **Gauge** | `/api/gauge/**` | Read | **Not wired** |

### 5.2 Explicitly not platform concerns

| Concern | Where it lives | Note |
|---|---|---|
| Project copy, FAQs, team, "why this matters", milestones, status, timeline | Foundry content store | Long-form and frequently edited. Putting this on-chain is costly and inverts ownership (N7) |
| Path names, level names, tier labels and perks | Foundry config | Product meaning (N7) |
| Funding bands, impact areas, risk levels, sort and filter logic | Foundry code | Presentation logic |
| "Contribution style" classification | Foundry code + community process | Social fact, not a chain fact |
| Weekly updates / Spaces recaps | Foundry content | Editorial |

---

## 6. Two structural problems the integration must solve

### 6.1 One app, many project treasuries

The platform's scoping is **one AppObject, one app's module roots**. The Foundry is **one app with many projects, each with its own wallet, tiers, and milestones**.

Two wrong answers to avoid:

- **One platform app per project.** N apps means N caps, N config snippets, N catalogs, N operator onboarding steps, and it destroys the "one organism, many projects" framing the vision depends on.
- **One pooled treasury.** Collapsing all projects into one address destroys per-project attribution, which is exactly what N5 protects.

**Recommended answer:** the Foundry is **one platform app**. Projects are Foundry-owned content records that each carry a treasury address. The platform never learns that "weekly-spaces-boost" exists as anything but an opaque key.

- Treasury balances: read each project's address through **Sonar**.
- Perk catalogs: one **Foundry catalog** where each tier-perk is its own SKU (Provisions definition + Stockroom offer). Per-project is a Foundry-side attribute on the SKU, not a separate catalog.
- Milestones: one **Sustain registry** with project-scoped milestone keys, or Foundry-owned milestone keys on a shared registry. The keys stay opaque to the platform (N7).

### 6.2 The Hearth path is a cross-app problem

"The Hearth is the path for everyone who lives in what we ship" only means something if the Foundry can see that someone played the shooter game, holds a PFP from the PFP builder, or connected a wallet to an app. That is a cross-app read, and **the platform denies it by default**.

`Aqueduct Platform/docs/decisions/DP-05_CROSS_APP_ACCESS_AND_CONSENT.md`:

> **App-private by default.** Ecosystem-shared player data is opt-in and must be declared by ecosystem/app policy.
> Precedence (highest wins): explicit player deny → explicit player grant → ecosystem default for that field class → app-declared shared namespace → **default: deny**.

So the Hearth path requires three parties, not one:

1. **The sibling app** publishes a shared `wake` namespace (its own opt-in decision).
2. **The ecosystem operator** allows it via `EcosystemAccessPolicyRoot` + `estuary-admin-allow-namespace` (AdminCap + `ecosystemAccessPolicyObjectId` + Eco/App).
3. **The player** grants read consent via `PlayerDataAccessPolicy` (`estuary-player-grant-namespace`), with player-controlled fields revocable by the player at any time.

**Correction, 2026-12-18.** Two points in this section were wrong about the ecosystem, and they are corrected here:

- **SpringMint is not part of SuiTwo.** It is its own application. The SuiTwo ecosystem is the shooter game, the Foundry and the PFP builder. The sibling apps in the list above are therefore the shooter game and the PFP builder.
- **A cross-app read is not a shared identity.** The Foundry does not need, and does not get, a shared brand or identity with the shooter game. It reads shooter-game stats for a given user through the platform's cross-app read mechanism and computes recognition itself. Identity sharing is a design decision that sits above the platform. The platform's role is to make the facts behind the read available, tamper-evident and consented to.

This narrows what the Hearth path can evidence. It can evidence participation in the shooter game, and PFP ownership in the PFP builder. It cannot evidence SpringMint usage, because SpringMint sits outside the ecosystem and its data never enters the shared scope.

**Implication for sequencing:** the Hearth path is the most product-defining integration and the most expensive one. It should not gate the earlier phases, and it should not be attempted before the ecosystem policy and the sibling app publishing are settled with the operator. This is the natural candidate for a dedicated agent with a dedicated decision doc, since it touches the shooter game and the PFP builder as well as the Foundry.

---

## 7. What is actually wired today

Honest status, verified from code on 2026-11-03.

### Present

| Item | Location | Notes |
|---|---|---|
| Foundry backend exists | `apps/foundry/backend/` | Next.js App Router, port 3002. Matches the layout doc 06 recommended |
| Platform client | `apps/foundry/backend/lib/services/platform/platform-config-client.ts` | One module, one route (`/api/estuary/connect`) |
| Corridor cap + admin cap | `apps/foundry/backend/config/contracts.testnet.json` | `CORRIDOR_CAPABILITY_OBJECT_ID_TESTNET`, `CORRIDOR_ADMIN_CAP_OBJECT_ID_TESTNET` |
| Per-network contract config loader | `apps/foundry/backend/config/contract-config.ts`, `config.ts` | Network resolution and cap selection already wired |
| Browser-safe proxy chain | frontend `app/api/config/route.ts` → backend `/api/config` → platform | Frontend never sees the API key. Correct pattern, matches the shooter |
| Admin wallet verify | `apps/foundry/backend/app/api/admin/verify-wallet/route.ts` | Server-side admin address |
| CORS + api-handler wrappers | `apps/foundry/backend/lib/cors.ts`, `lib/api/api-handler.ts` | Correct shape |

### Absent

- **No module roots at all.** `contracts.testnet.json` has caps only. Missing `APP_OBJECT_ID_*`, `ECOSYSTEM_OBJECT_ID_*`, `APP_EXECUTOR_CAP_OBJECT_ID_*`, and every module root (`HELM_RUNTIME_CONFIG_OBJECT_ID_*`, `PROVISIONS_REGISTRY_ID_*`, `STOCKROOM_CATALOG_V2_OBJECT_ID_*`, `INSIGNIA_CONFIG_OBJECT_ID_*`, `SHIPYARD_COLLECTION_ROOT_OBJECT_ID_*`, `SUSTAIN_MILESTONES_REGISTRY_OBJECT_ID_*`, `APP_METRIC_STORE_OBJECT_ID_*`, `APP_EXECUTOR_CAP_OBJECT_ID_*`).
- **No project data from the platform.** `apps/foundry/frontend/lib/projects.ts` is a static array. `raisedSui` is a hardcoded literal (`860`, `0`). `walletLabel` is a **string label** (`"wallet_marketing_push_march2026.sui"`), not an address.
- **No chain reads.** No Sonar call anywhere in the Foundry.
- **No write path at all.** No Channel build or execute in the Foundry backend.
- **No proofs of "wired."** `Aqueduct Platform/docs/reference/INTEGRATOR_APP_WIRING.md` is explicit: *"Do not call the app wired after caps + a successful GET. Prove at least one admin write per module you intend to use."* The Foundry currently has one successful GET and zero writes.

### 7.1 The generation gap: the Foundry is not in the object graph

This is the concrete form of "the skeleton predates the Greenfield rebuild", and it changes what the first step of the work has to be.

| Fact | Evidence |
|---|---|
| The Foundry has its **own** corridor cap pair, distinct from the shooter's | Foundry `0x18dbaac7…` / `0xe64aee87…` in `apps/foundry/backend/config/contracts.testnet.json`; shooter `0xfdf68c30…` / `0x86e81ba8…` |
| Those caps are the **legacy** generation | The platform defines two cap types: `CorridorCap` / `CorridorAdminCap` in `contracts/core/sources/chart_registry.move` (legacy) and `CorridorCapV2` / `CorridorAdminCapV2` in `contracts/core/sources/object_graph.move` (greenfield) |
| The Foundry carries **no** object-graph identifiers | No `APP_OBJECT_ID_*`, no `ECOSYSTEM_OBJECT_ID_*`, no `APP_EXECUTOR_CAP_OBJECT_ID_*`, no module roots |
| **Only the shooter is greenfield-onboarded** | `ECOSYSTEM_suitwo_APP_shooter_*` keys exist in the platform and shooter configs. The template `contracts.object-graph-greenfield.example.json` models `suitwo/shooter` only, and its labels are stale: the real on-chain handles are `SuiTwoEcosystemTest` / `SuiTwoShooterTest` (§7.2.1). There is no `SuiTwoFoundryTest` anywhere in the workspace |
| The platform resolves the legacy cap, but only in the legacy model | `helm-service.ts`: `CorridorIdentityModel = 'legacy_bytes' \| 'object_id_v2'`, and "CorridorCapV2 / CorridorAdminCapV2 / AppExecutorCapV2 requires ecosystem_object_id and app_object_id. Incomplete object-graph caps are rejected." |

**What this means.** The legacy cap resolves to `identityModel: 'legacy_bytes'` with `ecosystemId` and `appId` strings. That is why `/api/estuary/connect` works today. It is also why **every write will fail**: Helm, Provisions, Stockroom, Insignia, Shipyard, Reservoir, Wake, Station, Anchor and Sustain all resolve their module roots through the object graph, and the platform's own authority note says:

> CorridorCap is bootstrap/discovery and legacy corridor-scoped writes only. Greenfield player hot paths use appExecutorCapObjectId.
> Source: `Aqueduct Platform/backend/lib/application/platform/get-platform-v2-config-status.ts`

**The fix is one operator call, not a code change.** The platform exposes the exact route:

```
POST /api/harbor-master/object-graph/v2/register-app
  { ecosystemObjectId, ownerAddress, handle }
```

It mints `CorridorCapV2` + `CorridorAdminCapV2` + `AppExecutorCapV2`, creates the `AppObject`, and returns a config snippet. For the Foundry:

| Field | Value |
|---|---|
| `ecosystemObjectId` | `0x2b18131615d6d46bb19f761805f617b027a80706990102d9d04796ceea2956bc` (the SuiTwo `EcosystemObject`, shared with the shooter) |
| `handle` | `foundry` |
| `ownerAddress` | The Foundry's app owner wallet. **Operator input required.** |

The returned snippet then goes into `apps/foundry/backend/config/contracts.testnet.json`, with `ECOSYSTEM_suitwo_APP_foundry_*` scoped aliases added alongside the flat keys, mirroring the shooter's file.

Two platform-side conditions go with it:

- `AQUEDUCT_OBJECT_GRAPH_GREENFIELD=1` (or `true` / `yes`) enables the greenfield lane.
- The app lane counts as ready only when the app carries **all three** of `appObjectId`, `ecosystemObjectId`, and `appExecutorCapObjectId`. The platform's own audit says: "AQUEDUCT_OBJECT_GRAPH_GREENFIELD is set but app lane is incomplete (need appObjectId + appExecutorCapObjectId + ecosystemObjectId)."

`GET /api/platform/v2/config-status` with the new CapV2 pair is the check that confirms all three landed.

**Why this is Step 0 rather than later cleanup.** The legacy cap pair is superseded the moment the new pair is minted. Any header assembly, cap resolution, or error handling written against the legacy pair gets rewritten. Doing the re-onboard first means every subsequent piece of Foundry platform work is written once, against CapV2.

It also unblocks the cross-app story. With both the shooter and the Foundry in the object graph under one SuiTwo ecosystem, Estuary's `granteeAppId` becomes a real app id rather than a legacy string.

### 7.2 App onboarding: the Foundry's Harbor Master registration

The Foundry joins the SuiTwo object graph through the platform's Harbor Master admin surface, which calls `POST /api/harbor-master/object-graph/v2/bootstrap-onboard`. That endpoint runs identity, then module roots and pointers, then the Estuary wire, then mints an API key, then transfers `CorridorAdminCapV2` + `AppExecutorCapV2` to the final app owner.

**Verified on-chain identity (read from Sui testnet on 2026-11-04 through the platform's own gRPC client)**

| Object | Object ID | On-chain `handle` |
|---|---|---|
| SuiTwo `EcosystemObject` | `0x2b18131615d6d46bb19f761805f617b027a80706990102d9d04796ceea2956bc` | `SuiTwoEcosystemTest` |
| Shooter `AppObject` | `0xe3bcf5e30c2fe8405ab7617850fe307b7a5cd4914484a25afa6b5510a1bf25ab` | `SuiTwoShooterTest` |

The shooter's `AppObject.owner` is `0xccf281e7d5a183ff4b63339a4da42220f30653f46e475463e997793f80b56ea3`, the same wallet already entered as "Final app owner address" in the Foundry form. The `EcosystemObject.apps` table has size 1, so the shooter is currently the only app in SuiTwo. The Foundry becomes app 2.

**Form values**

| Field | Value | Why |
|---|---|---|
| Mode | **Existing ecosystem + new app** | The Foundry joins SuiTwo. It must not create a second ecosystem |
| Ecosystem object ID | `0x2b18131615d6d46bb19f761805f617b027a80706990102d9d04796ceea2956bc` | The SuiTwo `EcosystemObject`, shared with the shooter |
| Ecosystem handle | `SuiTwoEcosystemTest` | Must match the existing object's on-chain handle. In existing-ecosystem mode this field does not change the on-chain handle; it becomes `ECOSYSTEM_ID` in the Foundry's env snippet, the credential record's ecosystem handle, and the `ECOSYSTEM_<ECO>_APP_<APP>_*` config key prefix |
| App handle | `SuiTwoFoundryTest` | The Foundry's permanent on-chain handle and partition key. Sibling of `SuiTwoShooterTest`. See §7.5 |
| Final app owner | `0xccf281e7…` | Receives `CorridorAdminCapV2` + `AppExecutorCapV2` after the onboard. Already owns the shooter's `AppObject` |
| Core modules | Provisions, Stockroom, Helm, Aquifer, Insignia | Locked on by `resolveOnboardModules`. Each maps to a Foundry need: tier SKU definitions, perk offers, remote copy and flags, definition store, path status |
| Optional roots | Anchor, Sustain, Shipyard, Metrics | Anchor for claim-based perks, Sustain for funding milestones and contribution receipts, Shipyard for badge NFTs, Metrics for contribution counters |
| Station surfaces | **none selected** | See below |

### 7.2.1 Two identity namespaces, and why the config keys look different

The platform carries two independent identity strings per app, and conflating them caused an earlier mistake in this document.

| Namespace | What it holds | Where it comes from | Binding |
|---|---|---|---|
| **On-chain handle** | The app's partition key in every module that scopes by `(ecosystem_id, app_id)` | Written verbatim at `register_app_v2` | Byte-exact. `scope_bytes_from_app_graph` returns the raw handle bytes |
| **Credential handle** | The strings stored on the API key record | The onboard form's handle fields, via `credentialsStore.mint({ ecosystemHandle, appHandle })` | Metadata. Verification resolves the row **by object id first** (`resolveActiveAppApiKey`), then by object-id aliases, then by handle |

This is why the platform's `contracts.testnet.json` can carry keys named `ECOSYSTEM_suitwo_APP_shooter_*` while the actual on-chain app handle is `SuiTwoShooterTest`. Those `suitwo` / `shooter` segments are human-readable labels. The binding is by object id: `getConfigForRequest` short-circuits to `findEcosystemConfigByObjectIds` whenever both ids are `0x…`, and `resolveActiveAppApiKey` matches the credential row on `ecosystemObjectId` / `appObjectId` before it ever compares handle strings.

The same reason the stale template `apps/shooter-game/backend/config/contracts.object-graph.example.json` is misleading. It says "Ecosystem handle suitwo / app handle shooter must match register-app", but the actual onboard registered `SuiTwoEcosystemTest` / `SuiTwoShooterTest`. That template predates the real registration and should not be trusted as the naming reference.

### 7.2.2 Testnet identity versus deployment identity

Every identifier in this section is **testnet-scoped**. That is the architecture, not a naming convention:

| | Testnet | Mainnet |
|---|---|---|
| Ecosystem object | `0x2b1813…` | a different object id |
| App objects | `0xe3bcf5…` (shooter) plus the Foundry's new one | different object ids |
| Corridor caps | the testnet cap pair | different cap objects |
| Module roots (Provisions, Stockroom, Helm, and the rest) | testnet roots | different roots |
| Contract JSON | `contracts.testnet.json` | `contracts.mainnet.json` |
| Handles | `SuiTwoEcosystemTest`, `SuiTwoShooterTest`, `SuiTwoFoundryTest` | its own handles, chosen at that registration |

The handle is permanent **within a deployment**. There is no `set_app_handle` operation, so `SuiTwoFoundryTest` cannot be renamed in place on testnet. Mainnet is not a rename of testnet, though. It is a separate registration with its own handles and its own object ids.

**What this means for planning.** Nothing here should be read as "the production ids are these." The accurate statement is that testnet uses the `SuiTwo*Test` family and the production naming will be settled by its own onboarding. The platform's config files carry key labels like `ECOSYSTEM_suitwo_APP_shooter_*`, but those are human-readable labels bound by object id rather than by handle (§7.2.1). They are not evidence of what the production handles will be.

**Practical rule:** every network gets its own line in `contracts.<network>.json`, its own cap pair, and its own key material. Never copy a testnet object id into a mainnet config, and never assume a testnet handle is the production handle.

### 7.3 Station: deliberately not selected, and separable by design

Station is not part of the complete onboard. The platform's own bootstrap file says so:

> Opt-in Station: create StationEventRegistry + wire AppObject.station_object_id. Not part of Complete onboard (regular-only apps may skip Station).

`resolveOnboardModules` derives it purely from the four checkboxes:

```ts
const stationSurfaces = STATION_SURFACE_IDS.filter((id) => selected[id]);
const needsStation = stationSurfaces.length > 0;
// createRoots.station = needsStation
```

With all four unchecked, no `StationEventRegistry` is created and `AppObject.station_object_id` stays unset. That is the correct starting state, because the Foundry has no structured-event requirement today.

**Adding it later is a dedicated operation** that needs only IDs the Foundry will already have:

```
POST /api/harbor-master/object-graph/v2/bootstrap-station
  { ecosystemObjectId, appObjectId, corridorAdminCapV2ObjectId, appHandle, ownerAddress }
```

When the final owner is not Harbor Master, that route returns the Channel ops rather than executing them: `station-v2-create-registry` followed by `object-graph-v2-set-app-extended-module-pointers`. The shooter itself was wired this way as a later follow-up (`Aqueduct Platform/backend/scripts/wire-shooter-station-once.ts`). The Foundry has the same option.

**What Station would actually be for.** Structured events with entries, submissions and scoring. That means a judged hackathon, or a scored community challenge. It is **not** for weekly Spaces or AMAs: roadmap Phase 4 (weekly Spaces cycle) and the "Events" project category are both editorial content and community ritual, not platform events. Station is Phase E work in §8.

Of the four surfaces, only **Custom events** would be the right choice if it is ever needed:

| Surface | Foundry fit |
|---|---|
| Regatta (scored tournaments) | No |
| Barometer (polls) | No. If used for recognition it collides with "earned, not voted on" (N3) |
| Exchange (auctions) | No. This is the pay-to-influence dynamic the vision rules out (N4) |
| Custom events | Only if the Foundry later runs a judged or structured event |

### 7.4 What the onboarding grants beyond the checklist

The full onboard also runs the Estuary wire, and the namespace list is fixed rather than driven by the checklist:

```ts
export const ONBOARD_ESTUARY_NAMESPACES = ['insignia', 'reservoir', 'wake'] as const;
```

So the Foundry gets `insignia`, `reservoir` and `wake` allowed on the SuiTwo ecosystem access policy as part of onboarding. That materially de-risks the Hearth path: the Foundry will be able to read shared Wake stats without a separate namespace grant. Two things remain for Hearth: the shooter's decision to publish its stats to the shared scope rather than app-private, and per-player consent.

### 7.5 Handle permanence

There is no `set_app_handle` operation in `object_graph.move`. The handle is written at registration and is used as the app's partition key:

```move
public fun scope_bytes_from_app_graph(ecosystem, app): (vector<u8>, vector<u8>) {
    let ecosystem_id = if (vector::length(&ecosystem.handle) > 0) { copy_bytes(&ecosystem.handle) } else { /* object id bytes */ };
    let app_id = if (vector::length(&app.handle) > 0) { copy_bytes(&app.handle) } else { /* object id bytes */ };
    (ecosystem_id, app_id)
}
```

The header comment in that file says "Authority uses Sui object IDs; optional handles and metadata are non-authoritative." That is true for authority. It is not true for partitioning: the handle is the `(ecosystem_id, app_id)` key for every module that scopes that way, so it becomes the permanent partition key for the Foundry's catalogs, holdings bags and stats namespaces.

`normalizeHandle` in the onboarding code trims the value and rejects commas. **It does not lowercase.** Whatever string is typed is the exact string written on-chain.

The existing SuiTwo convention is camelCase test-scoped naming: `SuiTwoEcosystemTest` and `SuiTwoShooterTest`, both verified on chain. The Foundry's handle should be `SuiTwoFoundryTest` for two reasons: it keeps the test-scoped naming family that the API credentials already use, and it matches the casing of the handles already in the ecosystem, so the config key prefix and the credential namespace stay consistent between the two apps.

A lowercase `suitwofoundrytest` would technically work as a new partition key, but it would be the only lowercase handle in the ecosystem, and its `ECOSYSTEM_ID` / `APP_ID` values would not match the shape of the shooter's.

This permanence is per deployment. See §7.2.2 for how testnet identity relates to the production registration.

### 7.6 One concrete defect to flag

`platform-config-client.ts` reads the API key as:

```ts
const apiKey = (process.env.API_KEY || process.env.ADMIN_API_KEY || '').trim();
```

Doc 06 specifies `ECOSYSTEM_<NORMALIZED>_API_KEY` (uppercase, hyphens to underscores) resolved per ecosystem, mirroring the shooter's `getApiKeyForEcosystem`. The Foundry only implements the **single-tenant fallback**. That works today for one ecosystem. It will silently send the wrong key, or no key, if the Foundry is ever registered under more than one ecosystem, and it does not match the platform's per-app key model. Worth fixing as part of the first integration pass.

---

## 8. Recommended sequencing

Ordered by **vision served per unit of effort and risk**, not by module completeness. Each step states the capability it unlocks and what it costs.

### Step 0: re-onboard the Foundry into the object graph (operator action)

**Do this before any other platform work.** See §7.1. The Foundry is onboarded through the Harbor Master admin surface (`POST /api/harbor-master/object-graph/v2/bootstrap-onboard`), which mints the CapV2 pair, the executor cap, and the `AppObject` for `SuiTwoFoundryTest`, creates the module roots, wires Estuary namespaces, mints an API key, and transfers the caps to the final owner.

Until this lands, every write path is blocked and any client code written now gets rewritten. The form values are in §7.2.

### Phase A: make the hub truthful (read-only)

| Step | Capability unlocked | New object IDs needed | Effort |
|---|---|---|---|
| A1 | **Sonar**: real per-project treasury balance and transaction log on the project page. Directly serves N5 and the "zero black box funding" promise | **No module roots.** Cap + API key from Step 0 suffice for reads | Low |
| A2 | **Helm**: tier copy, live categories, feature flags, kill switches | `HELM_RUNTIME_CONFIG_OBJECT_ID_*` + AdminCap | Low |

A1 is the highest vision-per-effort step in this list. It is the first thing that makes "transparent funding" true rather than mocked, it needs no module roots, and it cannot be criticized as selling anything.

### Phase B: make funding verifiable

| Step | Capability unlocked | New object IDs needed |
|---|---|---|
| B1 | **Sustain**: funding milestones, contribution receipts, "this contribution counts toward Vault recognition" becomes provable | `SUSTAIN_MILESTONES_REGISTRY_OBJECT_ID_*`, Executor or Cap |
| B2 | **Provisions + Stockroom + Terminal**: tier perks as real purchasable SKUs | `PROVISIONS_REGISTRY_ID_*`, `STOCKROOM_CATALOG_V2_OBJECT_ID_*`, AdminCap |

### Phase C: make identity real

| Step | Capability unlocked | New object IDs needed |
|---|---|---|
| C1 | **Insignia**: path and recognition-level status per player. This is where N1 becomes enforceable: the team sets status when criteria are met | `INSIGNIA_CONFIG_OBJECT_ID_*`, Executor |
| C2 | **Shipyard**: badge and soulbound identity NFTs. The visible artifact of recognition | `SHIPYARD_COLLECTION_ROOT_OBJECT_ID_*`, Executor |
| C3 | **Reservoir + Anchor**: consumable perks and claim-based entitlements | `holdingsObjectId`, Anchor registry |

### Phase D: the Hearth path (cross-app)

| Step | Capability unlocked | Requires |
|---|---|---|
| D1 | **Estuary** policy: allow the Foundry app to read a shared `wake` namespace | `ECOSYSTEM_ACCESS_POLICY_OBJECT_ID_*`, AdminCap, Eco/App, ecosystem operator |
| D2 | **Hydroscope** shared-scope reads of player usage | Shared namespace published by the sibling app |
| D3 | Player consent UX for the shared read | `PlayerDataAccessPolicy` grant flow |

D1 to D3 span the Foundry, the sibling apps, and the ecosystem operator. Do not start D without an operator decision on the shared namespace.

### Phase E: automate rewards and community operations

| Step | Capability unlocked |
|---|---|
| E1 | **Sustain** `sustain-build-distribute`: milestone-triggered reward release |
| E2 | **Station**: Spaces and AMAs as first-class events |
| E3 | **Beacon**: webhooks and event replay for operational integration |
| E4 | **Metrics**: contribution counters and telemetry |

### Not recommended for now

- **Glacier**: pooled vault mechanics. Only if the product genuinely wants staged or pooled release. The per-project-wallet model (N5) does not require it.
- **Regatta / heavy Station**: only if the Foundry runs scored competitions.
- **Gauge**: only when showing fiat hints.
- **Logbook**: **does not exist on the platform.** Status is "Not started." Use Beacon for audit and operational trail.

---

## 9. Corrections needed to the existing Foundry docs

These are factual defects found while doing this analysis. Left uncorrected they will mislead the agents that work on the Foundry next.

### 9.1 `07-aqueduct-modules-scope.md` is partly stale

- §1 states "**Backend** | Not present yet; no HTTP calls to Aqueduct." **Incorrect.** `apps/foundry/backend/` exists and calls the platform through `platform-config-client.ts` (Estuary `/api/estuary/connect`).
- §1 conclusion "no Aqueduct module is required yet" is **wrong for the platform client's purposes**. Estuary is already in use for wallet connect config.
- §2 maps "**Logbook**" for audit and compliance. **Logbook is not started on the platform.** The implemented primitive is **Beacon**.
- §5 sequencing starts at Helm. It should start at **Sonar** (§8 Phase A1), which needs no new capabilities and delivers the transparency promise first.
- §3 Reservoir backlog contains items that **violate the vision's non-negotiables**. Specifically:
  - "Roadmap / milestone votes: spend-down voting tokens per funding round" contradicts **N2** and **N3**.
  - "Trending / impact signal boosts: consumable signal that nudges sort weight" contradicts **N1**.
  - "Project boost / featuring credits" is pay-to-visibility, which cuts against the "support what they truly believe in" premise.
  - "Soft rate limits: expensive actions cost consumables for verified supporters" makes participation a paid activity, against **N6**.
  - "Recognition budget: community managers issue N kudos credits" is closer to the vision, but still makes recognition *issued* rather than *earned*.
  These five should be deleted or explicitly quarantined with a note pointing at N1 to N4, because they describe precisely the "pay to influence" dynamic the vision names as the thing to avoid.

### 9.2 `06-backend-and-aqueduct-platform-api.md` is partly stale

- §2 states "Today Foundry has `frontend/` and `docs/`." The backend now exists and already follows the layout this document recommends.
- §3 lists `ECOSYSTEM_<NORMALIZED>_API_KEY`. The implementation reads only `API_KEY` / `ADMIN_API_KEY`. Either the client or the doc should change; the client should change (§7).
- The document's port table lists Foundry backend on 3002. That matches `config.ts` (`PORT || '3002'`). Correct.

### 9.3 The two documents answer different questions

Doc 06 answers "how do I call the platform." Doc 07 answers "which module do I use." Neither answers "**what does the platform do for the product, and what does it not**", which is the actual gap. This document fills that gap. Doc 07 should be reduced to a route-level lookup table once corrected, with the product reasoning living here.

---

## 10. Anti-patterns to avoid

1. **Do not map one vision feature to one platform module.** The platform provides lanes (consumable, claim, purchase, status, asset, stat). The Foundry decides which lane each perk uses. One Foundry tier can legitimately span three lanes.
2. **Do not put Foundry's editorial content on-chain.** Long-form project copy, tier copy, and path definitions are Foundry-owned. Platform-owned catalogs of milestones and badges would violate **N7**.
3. **Do not sell recognition.** Recognition levels are set by the team when criteria are met (Insignia `set-status`). Sell *perks*; grant *recognition*. Keeping these two separate is what makes N1 enforceable.
4. **Do not weight governance by donation size.** Nothing in the platform flow should take an amount as an input to an influence or vote decision. That is **N2** and **N4**.
5. **Do not add a "support the Foundry" wallet that funnels every project.** The Foundry already has a "General support" project with `walletLabel: "wallet_general_support.sui"` that is deliberately *not* attributed to any project. Keep per-project attribution intact.
6. **Do not claim "wired" after a successful GET.** Prove one admin write per module you intend to use (`INTEGRATOR_APP_WIRING.md`).
7. **Do not send `X-Ecosystem-Id` / `X-App-Id`.** They are rejected on Corridor-scoped routes. Identity comes from the cap. The Foundry client already does this correctly.
8. **Do not register one platform app per Foundry project.** One app, N project treasuries.

---

## 11. Open questions (living list)

These are decisions only the operator can make. **This list stays in this document and is updated as we work.** Answers are marked **ANSWERED** and their consequence folded into the sections above. Nothing else in this document changes the sequencing without an answer here.

### 11.1 Answered

**Q1. Which ecosystem is the Foundry in?** **ANSWERED 2026-11-03: the SuiTwo ecosystem, the same one as the shooter game.** The Foundry is a second app under `suitwo`.

Consequences, now applied throughout this document:

- The Foundry shares the SuiTwo `EcosystemObject` (`0x2b1813…`) but gets its **own** `AppObject`, its **own** CapV2 pair, and its **own** executor cap.
- The Foundry is **not** in the object graph today (§7.1). The re-onboard is Step 0.
- The Hearth cross-app path becomes a **SuiTwo ecosystem policy decision**, not a cross-ecosystem negotiation. That makes it cheaper, and makes it a shared decision with the shooter game.
- App-scoped config keys will be `ECOSYSTEM_suitwo_APP_foundry_*`, mirroring `ECOSYSTEM_suitwo_APP_shooter_*`.

### 11.2 Open

**Q2. Who is the Foundry's app owner wallet?** **ANSWERED 2026-11-04: `0xccf281e7d5a183ff4b63339a4da42220f306…`,** entered as "Final app owner address" in the Harbor Master onboarding. It receives `CorridorAdminCapV2` and `AppExecutorCapV2` at the end of the onboard. This is the same address the admin panel shows as "Connected".

**Q3. What is the per-project treasury custody model?** The vision says "its own Sui wallet" but not who holds it. Three options with different platform consequences:

| Option | Platform surface | Tradeoff |
|---|---|---|
| (a) Plain Sui address per project, read through Sonar | Sonar only | Simplest. No custody semantics, no milestone-triggered release |
| (b) Glacier vault per project | Glacier create + add + release-distribute | Platform-native custody plus milestone-linked release. Maps closely to "own wallet" and "milestone unlock" |
| (c) One Glacier vault for the Foundry with per-project accounting | Glacier + Foundry ledger | Contradicts per-project attribution (N5). Not recommended |

This blocks A1's content design and the Phase B tier model.

**Q4. Is the Hearth path part of the first funded release, or a later phase?** Still the most expensive integration and the most product-defining. Sequencing Phase D before B and C would stall the product on ecosystem policy work.

**Q5. Which SuiTwo apps publish a shared `wake` namespace, and who decides that?** **NARROWED 2026-11-04.** The `wake` namespace is allowed for the Foundry automatically at onboard (`ONBOARD_ESTUARY_NAMESPACES = ['insignia', 'reservoir', 'wake']`), so no separate grant is needed. What remains is the shooter's decision to publish its stats to the shared scope rather than app-private, per-player consent, and whether any other SuiTwo app participates. This is an ecosystem-level decision, not a Foundry decision, and it touches the shooter game.

**Q9. What app handle does the Foundry register under?** **ANSWERED 2026-11-04: `SuiTwoFoundryTest`,** joining the existing `SuiTwoEcosystemTest` ecosystem and sitting alongside the shooter's `SuiTwoShooterTest`. The handle is permanent (no `set_app_handle` operation) and it becomes the app's partition key for every module that scopes by `(ecosystem_id, app_id)` (§7.5). `normalizeHandle` does not lowercase, so the exact casing typed is the exact casing stored. The Foundry's owner wallet is the same address that already owns the shooter's `AppObject`.

**Q6. Does the platform serve the Foundry's tier perks, or does the Foundry keep a separate commerce path?** Platform Terminal is the natural fit, but the platform's own status doc flags commerce and settlement as a redesign area (`PLATFORM_STATUS_AND_ROADMAP.md`, "Known design debt"). A platform Terminal catalog puts the Foundry's per-project tier SKUs inside platform commerce, which is a stronger coupling to that redesign.

**Q7. Is the general-support lane a Foundry feature or a separate platform concept?** It is currently a Foundry project with an explicit "not attributed to any project" rule, which does not map cleanly onto a platform primitive.

**Q8. Does the legacy Foundry corridor pair get retired after the re-onboard?** Once CapV2 is minted the legacy pair is superseded. Nothing in this repo references it besides the Foundry's own contracts file, so retirement looks safe, but it should be confirmed rather than assumed.

**Q10. Does the Foundry publish participation facts to a shared scope?** The Hearth path has the Foundry *reading* shooter stats for a user. The AquaNeo gestation needs the opposite direction: the Foundry's own contribution facts published, so that a shared participation driver can include them. That makes the Foundry a **publisher** to a shared namespace, which it has never been. The handshake is the same three-party one as §6.2: the Foundry declares a shared namespace, the ecosystem policy grants write, and the player consents where the field class is player-controlled. Three things are not settled: which namespace the contribution facts live in, who maps them into a participation unit, and whether that mapping is an ecosystem policy or an AquaNeo decision. The platform cannot own the mapping, because it must not invent stat catalogs (§1). The model is written up in [20-rewards-and-incentives.md](20-rewards-and-incentives.md) §6 and §11.

---

## 12. References

**Foundry**
- `apps/foundry/docs/foundry-initial-full.md`: original vision and 11-phase roadmap
- `apps/foundry/docs/02-pillars-paths-and-funding-page.md`: pillars, paths, recognition rules
- `apps/foundry/docs/06-backend-and-aqueduct-platform-api.md`: how to call the platform (partly stale)
- `apps/foundry/docs/07-aqueduct-modules-scope.md`: module mapping (partly stale)
- `apps/foundry/backend/`: current backend implementation
- `apps/foundry/frontend/lib/projects.ts`: current static project catalog

**Aqueduct Platform**
- `Aqueduct Platform/docs/reference/INTEGRATOR_APP_WIRING.md`: full wiring checklist and per-module write matrix
- `Aqueduct Platform/docs/reference/PLATFORM_V2_ROUTE_REFERENCE.md`: route reference (flow IDs, params, signers)
- `Aqueduct Platform/docs/decisions/DP-05_CROSS_APP_ACCESS_AND_CONSENT.md`: cross-app scope and consent model
- `Aqueduct Platform/docs/decisions/PLATFORM_STATUS_AND_ROADMAP.md`: module status, what is not started
- `Aqueduct Platform/docs/reference/ESTUARY_SCOPE_DECISION.md`: Estuary namespace policy scope
- `.cursor/rules/aqueduct-saas-ownership.mdc`: ownership model
- `.cursor/rules/aqueduct-module-optionality-audit.mdc`: "platform executes; app defines"

---

*Summary: the platform serves the Foundry by making the facts behind the funding verifiable, not by owning the product meaning. The Foundry predates the Greenfield rebuild and holds only a legacy corridor cap, so the first step is an onboard into the SuiTwo object graph as `SuiTwoFoundryTest` (§7.1 to §7.5, Step 0). Station is deliberately left out of that onboard because it is separable by design and the Foundry has no structured-event need yet (§7.3). After the onboard, Sonar (real treasury balances) is the highest value-per-effort integration, and the Estuary-backed Hearth cross-app path is the highest value and the hardest. Two existing Foundry docs are partly stale and one of them proposes consumable mechanics that contradict the vision's own non-negotiables.*
