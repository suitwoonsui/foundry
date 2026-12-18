# Community Foundry frontend

Next.js 16 App Router frontend for the Community Foundry: the seven pillars, the contribution
paths, the project hub, and the recognition surface.

## Run it

```bash
npm install
npm run dev     # http://localhost:8002
```

The shooter game frontend uses port 8001, so the two can run side by side.

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev --webpack -p 8002` | Local development |
| `npm run build` | `next build --webpack` | Production build |
| `npm run start` | `next start -p 8002` | Serve the production build |
| `npm run lint` | `eslint .` | Lint |

## Why webpack instead of Turbopack

Turbopack is the Next.js default, but it is not stable on this machine. The failure is repeatable
and it takes the whole workstation down with it:

1. The PostCSS transform resolves `tailwindcss` from `apps/foundry` instead of
   `apps/foundry/frontend`, so the plugin is never found.
2. Turbopack retries the transform and spawns a `postcss.js` worker per attempt. A single page
   request was observed spawning 783 of them.
3. Those workers exhaust the Windows system resource limit. Turbopack then panics with
   `os error 1450` ("Insufficient system resources exist to complete the requested service")
   while writing to `.next`, and the dev server dies.

Free RAM on the machine dropped from 8 GB to 1.1 GB during one page load, which starves every
other service on the box. The webpack bundler resolves the same PostCSS and Tailwind v4 setup
correctly and shows none of this behavior, so the scripts pin `--webpack` for both `dev` and
`build`.

Two other findings are worth keeping for whoever revisits this:

- Importing the PostCSS plugin directly in `postcss.config.mjs` makes Turbopack bundle
  `lightningcss`, whose native `.node` binding does not survive bundling. Keep the plugin as a
  string.
- The machine itself is healthy. The disk has 58 GB free, writes run at normal speed, and the
  commit limit has 17 GB of headroom. The failures are in the bundler, not the host.

To try Turbopack again, run `npx next dev --turbopack -p 8002` and watch the process count. If
`postcss.js` workers start multiplying, stop it right away.

## Backups before every change

Every file that is about to be modified or deleted is copied into `_archive/` first, verified
byte-for-byte, and the previous archived version of that file is removed. Use the helper:

```bash
python scripts/archive_before_change.py <path> [<path> ...]
```

To archive files outside the frontend, point it at another root and archive bucket:

```bash
python scripts/archive_before_change.py --root ../docs --archive-root ../docs/_archive --prefix docs- README.md
```

The archive mirrors the source tree:

```
_archive/components/project-card.v1-2026-11-10.tsx
```

`_archive/` is excluded from TypeScript and ESLint, so archived copies never affect the build.

## Wallet connection

The header connect button reads its configuration from `/api/config`, which proxies to the Foundry
backend (default `http://localhost:3002`). The platform wallet module is then loaded from the
`walletModuleUrl` that the backend returns.

When the backend is not running, the proxy answers with a JSON error and the header shows a small
"Wallet unavailable" marker instead of a raw exception.
