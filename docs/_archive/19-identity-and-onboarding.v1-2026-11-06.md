# Foundry identity and onboarding

- **Audience:** Foundry backend and integration work, agent operators
- **Status:** Operational reference. The testnet values below were read from Sui testnet on 2026-11-04.
- **Scope:** What the Foundry is called inside the Aqueduct Platform, which ids go where, how to onboard the app, how to verify the result, and what changes for the mainnet deployment.
- **Companions:** [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md) (why the platform serves the vision), [06-backend-and-aqueduct-platform-api.md](06-backend-and-aqueduct-platform-api.md) (how to call the platform), [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) (which modules and in what order)

---

## 1. In one paragraph

The Foundry is an app inside the **SuiTwo** ecosystem, the same ecosystem as the shooter game. It is **not** a Foundry-specific ecosystem. On testnet the ecosystem handle is `SuiTwoEcosystemTest`, the shooter app handle is `SuiTwoShooterTest`, and the Foundry app handle is `SuiTwoFoundryTest`. Every one of those is **testnet-scoped**. Mainnet is a separate registration with its own handles and its own object ids.

---

## 2. Three identity layers, and which one is authoritative

| Layer | What it is | Authoritative for | Where it lives |
|---|---|---|---|
| **On-chain handle** | A byte string stored in the `AppObject` / `EcosystemObject` | The `(ecosystem_id, app_id)` partition key for every module that scopes that way | On chain, written at `register_app_v2` |
| **Credential handle** | Strings on the API key record | Display and minting only. Verification resolves the row by **object id first** | `backend/data/credentials.sqlite` in the platform |
| **Config key label** | The `ECOSYSTEM_<eco>_APP_<app>_*` segments in contracts JSON | Nothing by itself. The binding is by object id | `contracts.<network>.json` |

This is why the platform's config can carry `ECOSYSTEM_suitwo_APP_shooter_*` while the real on-chain handle is `SuiTwoShooterTest`. The `suitwo` and `shooter` segments are labels. Do not read them as the identity.

**Consequence:** the handle is permanent within a deployment, and there is no `set_app_handle` operation. `normalizeHandle` in the onboarding code trims and rejects commas, and **does not lowercase**, so the exact string typed into the form is the exact string stored on chain.

---

## 3. Testnet values (verified 2026-11-04)

Read directly from Sui testnet through the platform's own gRPC client.

| Object | Object ID | On-chain handle |
|---|---|---|
| SuiTwo `EcosystemObject` | `0x2b18131615d6d46bb19f761805f617b027a80706990102d9d04796ceea2956bc` | `SuiTwoEcosystemTest` |
| Shooter `AppObject` | `0xe3bcf5e30c2fe8405ab7617850fe307b7a5cd4914484a25afa6b5510a1bf25ab` | `SuiTwoShooterTest` |
| Foundry `AppObject` | *not yet created* | `SuiTwoFoundryTest` (pending onboarding) |

