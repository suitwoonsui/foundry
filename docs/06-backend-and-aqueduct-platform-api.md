# Community Foundry: backend and Aqueduct Platform API

This guide explains how to **add a backend** for the Community Foundry app and **connect it to the Aqueduct Platform over HTTP**, using **`apps/shooter-game/backend`** as the working reference when both apps exist in the same local workspace checkout.

It assumes the **Aqueduct Platform** backend (`Aqueduct Platform/backend`) is running and that the Foundry has been registered as an app **inside the SuiTwo ecosystem**, the same ecosystem as the shooter game. The Foundry does **not** get its own ecosystem. Corridor capability object IDs are **per app**; do not reuse another app’s corridor values from docs or env examples.

---

## 1. Why a backend, and how it relates to the platform

**Role split**

| Layer | Responsibility |
|--------|----------------|
| **Foundry backend** | Foundry-only HTTP API: auth, business rules, aggregations, secrets (API keys), optional chain signing for your own Move package. |
| **Aqueduct Platform** | Shared services: catalog/store, **Reservoir** (**consumables repository**: credits, tickets, and other consumables tracked and consumed via platform APIs; the shooter’s game-pass play credits are one use case, not “show the user’s SUI/coin wallet balance”), tournaments/events (Station/Regatta), stats (Hydroscope), app config (Helm), **Insignia** (on-chain **advancement / tier / label** key–value config per app: badges, ranks, discount rules, etc.), Shipyard/NFTs, Sustain/rewards, Channel (build + execute txs), Sonar (read/simulate chain through the platform), Glacier vaults, etc. |

**Design rule (same as shooter-game):** for platform-backed features, the Foundry backend should talk to the platform **only via its public HTTP API**. The platform owns RPC/Sonar and ecosystem routing; your app sends **corridor identity + API key** and calls documented routes.

Canonical architecture notes for agents: `apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md`. Product/module map: repo root `docs/results.md` (when present in your checkout) and `Aqueduct Platform/docs/PLATFORM_BACKEND_LAYOUT.md`. **Which modules matter for Foundry’s current UI vs roadmap:** [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md).

---

## 2. Suggested layout in your checkout

The Foundry backend **exists** as of 2026-11-04 and already follows the pattern this document recommends:

```
apps/foundry/
├── frontend/          # Next.js UI (existing)
├── backend/           # Next.js API routes (existing, port 3002)
│   ├── app/api/       # Route handlers
│   ├── config/        # Network + contract JSON (cap + object ids live here, not only in .env)
│   └── lib/           # Thin modules: platform client, domain services
└── docs/              # Product vision, module scope, identity reference
```

What already works:

- `apps/foundry/backend/lib/services/platform/platform-config-client.ts` calls the platform and returns network, RPC URL and wallet-module URL.
- `apps/foundry/backend/app/api/config/route.ts` exposes that to the app, and `apps/foundry/frontend/app/api/config/route.ts` proxies it so the browser never sees the API key.
- The admin wallet address is derived server-side, never accepted from the client.
- `apps/foundry/backend/config/contract-config.ts` resolves the right contract JSON per network.

What is **not** done yet: the Foundry holds only a legacy corridor cap pair. It has no `AppObject`, no `APP_EXECUTOR_CAP`, and no module roots. Every platform write path is blocked until the app is onboarded into the object graph. See [19-identity-and-onboarding.md](19-identity-and-onboarding.md).

**Port discipline (local dev)**: use fixed ports so everything can run side by side:

| Service | Port |
|---------|------|
| Aqueduct Platform backend | **3000** (typical default) |
| Shooter game **frontend** | **8001** |
| Shooter game **backend** | **3001** (`next dev -p 3001` in `apps/shooter-game/backend`) |
| Foundry **frontend** | **8002** |
| Foundry **backend** | **3002** (`next dev -p 3002` when you add `apps/foundry/backend`) |

Point `PLATFORM_BACKEND_URL` at the platform (e.g. `http://localhost:3000`). If you temporarily run the platform on another port, update that URL accordingly.

---

## 3. Environment variables (Foundry backend `.env`)

These mirror the shooter-game backend; names are illustrative: values must be **your Foundry deployment’s**, not copied from another app.

