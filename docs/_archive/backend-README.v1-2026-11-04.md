# Foundry Backend (Aqueduct)

This backend mirrors the `apps/shooter-game/backend` wallet-connect flow, but with a separate storage key so it won’t overwrite platform or shooter connections.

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

- `GET /api/config`: proxies platform `GET /api/estuary/connect` and forces `storageKey = foundry-admin-wallet`
- `GET /api/admin/verify-wallet`: returns the server-side admin address derived from `FOUNDRY_WALLET_PRIVATE_KEY`