| Other testnet ids | Value |
|---|---|
| Shooter `AppObject.owner` (also the Foundry's final app owner) | `0xccf281e7d5a183ff4b63339a4da42220f30653f46e475463e997793f80b56ea3` |
| Foundry legacy corridor cap (pre-onboard, superseded by CapV2) | `0x18dbaac7369970d7403414dc9c18afd076f4c0800be488ffa753ef97f603a37d` |
| Foundry legacy corridor admin cap | `0xe64aee8700065e59fde71fdf1d63496756d46c69aee65145c753d5e91d87ac9d` |
| SuiTwo ecosystem access policy | `0x8ac92c616a0bb9903390491e907223a55261bd5ec8915909b20c38ab5e4e3c65` |

The `EcosystemObject.apps` table had size 1 when checked. The shooter is the only app in SuiTwo, and it already carries every module root: anchor, aquifer, helm, insignia, metric, provisions, shipyard, stockroom, station, sustain.

---

## 4. Onboarding the Foundry

### 4.1 The endpoint

```
POST /api/harbor-master/object-graph/v2/bootstrap-onboard
```

The Harbor Master admin surface calls this. It runs, in order:

1. **Identity.** Mint `CorridorCapV2`, `CorridorAdminCapV2`, `AppExecutorCapV2`; create the `AppObject`; register the app into the ecosystem.
2. **Modules and pointers.** Create the selected module roots and wire them into the `AppObject`.
3. **Estuary wire.** Allow the `insignia`, `reservoir` and `wake` namespaces for the app on the ecosystem access policy, and create the player access policy for the final owner.
4. **API key.** Mint a per-app key (`aqk_` prefix, plaintext shown once, only a hash stored).
5. **Cap transfer.** Move `CorridorAdminCapV2` and `AppExecutorCapV2` to the final app owner.

### 4.2 Form values

| Field | Value |
|---|---|
| Mode | **Existing ecosystem + new app** |
| Ecosystem object ID | `0x2b18131615d6d46bb19f761805f617b027a80706990102d9d04796ceea2956bc` |
| Ecosystem handle | `SuiTwoEcosystemTest` |
| App handle | `SuiTwoFoundryTest` |
| Final app owner | `0xccf281e7d5a183ff4b63339a4da42220f30653f46e475463e997793f80b56ea3` |
| Core modules | Provisions, Stockroom, Helm, Aquifer, Insignia (locked on) |
| Optional roots | Anchor, Sustain, Shipyard, Metrics |
| Station surfaces | none |

**Station is deliberately left out.** It is separable by design, and the Foundry has no structured-event requirement yet. To add it later:

```
POST /api/harbor-master/object-graph/v2/bootstrap-station
  { ecosystemObjectId, appObjectId, corridorAdminCapV2ObjectId, appHandle, ownerAddress }
```

When the final owner is not Harbor Master, that route returns the Channel ops instead of executing them: `station-v2-create-registry` followed by `object-graph-v2-set-app-extended-module-pointers`. The shooter was wired exactly this way, as a later follow-up.

### 4.3 What the mode actually does

The form has two modes, and the difference is narrower than it looks.

The platform's `contracts.testnet.json` already contains `ECOSYSTEM_OBJECT_ID_TESTNET` pointing at the SuiTwo ecosystem, and `ECOSYSTEM_ACCESS_POLICY_OBJECT_ID_TESTNET` pointing at its access policy. The onboarding code falls back to both when the request does not supply them. So **neither mode creates a duplicate ecosystem or a duplicate access policy.** The "Existing ecosystem + new app" mode is still the right choice, because it is explicit rather than dependent on a config fallback.

One side effect to expect: `PLATFORM_DIRECTORY_V2_OBJECT_ID_TESTNET` is **not** in the platform's config, so the onboard will create a fresh `PlatformDirectoryV2`. That is a discovery index, not authority. Confirm with `config-status` afterward.

### 4.4 What lands where

**In the Foundry backend config** (`apps/foundry/backend/config/contracts.testnet.json`), from the snippet the onboard persists:

- `ECOSYSTEM_OBJECT_ID_TESTNET`
- `APP_OBJECT_ID_TESTNET`
- `CORRIDOR_CAPABILITY_OBJECT_ID_TESTNET` (CapV2, replaces the legacy pair)
- `CORRIDOR_ADMIN_CAP_OBJECT_ID_TESTNET`
- `APP_EXECUTOR_CAP_OBJECT_ID_TESTNET`
- `ECOSYSTEM_ACCESS_POLICY_OBJECT_ID_TESTNET`
- `PLAYER_ACCESS_POLICY_OBJECT_ID_TESTNET`
- `PROVISIONS_REGISTRY_ID_TESTNET`, `STOCKROOM_CATALOG_V2_OBJECT_ID_TESTNET`, `HELM_RUNTIME_CONFIG_OBJECT_ID_TESTNET`, `AQUIFER_DEFINITIONS_OBJECT_ID_TESTNET`, `INSIGNIA_CONFIG_OBJECT_ID_TESTNET`
- `ANCHOR_MASTER_REGISTRY_ID_TESTNET`, `SUSTAIN_MILESTONES_REGISTRY_OBJECT_ID_TESTNET`, `SHIPYARD_COLLECTION_ROOT_OBJECT_ID_TESTNET`, `APP_METRIC_STORE_OBJECT_ID_TESTNET`
- The app-scoped aliases, `ECOSYSTEM_SUITWOECOSYSTEMTEST_APP_SUITWOFOUNDRYTEST_*`

The legacy cap pair in the current config becomes superseded. Nothing else in the repo references it, but confirm before dropping it.

**In the Foundry backend env:**

```
ECOSYSTEM_ID=SuiTwoEcosystemTest
APP_ID=SuiTwoFoundryTest
```

plus the per-app API key under the platform's normalized name, `ECOSYSTEM_<ECO>_APP_<APP>_API_KEY`.

**Note the naming mismatch to watch.** The Foundry's current client (`lib/services/platform/platform-config-client.ts`) reads `API_KEY` or `ADMIN_API_KEY`, which is the single-tenant fallback. That is harmless with one ecosystem and wrong as soon as there are two. Fix it to read the per-app variable.

---

## 5. Verifying the result

1. **`GET /api/platform/v2/config-status`** with the new CapV2 pair. The app lane counts as ready only when all three of `appObjectId`, `ecosystemObjectId` and `appExecutorCapObjectId` are present. The platform's own audit says: "AQUEDUCT_OBJECT_GRAPH_GREENFIELD is set but app lane is incomplete (need appObjectId + appExecutorCapObjectId + ecosystemObjectId)."
2. **Confirm the platform is in greenfield mode.** `AQUEDUCT_OBJECT_GRAPH_GREENFIELD=1` (or `true` / `yes`) enables the v2 lane.
3. **Prove one admin write per intended module.** The platform's wiring checklist is explicit: do not call the app wired after caps plus a successful GET. A catalog GET that succeeds while `Initialize` or `set_definition` fails means the module root is missing on the write path.
4. **Read the app object back from chain** and confirm the `handle` field is exactly `SuiTwoFoundryTest` and that `ecosystem_object_id` is `0x2b1813…`.

---

## 6. What changes for mainnet

Everything in §3 is testnet-scoped. Mainnet gets:

| | Testnet | Mainnet |
|---|---|---|
| Ecosystem object | `0x2b1813…` | a different object id |
| App objects | `0xe3bcf5…` plus the Foundry's | different object ids |
| Corridor caps | the testnet cap pair | different cap objects |
| Module roots | testnet roots | different roots |
| Contract JSON | `contracts.testnet.json` | `contracts.mainnet.json` |
| Handles | `SuiTwoEcosystemTest`, `SuiTwoShooterTest`, `SuiTwoFoundryTest` | its own handles, chosen at that registration |

Mainnet is a **separate onboarding**, not a rename of testnet. The testnet handles cannot be changed in place, and they do not carry over. Decide the production handles as part of that registration and record them here.

**Rules that follow from this:**

- Never copy a testnet object id into a mainnet config.
- Never assume a testnet handle is the production handle.
- Every network gets its own line in `contracts.<network>.json`, its own cap pair, and its own key material.

---

## 7. Common mistakes

| Mistake | Why it hurts |
|---|---|
| Treating the config key segments (`ECOSYSTEM_suitwo_APP_shooter_*`) as the identity | They are labels. The binding is by object id |
| Lowercasing a handle in the form | `normalizeHandle` does not lowercase, so you get a different partition key than you intended |
| Registering the Foundry in its own ecosystem | It breaks the Hearth cross-app path, which needs both apps under one ecosystem policy |
| Creating a second access policy | The Estuary grants are per policy root. Two roots means fragmented namespace grants |
| Calling the app wired after a successful GET | The platform's checklist requires one admin write per intended module |
| Copying testnet ids into the mainnet config | Different objects entirely |
| Passing `X-Ecosystem-Id` / `X-App-Id` | Rejected on Corridor-scoped routes. Identity comes from the cap |

---

## 8. References

| Document | Relevance |
|----------|-----------|
| [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md) | Vision-to-platform mapping and integration sequence |
| [06-backend-and-aqueduct-platform-api.md](06-backend-and-aqueduct-platform-api.md) | Calling the platform over HTTP |
| [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) | Module scope, verified routes, sequence |
| `Aqueduct Platform/docs/reference/INTEGRATOR_APP_WIRING.md` | The platform's own wiring checklist and per-module write matrix |
| `Aqueduct Platform/docs/decisions/PLATFORM_STATUS_AND_ROADMAP.md` | Which platform modules exist and which have not started |
| `Aqueduct Platform/docs/decisions/DP-05_CROSS_APP_ACCESS_AND_CONSENT.md` | Why cross-app reads are denied by default |
| `Aqueduct Platform/backend/lib/services/platform/onboard-module-selection.ts` | How the module checkboxes resolve |
| `Aqueduct Platform/backend/lib/application/harbor-master/post-harbor-master-object-graph-bootstrap-identity.ts` | Handle normalization, config snippet, mode handling |
| `Aqueduct Platform/backend/lib/application/harbor-master/post-harbor-master-object-graph-bootstrap-onboard.ts` | The onboard sequence |

---

*Summary: the Foundry is `SuiTwoFoundryTest` inside the `SuiTwoEcosystemTest` ecosystem, on testnet. One onboarding call mints the CapV2 pair, the executor cap, the `AppObject`, the module roots, the API key and the Estuary namespace grants. After that, Sonar is the first integration worth building. Mainnet is a separate registration with its own handles and ids.*
