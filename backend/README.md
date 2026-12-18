# Foundry Backend (Aqueduct)

This backend mirrors the `apps/shooter-game/backend` wallet-connect flow, but with a separate storage key so it won’t overwrite platform or shooter connections.

**Identity:** the Foundry is an app inside the **SuiTwo** ecosystem, the same ecosystem as the shooter game. Its testnet handles are `SuiTwoEcosystemTest` (ecosystem) and `SuiTwoFoundryTest` (app). Identity on every platform call comes from the corridor cap, not from request headers. See [../docs/19-identity-and-onboarding.md](../docs/19-identity-and-onboarding.md) for the object ids, the handles, and what changes for the mainnet deployment.

## Current state (2026-11-04)

| State | Detail |
|---|---|
| Backend | Exists. Next.js App Router, port 3002 |
| Platform calls | One working route: `GET /api/config`, which proxies platform `GET /api/estuary/connect` |
| Browser safety | The frontend proxies through `/api/config`, so the API key never reaches the browser |
| Admin wallet | Address derived server-side from `FOUNDRY_WALLET_PRIVATE_KEY`, never accepted from the client |
| **Blocked** | The app holds only a legacy corridor cap pair. No `AppObject`, no executor cap, no module roots, so **every write path fails** until the object-graph onboard lands |

## Dev

- Platform backend (Aqueduct Platform) should be running on port `3000`
- Foundry backend runs on port `3002`

```bash
cd "apps/foundry/backend"
npm install
$env:FOUNDRY_WALLET_PRIVATE_KEY="suiprivkey1..."
npm run dev
```

Then open `http://localhost:3002/admin`.

## Key endpoints

- `GET /api/config`: proxies platform `GET /api/estuary/connect` and forces `storageKey = foundry-user-wallet`
- `GET /api/admin/verify-wallet`: returns the server-side admin address derived from `FOUNDRY_WALLET_PRIVATE_KEY`

## Known gaps

1. **Per-app API key.** `lib/services/platform/platform-config-client.ts` reads `API_KEY` / `ADMIN_API_KEY`, which is the single-tenant fallback. The platform issues a per-app key and resolves it by ecosystem and app. That is harmless with one ecosystem and wrong as soon as there are two.
2. **No module roots.** `config/contracts.testnet.json` carries only the corridor cap pair. After the onboard it must also carry the `AppObject`, the executor cap, and the module roots the Foundry intends to use.
3. **No write path.** Nothing calls Channel yet. Per the platform’s own wiring checklist, an app is not "wired" until one admin write per intended module has been proven.

## Related docs

- [../docs/19-identity-and-onboarding.md](../docs/19-identity-and-onboarding.md): identity, object ids, onboarding procedure
- [../docs/06-backend-and-aqueduct-platform-api.md](../docs/06-backend-and-aqueduct-platform-api.md): how to call the platform
- [../docs/07-aqueduct-modules-scope.md](../docs/07-aqueduct-modules-scope.md): which modules matter, and in what order
- [../docs/18-product-vision-to-platform-api-alignment.md](../docs/18-product-vision-to-platform-api-alignment.md): how the platform serves the product vision
