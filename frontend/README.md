# SuiTwo Community Foundry frontend

Next.js 16 App Router frontend for the SuiTwo Community Foundry: the seven pillars, the contribution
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

## Naming

`lib/brand.ts` is the only place a name is written out.

- `ECOSYSTEM_NAME` is the ecosystem, currently `SuiTwo`.
- `PRODUCT_NAME` is the product, `Community Foundry`.
- `PRODUCT_FULL_NAME` is the two together, ecosystem first: `SuiTwo Community Foundry`.
- `PRODUCT_TAGLINE` is the line under the wordmark.
- `PRODUCT_MARK_SRC` is the mark, and it is `null` until the mark ships.

The rebrand replaces `ECOSYSTEM_NAME` and adds the mark. Nothing else changes.
`components/brand-lockup.tsx` renders the ecosystem name above the product wordmark, and every
other surface reads the full name from the module.

## The card system

Every card on the site goes through one surface, `components/card-frame.tsx`. It owns the rounded
edge, the border and the depth: a drop shadow that lifts the card off the page, plus an inner top
highlight that fades in from the edges. A card that sits on a pillar folds that pillar's ring into
the same shadow value, so no card ever carries two shadows.

There are four card types and one call to action variant. They are told apart by their content,
not by their shell. Three of them are cards on the site today; the path type is a catalogue row.

| Type | Component | What it is for |
| --- | --- | --- |
| Project | `components/project-card.tsx` | Funding state. The raised figure is the dominant element. Two densities, one card type: `comfortable` on the hub, `compact` on the home grid |
| Path | `components/path-catalogue.tsx` | A recognition ladder, one row per path on the paths page. The levels are three numbered steps, and the prose of each level is on the path's own page |
| Title | `components/title-card.tsx` | An honour. Reads as a plaque: the epithet is the hero, the name is the label above it |
| Stat | `components/stat-card.tsx` | One number and what it means. No prose, no meter, no list |
| Call to action | `components/cta-card.tsx` | One sentence and one action. The only card allowed to be the loudest thing in a row |

`components/pillar-wash.tsx` paints the pillar colour behind a card, and `components/pillar-glyphs.tsx`
holds the seven hand-drawn pillar symbols on a 24px grid with a 1.5px stroke. The glyph hue comes
from the token module at run time, so no pillar colour is written into a component.

## The wheel and the catalogue

`components/paths-diagram.tsx` puts the reader at the centre of a hairline orbit, with the seven
paths around them and a spoke from the centre to each one in that path's own colour. It is the
right half of the home hero, because the hero's sentence is "Funding is one of seven ways to take
part, equal to the others" and the wheel is that sentence in pictures. It says in one glance what
the place is: one person, seven ways to show up, and none of them above another.

The paths page is the catalogue. `components/path-catalogue.tsx` lists the seven paths, one row
each, with the medallion, the name, what the path is, and the three levels you climb as numbered
steps. The prose of each level, and the sublevels under them, live on the path's own page, which
is where a reader goes to read them.

The split is a matter of geometry. A node in the circle is 72 pixels wide and a path card with its
ladder is 352. Seven of those on a ring need a radius near 450 pixels: over a thousand pixels
across, taller than a laptop screen, with a hole in the middle of six hundred pixels to fill. It
could not exist at 360 pixels at all, where it would collapse into a stack. The circle works
because a node is small, and the moment a node carries the detail, the circle stops being a
diagram and becomes an arrangement.

There is one order for the paths, and it is the documented one in `CONTRIBUTION_PATHS`: the wheel
reads it, the catalogue reads it, and the about strip reads it. The Hearth is the seventh of the
seven. It used to sit in the middle of the home row, which said one path belongs in the middle, so
the second list was deleted rather than retyped.

## The app accent

`--foundry-accent` is the one accent every SuiTwo app shares, and it is named
for its level rather than its colour, so the rebrand changes a value and not a
call site. The value is rust, `#bc3a29` at 6.9 degrees of hue, with
`--foundry-accent-bright` at `#e88073`.

The rule it has to keep is a minimum of 15 degrees of hue distance from every
pillar hue, and it is enforced rather than written down.
`scripts/check-design-tokens.mjs` reads the accent out of `globals.css`,
computes the hue of all twenty-one pillar stops and fails when the accent is
within 15 degrees of any of them. The tightest gap today is 15.8 degrees,
against the dark stop of the Hearth wash.

The rule exists because of a defect, not a preference. The accent used to be
copper at 19.5 degrees, five degrees from the Hearth pillar, so a Hearth
project card showed an accent hover border and an orange pillar ring at the
same time and the two read as one colour.

## Measure and motion
Two measures, held in `lib/design-tokens.ts` as `MEASURE_STANDARD` (`max-w-6xl`) and
`MEASURE_READING` (`max-w-4xl`). The standard measure holds grids, cards and lists. The reading
measure holds prose.

Motion marks what is live or changing, and nothing else moves on its own. The gradient drift on a
dual-path project card runs only while the project status is live. Hover and focus transitions
answer the person moving the pointer, and they all share one signature, held as
`ACTION_PRIMARY_CLASSES`, `ACTION_ACCENT_CLASSES` and `ACTION_QUIET_CLASSES`.

## Loading states

A placeholder never invents content. `components/skeleton.tsx` is the one primitive, and it keeps
the shape of what is coming so the page does not jump when the real content lands. The pulse runs
only under `prefers-reduced-motion: no-preference`.

- `components/project-card-skeleton.tsx` is the project card with the words taken out.
- `app/projects/loading.tsx` is the hub's loading boundary.
- The header wallet state shows a placeholder while the configuration is being checked, instead of
  a button that reads "Loading".

## Preview art

Every project carries art that is its own. `components/project-preview-art.tsx` paints a gradient
built from the pillar the project sits on, a set of plates generated from the project's slug, the
project's initials, and the glyph of its first pillar.

The plates are generated rather than drawn, so the art is deterministic and costs nothing at
runtime, and real art can replace it one project at a time without the card changing shape. The
gradient is painted by CSS and the plates by SVG, so the same project can appear twice on one page
without the second card borrowing the first card's colours.

## The page surface and the grain

The shell owns the page background. On top of the void colour it carries a fine monochrome noise
tile, so the page reads as a surface rather than as a flat screen. The grain is a background image
on the shell, not an overlay, so it never lands on a heading, a card or a number.

The strength was judged against the plain version rather than assumed: at three and a half percent
the grain was invisible, and at eighteen percent it reads as a material. The plain version is one
variable away: set `--foundry-grain` to `none` in `app/globals.css`.

## Favicon and social cards

`app/icon.svg` is the Foundry mark: a ladder of two rungs in the app accent on the page colour,
legible at 16px.

The root layout carries `metadataBase`, `openGraph` and `twitter`, so a shared link renders a card
instead of a bare title. Three dynamic social card routes draw their image with Satori:

| Route | What it shows |
| --- | --- |
| `/opengraph-image` | The product wordmark, the tagline and the seven pillar colours |
| `/p/[slug]/opengraph-image` | The project name, its goal and its funding state, on its pillar accent |
| `/paths/[slug]/opengraph-image` | The path name and its tagline, on its pillar accent |

`metadataBase` reads `NEXT_PUBLIC_SITE_URL` and falls back to `http://localhost:8002`. Set it in
the deployment environment, otherwise shared links resolve against localhost.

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