| Variable | Purpose |
|----------|---------|
| `PLATFORM_BACKEND_URL` | Base URL of Aqueduct Platform (no trailing slash). In production this must be set explicitly (no reliance on a hardcoded host). Optional alias: `NEXT_PUBLIC_PLATFORM_BACKEND_URL` where the codebase supports it. |
| `ECOSYSTEM_ID` | The Foundry’s ecosystem handle within the platform, e.g. `SuiTwoEcosystemTest` on testnet. Used for API key selection and logging. It is **not** sent as an identity header. |
| `APP_ID` | The Foundry’s app handle within that ecosystem, e.g. `SuiTwoFoundryTest` on testnet. Same rule: not an identity header. |
| `ECOSYSTEM_<NORMALIZED>_APP_<NORMALIZED>_API_KEY` | The per-app API key the platform issued at onboarding. Normalization matches the platform: uppercase, hyphens → underscores. |

**Known gap in the current client.** `apps/foundry/backend/lib/services/platform/platform-config-client.ts` reads the key as `process.env.API_KEY || process.env.ADMIN_API_KEY`, which is the single-tenant fallback only. The platform issues a per-app key and resolves it by ecosystem and app, so the Foundry should read the per-app variable, with the ecosystem-wide key as a fallback. This is harmless with one ecosystem and wrong as soon as there are two.

**Corridor capability object IDs** (CorridorCap / optional CorridorAdminCap for admin routes) should live in **per-network contract JSON** under the backend `config/` tree: the shooter uses `config/contracts.<network>.json` and reads `corridorCapabilityObjectId` / `appAdminCapId`. **Do not** paste corridor IDs from the platform app or from shooter-game config; mint and record caps for **Foundry’s** `(ecosystem, app)` pair.

**Minting / registration:** Harbor-side operations use the platform wallet and scripts under `Aqueduct Platform/contracts/platform` (for example app admin cap registration). Game-style apps point the script’s app env file at **this app’s** backend `.env` (`ECOSYSTEM_ID`, `APP_ID`, game wallet keys as documented there). Follow `Aqueduct Platform/wallet-module/DEPLOYMENT.md` and platform docs for your network; keep platform vs app secrets separated per those instructions.

---

## 4. HTTP contract when calling the platform

The shooter implementation is the reference: `apps/shooter-game/backend/lib/services/platform/client/platform-client.ts` (`callPlatformBackend`).

**Required / usual headers**

| Header | When |
|--------|------|
| `Content-Type: application/json` | Typical JSON bodies |
| `X-Corridor-Capability-Object-Id` | **Required** for routed platform calls: identifies the app corridor; platform derives ecosystem/app from it |
| `X-Corridor-Admin-Capability-Object-Id` | Admin-only flows (e.g. some Regatta/Sustain/catalog build paths) |
| `X-API-Key` | The per-app key for `(ECOSYSTEM_ID, APP_ID)`. The platform validates it against the minted credential row, which it resolves by object id first and by handle second. |

**Important:** the current client intentionally does **not** send `X-Ecosystem-Id` / `X-App-Id` on outbound calls; identity comes from the **corridor cap**. Keep `ECOSYSTEM_ID` in `.env` for API key selection and logging, not as a substitute for the wrong corridor id.

**Optional:** `X-Request-Id` for tracing (shooter generates one if missing).

**Minimal pattern (conceptual TypeScript)**

```typescript
const baseUrl = process.env.PLATFORM_BACKEND_URL!.replace(/\/$/, '');
const url = `${baseUrl}/api/store/catalog`; // example path

const res = await fetch(url, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'X-Corridor-Capability-Object-Id': corridorCapObjectId,
    'X-API-Key': ecosystemApiKey,
  },
});
if (!res.ok) throw new Error(await res.text());
const data = await res.json();
```

For real usage, prefer a small shared helper like `callPlatformBackend(path, { method, body, corridorCapabilityObjectId })` and reuse shooter’s `buildPlatformCallOptions` pattern so every route passes caps consistently.

---

## 5. Platform API surface (where to look in shooter)

The shooter backend centralizes higher-level clients in the same `platform-client.ts` file (thousands of lines, but searchable). A compact map also lives in:

`apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md` (game ↔ platform module map) and `Aqueduct Platform/docs/guides/AQUEDUCT_PLATFORM_DEVELOPER_GUIDE.md` (HTTP surface and conventions)

Abbreviated mapping (paths are under the platform host):

| Area | Example platform paths | Shooter client (search in `platform-client.ts`) |
|------|------------------------|--------------------------------------------------|
| Events / tournaments | `/api/station`, `/api/station/past`, `/api/regatta/*` | `platformEventsClient`, `platformTournamentClient` |
| Tx build / submit | `/api/channel/batch`, `/api/channel/execute` | `buildBatchViaChannel`, `platformTxClient.executeSigned` |
| Reservoir (consumables) | `/api/reservoir/*` | `platformGamePassClient` and related flows (consumables repo, e.g. shooter play credits, not general wallet token balances) |
| Store / catalog | `/api/store/*`, provisions-related routes | `platformStoreClient`, catalog init flows |
| App config | `/api/app-config` | `platformAppConfigClient` |
| Stats / leaderboard | `/api/stats/*` | `platformStatsClient` |
| Shipyard / badges | `/api/nfts/*` | badge helpers, `getHasSoulboundBadge`, mint flows |
| **Insignia** (advancement markers / tier config) | `/api/insignia` | `getInsigniaService`: GET reads app-scoped config map; POST/DELETE require **CorridorAdminCap** and platform env `INSIGNIA_REGISTRY_OBJECT_ID_*`, `AQUEDUCT_INSIGNIA_PACKAGE_ID_*` |
| Sonar (chain read via platform) | `/api/sonar`, batch variants | used when platform is configured for reads |

**Transaction flow:** platform **builds** transaction bytes (`channel/batch` or a dedicated build route); your wallet (player or server-held key) **signs**; you **submit** via `channel/execute`. The platform does not sign on your behalf for those execute flows.

Shooter exposes **browser-safe proxies** under `apps/shooter-game/backend/app/api/platform/**` (for example `platform/tx/execute` → platform `channel/execute`). You can copy that pattern so the Foundry frontend never sees the ecosystem API key.

---

## 6. Implementation checklist for Foundry

**Done**

1. **Create `apps/foundry/backend`**: done. Next.js App Router on port 3002, mirroring the shooter and platform.
2. **Set `.env`** with `PLATFORM_BACKEND_URL`, `ECOSYSTEM_ID`, `APP_ID`, and the API key.
3. **Add `config/contracts.<network>.json`** with Foundry’s cap ids and object ids.
4. **Implement a platform client**: done as `lib/services/platform/platform-config-client.ts`. It is small and should stay that way; add shared call helpers as routes multiply.
5. **Browser-safe proxy**: done. The frontend calls its own `/api/config`, which forwards to the backend, which forwards to the platform. The API key never reaches the browser.

**Still open**

6. **Onboard into the object graph.** Until this is done the Foundry has no `AppObject`, no executor cap and no module roots, so **no write path works**. This is the first thing to fix, not a later cleanup. See [19-identity-and-onboarding.md](19-identity-and-onboarding.md).
7. **Per-app API key resolution.** Replace the `API_KEY` / `ADMIN_API_KEY` fallback with the per-app variable.
8. **Shared call helper.** Once more than a couple of routes touch the platform, extract a single `callPlatformBackend`-style helper so cap and key headers are always passed the same way.
9. **CORS / cookies:** if the Foundry frontend and backend are on different origins, configure CORS and credentials the same way you would for any SPA + API pair.
10. **Smoke test:** with platform running, call one read-only route and one authenticated flow, and confirm corridor + API key errors are resolved. Per the platform’s own wiring checklist, an app is not "wired" until one admin write per intended module has been proven.

---

## 7. Further reading (paths in this repo)

| Document | Topic |
|----------|--------|
| [19-identity-and-onboarding.md](19-identity-and-onboarding.md) | Foundry identity: testnet handles, object ids, and what changes for mainnet |
| [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md) | How the platform serves the product vision, and the integration sequence |
| `apps/shooter-game/backend/lib/LIB_ARCHITECTURE.md` | Game ↔ platform boundaries |
| `apps/shooter-game/backend/lib/services/platform/client/platform-client.ts` | Production client implementation |
| `docs/GAME_BACKEND_VIA_PLATFORM_API_HANDOFF.md` | Historical handoff: moving chain usage behind platform API + Sonar |
| `docs/platform/GAME_REWIRE_TO_PLATFORM_PLAN.md` | Alignment tasks and env discipline |
| `Aqueduct Platform/backend/app/api/API_AUDIT.md` | Platform route inventory (if present) |
| `Aqueduct Platform/docs/PLATFORM_BACKEND_LAYOUT.md` | Platform backend structure |

---

*Summary: the Foundry backend exists and already talks to the platform over HTTP with corridor capability headers, keeping secrets and caps in Foundry’s own config. The remaining blocker is the app onboard into the SuiTwo object graph, which is what unlocks every write path. See [19-identity-and-onboarding.md](19-identity-and-onboarding.md).*
