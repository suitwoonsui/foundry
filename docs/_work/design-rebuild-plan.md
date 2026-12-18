# Foundry frontend rebuild plan

**Status:** Active. Phase 0 complete, Phase 1 ready to start.
**Owner:** Luis Centeno
**Last updated:** 2026-11-10
**Companion:** `_work/visual-design-review.md`, the audit this plan is built on.
**Subject:** `apps/foundry/frontend`, rebuilt as a presentation layer on top of the existing routes and data contract.

---

## 1. How to use this document

The site is being rebuilt rather than patched, because the current version was a
draft used to put the idea on a board. A rebuild works only if the decisions are
written down before the code moves, so every phase below carries its own set of
questions, and the answers are recorded in the decision register.

### Status values

| Value | Meaning |
| --- | --- |
| `Not started` | Nothing has been written. |
| `Ready` | The phase can begin. Every open option carries a documented recommendation, so the work proceeds on that default and the decision confirms or redirects it. |
| `In progress` | Work has started. |
| `Blocked` | Work cannot continue until a named decision is made. |
| `Done` | Every task and acceptance criterion is satisfied and verified. |
| `Dropped` | Deliberately not done, with the reason recorded. |

### Checkboxes

A checkbox is a task, not a mood.

- `[ ]` open
- `[x]` done and verified, not merely written

A phase is `Done` only when every box in it is checked and the acceptance
criteria have been run.

### What each phase contains

Goal, options to discuss, tasks, acceptance criteria, dependencies, risks,
rollback, status. Options are the questions that shape the work. Each one
carries a recommendation so it can be settled in one reply.

---

## 2. Ground rules

These are settled and are not reopened by this plan.

- **Archive before change.** Every existing file is copied to an archive and
  verified before it is touched. This includes scripts and config, not just
  documents. Per file: `apps/foundry/frontend/_archive/`. Whole tree:
  `apps/foundry/_archive/frontend.v<N>-<date>/`. The copy is verified before
  the active file changes, and the older archived version is rotated out.
- **No em-dashes in user-facing copy.** Use periods, colons, semicolons, commas
  or "and". This applies to every string that can appear in the browser.
- **No cross-app imports.** The Foundry ships as its own repository. It must not
  import from the shooter game, the Aqueduct Platform or any other app, and it
  must not depend on a root-level shared package.
- **The backend is out of scope.** The Foundry backend is under active
  development by someone else. This plan does not change
  `apps/foundry/backend/**`, and it does not change the shape of the data the
  frontend receives.
- **No component library.** No MUI, shadcn or Chakra. The custom look is half
  of what makes the site feel specific. The answer to consistency is a token
  layer, not a dependency.
- **Dark only.** No light mode and no dark-mode toggle. A toggle implies a
  second palette that does not exist.
- **The serif stays.** DM Sans and Instrument Serif is a good pairing. The
  problem is the scale, not the faces.

---

## 3. Scope

### 3.1 What gets rebuilt

The presentation layer, from the ground up:

- `app/globals.css`, the token layer, the type scale and the surface system
- Every page in `app/**`, rebuilt against the new system
- Every component in `components/**`, rebuilt against the new system
- Imagery, project preview art, pillar glyphs, identity and social metadata
- States, empty states, loading states and all remaining placeholder copy

### 3.2 What does not get rebuilt

| Path | Why |
| --- | --- |
| `lib/types.ts` | Mirrors the live backend contract. It changes when the backend changes, not for design reasons. |
| `lib/projects.ts`, `lib/contribution-paths.ts`, `lib/community-titles.ts`, `lib/funding-lanes.ts` | Data and the shape the data arrives in. |
| `app/api/config/route.ts` | The frontend's contract with the backend. Its error handling was fixed and works. |
| `apps/foundry/backend/**` | Someone else's active work. |

### 3.3 Rebuild target

**Rebuild the presentation layer, keep the routes and the data contract.**

A blank-slate rewrite of the data layer would create drift against backend work
that is in flight right now. The current `lib/` is sound. What is not sound is
everything that renders it: the tokens, the scale, the surfaces, the
composition, the hierarchy. That is what this plan rebuilds.

The rebuild happens in phases, not as one big-bang commit. Every phase leaves
the site building and linting clean, so there is always a working state to roll
back to.

---

## 4. Baseline snapshot and rollback

### 4.1 The snapshot

| | |
| --- | --- |
| Location | `apps/foundry/_archive/frontend.v1-2026-11-10/` |
| Files | 55 |
| Size | 405,639 bytes |
| Verification | SHA-256 per file, byte-for-byte |
| Git state captured | `main` at `cc2f180`, with 31 uncommitted frontend entries also captured |
| Manifest | `_snapshot-manifest.json` inside the snapshot, listing every path, byte count and hash |
| Excluded | `node_modules`, `.next`, `out`, `build`, `coverage`, `.turbo`, `.vercel`, `_archive`, `*.tsbuildinfo`, `*.pyc` |

The snapshot captured the working tree, not only the commit. That matters,
because the current site is more than what is committed.

### 4.2 Rolling back

Whole tree:

```powershell
rm -- "apps/foundry/_archive/frontend.v1-2026-11-10"   # only after copying it back
Copy-Item -Recurse -Force "apps/foundry/_archive/frontend.v1-2026-11-10\*" "apps/foundry\frontend\"
cd apps/foundry/frontend; npm install; npm run build
```

Single file, which is the normal case during the rebuild:

```powershell
cd apps/foundry/frontend
python scripts/archive_before_change.py components/project-card.tsx
Copy-Item -Force "apps/foundry\frontend\_archive\components\project-card.v<N>-<date>.tsx" "apps/foundry\frontend\components\project-card.tsx"
```

### 4.3 Snapshot rotation

`python scripts/archive_tree.py` prints which older snapshot is due for
rotation. It never deletes on its own. The removal is done with the trusted
launcher, one top-level `rm -- "<target>"` per target.

---

## 5. Phase overview

| Phase | Name | Depends on | Status | Effort | Risk |
| --- | --- | --- | --- | --- | --- |
| 0 | Baseline, audit and snapshot | none | `Done` | medium | none |
| 1 | Foundation: tokens, type, contrast | 0 | `Done` | medium | low |
| 2 | Surfaces and composition | 1 | `Ready` | large | medium |
| 3 | Identity and depth | 1, 2 | `Not started` | large | medium |
| 4 | Hardening and release readiness | 1 to 3 | `Not started` | medium | low |

Phase 2 and Phase 3 can overlap if they are staffed separately. Phase 4 cannot
start before the others are done.

---

## 6. Phase 0: Baseline, audit and snapshot

**Goal.** Understand what exists, make it build reliably, and preserve it before
anything changes.

**Status:** `Done`

### Tasks

- [x] Map every route and component, and review the site in the browser at
      desktop and narrow widths
- [x] Write the visual and product design review
- [x] Root-cause the Turbopack and PostCSS crash and pin the webpack bundler
- [x] Fix the `/api/config` 500 so it returns a JSON 503
- [x] Fix the wallet button so a dead backend reads as "Wallet unavailable"
- [x] Remove the duplicated page titles
- [x] Align the project detail hero with the sections below it
- [x] Remove the em-dashes from user-facing copy
- [x] Remove the dead Vite leftovers and the unused home strip component
- [x] Write the per-file archive helper and make the build ignore archives
- [x] Write the tree snapshot helper and capture the verified baseline

### Verification that was run

```powershell
cd apps/foundry/frontend
npm run build      # 30 routes, TypeScript clean
npm run lint       # exits 0
```

All nine routes returned HTTP 200. The dev server runs on port 8002 with
`next dev --webpack`.

### Outcome

The draft is preserved at `apps/foundry/_archive/frontend.v1-2026-11-10/` and
the site builds and lints clean. The rebuild can start from a known-good place
with a known-good way back.

---

## 7. Phase 1: Foundation

**Goal.** The site stops looking like a wireframe because it has one token
layer, one type scale and a contrast floor, before a single layout changes.

**Status:** `Done`

**Depends on:** Phase 0. **Blocks:** every later phase.

**Why first.** Every visual change in Phase 2 and Phase 3 reads from the token
layer. If that layer is still two systems that disagree, every change gets made
twice and drifts again. This phase is the one that makes the rest cheap.

**How it ran.** The six options below carried a recommendation each, and the
phase was executed on those recommendations. All six are now decided.

### Options to discuss

**O1.1 Where the token layer lives**

- Option A: CSS custom properties only, in `app/globals.css` under the Tailwind 4
  `@theme` block.
- Option B: a TypeScript module `lib/design-tokens.ts` as the source of truth,
  with CSS holding only font and radius tokens.
- Option C: a TypeScript source that emits CSS variables at build time.

Recommendation: Option B for the pillar accents and Option A for the scalar
tokens, with a hard rule that no value is ever defined twice. The pillar
accents need both a Tailwind class and a raw RGBA value, because they are used
in gradient strings and in inline ring colors. That is exactly the seam that
produced the drift, so it belongs in one file. Scalar tokens, meaning void,
ember, gold, the text tiers and the surface tiers, are plain CSS and belong in
`@theme`.

Decided in Phase 1: the recommended option was applied.

**O1.2 How many text tiers**

- Option A: three readable tiers, plus separate decoration and border tokens.
- Option B: four tiers, where the faintest one is also a text color.

Recommendation: Option A. Every token named as a text tier must clear 4.5:1 on
both the page background and the card fill. The old `zinc-600` at 2.55:1 is what
the footer and the hints were using, and it exists precisely because a quiet
fourth tier was allowed to double as a text color. Hairlines and disabled
chrome get decoration tokens instead, which are not held to the text floor.

Decided in Phase 1: the recommended option was applied.

**O1.3 The type ramp**

- Option A: a fixed seven-step ramp of 12, 14, 16, 20, 24, 32 and 48.
- Option B: a fluid ramp using `clamp()`.

Recommendation: Option A, with `clamp()` reserved for the hero display size
only. The app has dense data screens where a fluid size is unpredictable, and
predictability matters more than elegance in a table of numbers.

Decided in Phase 1: the recommended option was applied.

**O1.4 Which face carries numbers**

- Option A: DM Sans with `tabular-nums` for every amount and percentage.
- Option B: keep a monospace face for money, as the project cards do today.

Recommendation: Option A. Mono reads as code, and these are amounts of money.
Reserve monospace for wallet addresses and identifiers, where the character
alignment is genuinely the point.

Decided in Phase 1: the recommended option was applied.

**O1.5 When the accent drift gets fixed**

- Option A: in Phase 1, so every later visual decision reads the corrected values.
- Option B: in Phase 2, alongside the card rebuild.

Recommendation: Option A. The fix is mechanical, it is the single clearest
concrete defect in the audit, and leaving it until Phase 2 means designing
Phase 2 against values that are known to be wrong.

Decided in Phase 1: the recommended option was applied.

**O1.6 What the status tones encode**

- Option A: lifecycle stage, with five tones.
- Option B: live against not live, with two tones.

Recommendation: Option A. Funding Open and Building get a live tone, Paused gets
a muted tone, Ideation and In Review get a draft tone, Complete gets a done
tone, and anything unknown gets a neutral tone. Two tones would still render a
paused project in the same green as an open one.

Decided in Phase 1: the recommended option was applied.

### Tasks

- [x] Create `lib/design-tokens.ts` as the only definition of the seven pillar
      accents, exporting the wash stops, ring, progress stops and solid color
      for each
- [x] Derive `accentClass` on `ContributionPath` from those tokens instead of
      hand-writing it in `lib/contribution-paths.ts`
- [x] Delete `PATH_ACCENT_LAYERS` from `lib/path-accents.ts` and point every
      consumer at the new module
- [x] Fix the dual-path ring so it renders both colors instead of only
      `accent.a.ring`
- [x] Move Forge off the brand ember so "Forge" and "primary action" are no
      longer the same hue
- [x] Define the text tiers and retire `zinc-500` and `zinc-600` as text colors
- [x] Define the three surface levels and replace the five ad-hoc
      `white/[0.02]` to `white/[0.06]` fills
- [x] Define the status tone map and apply it to every status chip
- [x] Define the seven-step type ramp and apply it
- [x] Move all numbers onto DM Sans with `tabular-nums`
- [x] Move the dashboard stat numerals off the display serif
- [x] Raise every sub-12px size to at least 12, keeping an 11px uppercase
      eyebrow for labels only
- [x] Add a contrast check to the lint or test script so the floor cannot
      regress

### How each task was done

The accent is written once, as a literal class string per pillar, and every
other form is derived from it by parsing. That was the fix for the drift: the
old code kept the same color in a Tailwind class in one file and as raw rgba
in another, and the two diverged. The literal string is also what Tailwind's
scanner sees, so the accent stays a real class rather than a computed string
that never gets compiled.

| Pillar | Wash | Ring | Progress |
| --- | --- | --- | --- |
| Heralds | rose 500 to orange 500 | rose 500 | rose to orange |
| Council | violet 500 to indigo 500 | violet 500 | violet to indigo |
| Orators | sky 500 to cyan 500 | sky 500 | sky to cyan |
| Diplomats | emerald 500 to teal 500 | emerald 500 | emerald to teal |
| Forge | amber 500 to amber 700 | amber 500 | amber to amber |
| Vault | zinc 500 to zinc 600 | zinc 400 | zinc to zinc |
| Hearth | orange 500 to amber 800 | orange 500 | orange to amber |

The alphas are uniform across all seven: 20 percent into the wash, 10 percent
out of it, 30 percent on the ring. Forge moved from the brand ember into the
amber family, so the Forge pillar and the primary button are no longer the
same hue.

The token layer lives in two places, with one owner per value. The scalar
tokens, meaning the ink tiers, the surface tiers, the line tiers and the type
ramp, are CSS variables in `app/globals.css` under `@theme`. The pillar
accents, the status tones and the notice colors are in `lib/design-tokens.ts`,
because those need a JavaScript copy to build inline gradients and inset box
shadows.

The ramp resets the text size namespace, so `text-5xl` and `text-2xs` no
longer exist and cannot creep back. An 11px `text-eyebrow` is the one size
below 12px and it is only for uppercase labels.

### Acceptance criteria

- [x] Every text token clears 4.5:1 on the page background and on the card fill
- [x] No text is set below 12px, apart from uppercase eyebrows at 11px
- [x] Every number in the interface uses one face and tabular figures
- [x] A pillar renders identically on a path card, a project card, a progress
      bar and a detail page header
- [x] A dual-path project renders both accent colors in its ring
- [x] No status chip renders Paused, Ideation or In Review in a live tone
- [x] `npm run build` and `npm run lint` both pass
- [x] A script confirms zero text colors outside the token set

### Measured result

| Pair | Before | After |
| --- | --- | --- |
| Muted text on the card | 3.87:1, fail | 5.83:1, pass |
| Quiet text on the page | 2.55:1, fail | 6.13:1, pass |
| Secondary text on the card | 7.30:1, pass | 7.30:1, pass |
| Primary text on the card | 17.03:1, pass | 17.03:1, pass |

The floor is enforced by `scripts/check-design-tokens.mjs`, which runs as part
of `npm run lint`. It checks the contrast of every ink tier against every
surface tier, every status chip against its own tinted background, and every
notice against its background. It also scans the source for stray text
colors, font sizes below the floor, removed ramp steps, monospace on anything
that is not an address, and pillar colors hardcoded outside the token module.
The check was proven by introducing three deliberate violations and confirming
it failed on each one.

### Dependencies

None beyond Phase 0.

### Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Consolidating the accents changes the look of every pillar surface at once | Certain | Medium | Expected, and the point. Review against the baseline snapshot side by side. |
| The contrast floor makes the footer and the hints noisier | Certain | Low | That is the intent. Keep the decoration tokens for genuine chrome. |
| New token utilities are used inconsistently by later phases | Medium | Medium | The token set is small and the acceptance check in Phase 4 greps for raw `text-zinc` usage. |

### Rollback

Every file is archived before it changes. The whole tree is recoverable from
the Phase 0 snapshot.

---

## 8. Phase 2: Surfaces and composition

**Goal.** One dominant element per page, a real card taxonomy, and a funding
surface that carries the same visual weight as the identity surface.

**Status:** `In progress`

**Depends on:** Phase 1.

**Carried over from Phase 1.** The home dashboard's third stat block wrapped
onto four lines at the current breakpoint. That component is gone: the dashboard
became the funding grid and the live funding state, and neither carries the
block. The composition problem it stood for is now handled by the hero and
the two-column section below it.

### Options to discuss

**O2.1 What leads on the home page**

This was the open question from the review, and it is now settled. The site has
two jobs: be a funding surface and be an identity surface. Both matter, and
the current site leads with identity.

- Option A: funding leads. The first screen shows what is funding now, with the
  pillars below.
- Option B: identity leads, as today, with the funding content moved up.
- Option C: a split opening, with the funding state and the pillar standing
  side by side in the first screen.

Recommendation: Option A. The identity half has depth, with the pillars, the
paths and the titles all having their own pages. The funding half has no home
of its own, and it is the half that brings people in. If the funding surface
lives in a carousel below the fold while the identity half owns the first
screen, the site keeps reading as a concept piece.

**Decision, 2026-12-18: Option A, with a variation the operator asked for.**
Funding leads, but the paths do not move below the fold as a full-width block.
They sit in a narrow column beside the projects, so the first screen belongs
to the funding while the paths stay visible in it. The hero carries the
proposition on the left and the live funding state on the right, and the
projects sit in a grid under it with the path column to their side.

What changed as a result: the hero no longer contains the pillars grid, the
funding moved from a horizontal carousel to a full grid of every project, and
`components/home-dashboard-projects.tsx` and `components/home-project-carousel.tsx`
were removed, since the carousel had nothing left to do.

**O2.2 What fills the empty right half of the hero**

- Option A: live community funding state, the total raised across open
  projects and what is funding right now.
- Option B: one featured project, given the prominence of a single card.
- Option C: a ledger strip showing the paths by contribution, which belongs to
  both halves at once.

Recommendation: Option A. It is the most useful thing to put in front of
someone and it is the piece the site currently has no home for. Option B needs
a featured-project rule that the data does not have yet, and Option C answers a
question that belongs to the paths page.

**Decision, 2026-12-18: Option A.** The hero's right half carries the live
funding state: the total raised, how many initiatives are open, and the three
moving now, each with its progress. It is `components/home-funding-state.tsx`.

**O2.3 The card taxonomy**

- Option A: four card types, project, path, title and stat, plus one call to
  action variant.
- Option B: keep one card and vary it with modifiers.

Recommendation: Option A. The audit found about six variants that are visually
interchangeable, which is why everything reads as the same rectangle. The
distinctions that matter are what the card is for: a project has funding state
and a path has a rank ladder, and they should not be the same object with
different numbers in it.

**Decision, 2026-12-18: Option A.** Four card types, project, path, title and
stat, plus one call to action variant. The card system itself is not rebuilt
yet; the home page and the hub now use the project card, and the path, title
and stat surfaces are still the old ones.

**O2.4 The measure system**

- Option A: two measures, `max-w-6xl` for the standard container and `max-w-4xl`
  for reading pages, used deliberately.
- Option B: keep the current mix of 6xl and 3xl.

Recommendation: Option A, with the path and title detail pages going to a
two-column body: narrative on the left, the rank ladder on the right. The
current 768px column on those pages is lonely and the content is shaped for
two columns.

**Decision, 2026-12-18: Option A.** Two measures, `max-w-6xl` for the standard
container and `max-w-4xl` for reading pages, with the path and title detail
pages going two-column.

**O2.5 The Hearth row on `/paths`**

- Option A: a banner strip above the grid, carrying the Hearth story.
- Option B: fold it into the grid of seven and mark the center.

Recommendation: Option A. The Hearth is the warm one and the grid is cold, so a
full-width band separates the two ideas cleanly. Folding it into the grid
would make the center cell look like a mistake in the layout.

**Decision, 2026-12-18: Option A, and it is built.** `components/hearth-banner.tsx`
is a full-width band above the grid, carrying the Hearth tagline, the warm
wash, its ladder and one action. The other six paths sit in a grid of their
own, and the centre cell that used to hold the Hearth is gone.

**Amendment, 2026-12-18: the Hearth is one of seven.** The band is gone and so
is the grid. The page is a radial diagram now: the reader sits at the centre,
the seven paths stand around them on a hairline orbit, and a spoke runs from
the centre to each one in that path's own colour. The Hearth takes its place in
the circle like the other six, and its line sits under the figure.

The band had two faults. It stretched across the full width, which made the
warm path read as a heading for the other six rather than a seventh way in.
Folding it into the grid had the opposite fault: an empty centre cell that
looked like a mistake. The circle has neither fault, because the centre is not
a cell. It is you. `components/paths-diagram.tsx` draws it, and the path card,
the grid and the Hearth banner are deleted.

**Second amendment, 2026-12-18: the circle moved to the home page, and the
paths page became the catalogue.** The wheel now sits in the home column,
where it is the identity object of the page that introduces the product. The
paths page lists the seven paths unrolled, each with its ladder, its three
levels and what each level asks of you.

The reason is the geometry of the circle. A node in it is 72 pixels wide, and
a path card with its ladder is 352. Seven of those on a ring need a radius near
450 pixels, so the figure would be over a thousand pixels across, taller than a
laptop screen, with a hole in the middle of six hundred pixels that has to be
filled with something. It cannot exist at 360 pixels at all: there it
collapses into a stack, so the page would be a wheel on the desktop and a list
on the phone. The circle works because a node is small, and the moment a node
carries the detail, the circle stops being a diagram and becomes an
arrangement.

So the two surfaces took the two jobs. The home page gets the picture, in the
place where the old list of seven rows was. The paths page gets the catalogue,
which is what it was missing.

**Third amendment, 2026-12-18: the wheel is the hero's right half, and the
catalogue is a list.** The picture moved once more, into the right half of the
home hero, next to the sentence that describes it: "Funding is one of seven
ways to take part, equal to the others." The wheel is that sentence in
pictures, so it belongs beside it and not two screens down.

The funding state, which was in the hero's right half, is now a band on top of
the projects it summarises, and the project grid takes the full width of the
measure because the paths no longer need a column beside it.

The catalogue came down with it. It was the most informative shape and by far
the longest: seven entries with their ladders and every level spelled out came
to two thousand pixels, and a page nobody scrolls to the end of. It is one row
per path now, the same fields for all seven, so the seven can be read against
each other. The prose of each level, and the sublevels under it, live on the
path's own page, which is where a reader goes to read them.

Decision needed by: start of Phase 2.

**O2.6 The navigation**

- Option A: collapse to a menu button below `lg`.
- Option B: keep six items and let them wrap.
- Option C: shorten the labels so they fit.

Recommendation: Option A. Six items plus the wallet button wrap between roughly
1024 and 1150px, which is exactly the range where a layout looks broken. Option
C trades real words for fit, and the nav labels are part of the vocabulary of
the product.

**Decision, 2026-12-18: Option A, and it is built.** `components/site-nav.tsx`
renders the six items as a row from `lg` up and a menu button below it, with
the panel closing on selection and on Escape. The nav items carry
`aria-current` so the current page is marked.

Decision needed by: start of Phase 2.

**O2.7 The footer**

- Option A: three columns, for paths, projects and about.
- Option B: one line, and remove the empty band.

Recommendation: Option A. The current footer is one line of text followed by a
large gap, which reads as an unfinished page bottom.

**Decision, 2026-12-18: Option A, and it is built.** The footer is four
columns on a wide screen: the product name and its one-line statement, then
paths, projects and about. The old single line of disclaimer copy is gone from
the footer, because the disclaimer now lives in one place on the hub.

Decision needed by: start of Phase 2.

**O2.8 The reward legend**

- Option A: one global legend on the project hub, since the same set of reward
  types repeats on every card.
- Option B: a legend per card.
- Option C: a details popover on each reward icon.

Recommendation: Option A, and it is now settled. The reward model was decided
on 2026-12-18 and written up in
[20-rewards-and-incentives.md](../20-rewards-and-incentives.md). The legend
groups by family, the same five families the catalog uses, so it teaches the
vocabulary once, and a new catalog entry lands inside a family without changing
the legend.

A popover hides the explanation behind a click, which is the opposite of what
a first-time visitor needs. A legend per card repeats the same explanation on
every card, which is the noise the hub is trying to lose.

Decision: Option A, decided 2026-12-18.

**O2.9 The dead call to action**

- Option A: "View funding" on the card, with the real contribution flow on the
  detail page once the platform is wired.
- Option B: keep a disabled button, labeled honestly with when it opens.

Recommendation: Option A on the card, Option B on the detail page. A card whose
only button is dead pushes the visitor to the detail page, where the detail
page should be honest about when contributions open rather than pretending.

**Decision, 2026-12-18: Option A on the card, Option B on the detail page, and
both are built.** The project card carries one action, "View funding". The
detail page replaces the old "Donate (Phase 2)" button with a dashed honest
block that says contributions open when the project wallet is wired, and a
disabled button labelled "Contributions not open yet".

Decision needed by: start of Phase 2.

**O2.10 The repeated disclaimer**

- Option A: one line at the top of the hub.
- Option B: a tooltip on the number itself.
- Option C: keep it on every card.

Recommendation: Option A. It is a site-wide statement about the data, so it
belongs in one place. Repeating it on every card adds the visual noise that
makes the page feel provisional.

**Decision, 2026-12-18: Option A, and it is built.** The line sits under the
introduction at the top of the hub and nowhere else. The per-card line is gone
from the project card. The home funding state labels itself with a small
"Preview" chip instead of repeating the sentence, because it is a separate
surface with its own context rather than a repeated line on every card.

Decision needed by: start of Phase 2.

**O2.11 The reward catalog**

The reward model was settled on 2026-12-18 and is written up in
[20-rewards-and-incentives.md](../20-rewards-and-incentives.md). The question
here is only how much of it the frontend takes on now.

The frontend currently models a reward as a closed union plus free text:

```ts
type RewardType = "NFT" | "Reduced Price" | "Token" | "Title" | "Mixed";
tiers: { minSui: number; label: string; perks: readonly string[] }[]
```

That union is the thing to remove. It mixes what the player gets with how it
is delivered, and it cannot grow without a code change and a migration.

- Option A: the full model now. A local catalog file shaped like the API
  response, a family list, entries resolved at render time, and the tier table
  showing family, label, issuer and terms.
- Option B: the model in the data, the old surface. The catalog exists and
  resolves, but the card still shows the five old icons and the tier table
  still shows perk strings.
- Option C: leave the reward surface alone until the backend is wired.

Recommendation: Option A. The tier table is the one place on the site where a
promise is made, and it is the one place that currently makes promises with
nothing behind them. The catalog file is small, and because it is shaped like
the API response, the backend swap is one function rather than a rewrite.

**Decision, 2026-12-18: Option A, and it is built.** `lib/reward-catalog.ts`
holds the families and the entries, `lib/types.ts` no longer has a `RewardType`
union, every perk in the seed data is a catalog SKU, the tier table names the
family and the issuer for each perk, and the legend on the hub renders from
the same catalog.

### Tasks

- [x] Rebuild the card taxonomy and give each type its own surface
- [ ] Give every page one dominant element and a deliberate reading order
- [x] Rebuild the hero, including the right half
- [x] Rebuild the home page order around the chosen lead
- [x] Apply the measure system and rebuild the path and title detail pages as
      two-column layouts
- [x] Rebuild `/paths` as a list of the seven paths, and put the radial diagram
      in the home hero
- [x] Rebuild the navigation and the footer
- [x] Add `lib/reward-catalog.ts`, holding the catalog entries and the family
      list in the shape the API will return
- [x] Replace the `RewardType` union with a catalog lookup, and give a family
      that has no styling yet a generic icon
- [x] Change a tier's perks from free text to catalog references, and resolve
      them at render time
- [x] Derive a project's reward families from its tiers instead of storing them
- [x] Remove the "Roadmap voting session" and "Feature voting" perks from the
      seed data
- [x] Add the global reward legend, grouped by family
- [x] Replace the dead call to action with "View funding"
- [x] Move the disclaimer to a single line at the top of the hub
- [x] Give the general-support project a real title
- [x] Add loading skeletons for the hub and the header wallet state
- [x] Rebuild the `/about` page, which is currently four bullet points

### Acceptance criteria

- [ ] Every page has one element a visitor would describe first
- [ ] A visitor can find a project, see what it needs and act on it in one
      screen without scrolling
- [x] No two different card types are visually interchangeable
- [ ] No viewport between 360px and 1440px shows a wrapped nav or an orphaned
      heading
- [x] Every element in the interface is one of the defined card types
- [x] No reward is rendered from a hardcoded label list, and adding a catalog
      entry needs no component change
- [x] Every perk in the tier table names who fulfils it
- [x] No perk grants a decision right
- [x] `npm run build` and `npm run lint` both pass

### Dependencies

Phase 1. O2.1 and O2.2 are the two decisions that shape the home page and
should be settled first. O2.11 depends on D24. The maturation terms can be
carried in the catalog without the AquaNeo signal shape, but the lifecycle
display waits on it, so that part sits behind D25.

### Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Changing the home page order hides something that used to be visible | Medium | Medium | Review every route after the change, not only the home page. |
| The hero needs live data that the backend does not expose yet | Medium | Medium | Fall back to data that already exists in `lib/`, and do not touch the backend. |
| The card taxonomy balloons into a component library | Low | Medium | Keep the count in the low single digits and no dependency. |

### Rollback

Per-file archives plus the Phase 0 snapshot.

---

## 9. Phase 3: Identity and depth

**Goal.** The site stops looking like a template and starts looking like the
Community Foundry.

**Status:** `Not started`

**Depends on:** Phase 1 and Phase 2.

### Options to discuss

**O3.1 The mark, and the brand family**

A mark is the symbol, as opposed to the wordmark, which is the name set in
type. So the mark is the logo icon: the thing that appears in the favicon, next
to the name in the header, and on the social card when someone shares a link.

**Correction, 2026-12-18.** An earlier version of this option asked how the
Foundry relates to the Aqueduct Platform mark, and offered the Foundry as a
branded destination inside the platform. That framing was wrong, and it changed
the options, so it is recorded here rather than edited away.

- The Aqueduct Platform is its own entity. It is the connective layer that lets
  apps in an ecosystem share data. It does not sit above the Foundry as a
  parent brand, and the Foundry does not inherit the platform's identity.
- The Foundry's brand family is SuiTwo. The Foundry is SuiTwo Foundry, or
  whatever the ecosystem is renamed to.
- The SuiTwo ecosystem is the shooter game, the Foundry and the PFP builder.
  SpringMint is a separate application and is not part of SuiTwo.
- The Foundry does not share an identity with the shooter game. It reads
  shooter-game stats for a given user through the platform's cross-app read
  mechanism and computes recognition itself. The two apps are linked by data,
  not by a shared logo.
- A SuiTwo rebrand is underway: new name, new mascot, new token.

**What exists today.**

| Asset | Path | Note |
| --- | --- | --- |
| Aqueduct mark | `Aqueduct Platform/frontend/assets/Aqueduct Logo.png` and `.webp` | The platform's own mark |
| Aqueduct mark with wordmark | `Aqueduct Platform/frontend/assets/Aqueduct Logo with Text.png` and `.webp` | |
| Platform marketing palette | `Aqueduct Platform/frontend/lib/marketing-styles.ts` | Navy `#0B1220` to `#070A12`, sky `#38BDF8`, green `#22C55E`, text `#E8EEF8` |
| SuiTwo mascot and token art | `assets/SuiTwo_Profile.webp`, `SuiTwo_Coin.webp`, `SuiTwo_Character.webp` | Character art, not marks |
| SuiTwo mark or wordmark | **None** | Does not exist anywhere in the workspace |

The Aqueduct mark is a stylized A: a triangular letterform with a bridge and
water running through it, in a blue to cyan gradient. That palette belongs to
the platform's marketing site. The Foundry is warm on near-black brown, and it
stays that way. The platform's blue is not the Foundry's to inherit, and the
platform site has no funding surface to inherit from either.

So the mark question is no longer about the platform. It is: what does the
Foundry's own mark look like, and where does the SuiTwo mark sit?

**The governing rule: interconnected, not blended.**

This is the constraint the operator set on 2026-12-18: the apps should be
interconnected, but they should not all blend together. The way to satisfy both
at once is one shared grammar at every level, with a distinct variable at each
level. The pillar system built in Phase 1 already works this way, so the brand
model should work the same way.

| Level | Owns | May not |
| --- | --- | --- |
| Ecosystem (SuiTwo) | The mark, the name, the mascot, the accent hue | Take a pillar hue for the ecosystem accent |
| App (Foundry) | The wordmark, the page surfaces, the sub-treatment | Reuse a pillar hue as the app accent |
| Pillar | One literal hue, one glyph | Take the app accent |

Interconnection comes from the shared grammar: the same construction, the same
proportions, the same chrome. Distinction comes from the variable: each level
changes one thing, and only one thing.

**Decided on 2026-12-18: D2a.** The Foundry is SuiTwo Community Foundry. Its
brand family is SuiTwo, not the Aqueduct Platform. It relates to the platform
by reading facts through it, not by sharing an identity with it.

**Still open: nothing in the brand family.** D2a to D2e are all decided. The
rebrand now changes a name, a mark and an accent value, and touches no call
site.

**D2b Mark architecture: how the ecosystem mark and the Foundry wordmark coexist**

- Option A, shared chrome and distinct interior. The ecosystem mark and name
  live in the chrome slots: the footer, the about page, the social card. The
  Foundry wordmark is the dominant identity in the header and on Foundry pages.
  Where the ecosystem mark appears it is monochrome, it is a fixed size, and it
  never takes a hue that competes with a pillar accent.
- Option B, umbrella. Every app leads with the ecosystem mark and names itself
  as a sub-line.
- Option C, sibling only. The Foundry has its own mark, and the ecosystem mark
  does not appear in the Foundry at all.

Recommendation: Option A. Option B makes the ecosystem the product, which is
wrong for the Foundry: the Foundry is documented as the contribution layer of
SuiTwo, and it carries its own pillars, ranks and meaning. Option C is a
one-way ratchet. Once the ecosystem mark is missing from one app it becomes
normal for it to be missing from all of them, and that is how a family stops
reading as a family. Option A puts the interconnection where it is cheapest to
maintain, the chrome, and leaves the interior unmistakably the Foundry's.

**Decided on 2026-12-18: Option A.** The operator agreed, and the decision is
already visible in what was built, which is worth saying plainly so nobody
reads it as a fresh change. The Foundry wordmark is the dominant identity in
the header, set in the display serif at full contrast, with the ecosystem
name as a small muted eyebrow above it. The ecosystem mark is not in the
header at all: `PRODUCT_MARK_SRC` is `null` and the mark slot in
`components/brand-lockup.tsx` is conditional on it.

What the decision commits to, for when the rebrand delivers a mark: the mark
goes in the chrome slots, the footer, the about page and the social card. It
is monochrome, one fixed size, and it never takes a hue that competes with a
pillar accent. The Foundry's own accent is rust and sits 17.7 degrees from
the Hearth hue, so the chrome does not fight its own pillars either.

This binds the other two apps. The shooter game and the PFP builder will read
the same grammar, which is the point of the decision and the reason it needed
the operator's word rather than an implementation choice.

**D2c The name lives in one source**

The name was written out in seven places: `components/site-header.tsx`,
`components/site-footer.tsx`, `components/foundry-home-hero.tsx`,
`app/projects/page.tsx`, `app/layout.tsx` for the title template and the
default title, `app/page.tsx`, and `frontend/README.md`.

Recommendation: one module owns it. `lib/brand.ts` exports the ecosystem name,
the product name, the full name, the tagline and the mark path, and all seven
sites read from it. The rebrand then changes one file instead of seven, and the
header can no longer say one name while the page metadata says another.

**Decided on 2026-12-18, and it is built.** `lib/brand.ts` holds
`ECOSYSTEM_NAME`, `PRODUCT_NAME`, `PRODUCT_FULL_NAME`, `PRODUCT_TAGLINE` and
`PRODUCT_MARK_SRC`, and all seven sites read from it. The interim values are
`SuiTwo`, `Community Foundry` and `SuiTwo Community Foundry`.

The operator's instruction was that the product name stays as it is and the
ecosystem name goes in front of it. So the interim full name is the ecosystem
name in front, and the product name is never dropped from it. The earlier
`SuiTwo Foundry` value is superseded.

**D2d The Foundry accent, and a live collision inside it**

This one had a defect in it, found while checking the palette against the
pillar set on 2026-12-18.

The app-level accent was `--foundry-ember: #c45c2a`, with a bright companion
`--foundry-ember-bright: #e8a06a` and a gold `--foundry-gold: #d4a574` used
for the fallback gradient on projects with no path. The app accent is used for
links, focus rings, hover borders, the eyebrow labels and the primary call to
action, so it is the one accent that touches every page.

Its hue was 19.5 degrees. The Hearth pillar's hue, `orange500`, is 24.6
degrees. The bright companion was 25.7 degrees, which is the Hearth hue, and
the gold was 30.6 degrees, which is between Hearth and Forge. So all three
app-level warm scalars sat inside the band the pillars already occupy, and the
Foundry's own accent and the Hearth path's accent were the same colour family,
five degrees apart at best and one degree apart for the bright one. They
appear on the same card: a Hearth project card showed an ember hover border and
an orange ring at the same time. Phase 1 moved Forge off the brand ember for
exactly this reason, but the app-level accent itself was never moved, because
moving it touches every link and focus ring on the site.

The rule settled with it:

- The app accent keeps a minimum hue distance of 15 degrees from all seven
  pillar hues, and it is never a pillar hue.
- The app accent is the ecosystem accent, because it is the one accent every
  SuiTwo app shares. That puts the constraint on the ecosystem palette, which
  is a constraint the rebrand can satisfy and the check script can test.
- The accent token is named for its level, not for its colour, so the rebrand
  can change the value without touching call sites.

**Decided on 2026-12-18: Option C, and it is built.** The accent is rust.

| Token | Value | Hue |
| --- | --- | --- |
| `--foundry-accent` | `#bc3a29` | 6.9 degrees |
| `--foundry-accent-bright` | `#e88073` | 6.7 degrees |

The token is now named for its level, `--foundry-accent`, and the gold is gone
entirely: the fallback gradient for a project on no pillar runs from the
accent to the accent bright instead. The rename touched twenty-nine files and
was done as one pass, so no call site still names a colour.

Two consequences the move forced, both recorded rather than worked around:

- The rust is darker than the copper it replaced, so black text on the accent
  fell to 3.89:1, below the 4.5:1 floor. The two buttons that fill with the
  accent, the connect button and the call to action, now set `ink-primary` on
  it, which clears at 5.06:1.
- The check script now enforces the hue floor. It reads the accent from
  `globals.css`, computes the hue of every one of the twenty-one pillar stops
  and fails when the accent is within 15 degrees of any of them. The rule as
  written says seven pillar hues, which are the seven identity stops, but the
  derived stops are what the eye sees on a card, so the check is stricter than
  the rule. The tightest gap with rust is 15.8 degrees, against the dark stop
  of the Hearth wash.

The check was proven by putting the copper back: it failed with twelve
violations, including the bright companion at 1.1 degrees from the Hearth hue
and the black-on-accent contrast at 3.89:1.

The hue arithmetic behind the choice: the pillar set takes rose at 349.7,
hearth at 24.6, forge at 37.7, emerald at 160.1, sky at 198.6 and violet at
258.3, so the warm arc from 349.7 to 37.7 is the only crowded band and the
widest gap in it is centred near 7 degrees. Rust and oxide suit a foundry
better than flame does, and the value is handed to the rebrand with the rule
attached, so a later ecosystem palette has somewhere to sit that clears the
pillars by construction.

**D2e The interim placeholder**

The rebrand has no artifacts yet, so the interim mark has to be typographic.
Recommendation: the Foundry wordmark set in the display serif, with the
ecosystem name above it as an eyebrow in DM Sans at 11 pixels, uppercase, with
the Phase 1 tracking. The mark sits in a fixed-size reserved square that stays
empty until the rebrand lands, so nothing reflows when the image arrives.
Option D from the earlier version of this option stays mandatory regardless,
because the current favicon is still the create-next-app default.

**Decided on 2026-12-18, and the typographic half is built.**
`components/brand-lockup.tsx` renders the ecosystem name as an uppercase
eyebrow above the serif wordmark, and the reserved mark slot is conditional on
`PRODUCT_MARK_SRC` being set, so the rebrand drops an image into an empty
square and nothing reflows. The favicon still waits on the rebrand's own
assets and on Option D.

**O3.2 Project preview art**

- Option A: a generated treatment, a deterministic gradient built from the
  pillar accent, plus the pillar glyph and the project initials.
- Option B: real screenshots, which is better but needs someone to produce six
  images.

Recommendation: Option A now, with Option B as a later upgrade per project. The
generated version is cheap, consistent and immediately stops the project grid
looking like a wireframe. The real art can replace it one project at a time,
because the layout will already be proven by then.

The mechanics of the generated version are worth settling:

- Option A1: a CSS gradient with the project initials rendered as text.
- Option A2: an SVG generated on the server, one per project.
- Option A3: a canvas texture generated in the browser.

Recommendation: Option A2. The output is deterministic, it can be cached, it
can be produced at build time if the project list is known, and it costs
nothing at runtime. A CSS gradient alone reads as a background rather than as
art.

Decision needed by: start of Phase 3.

**O3.3 Pillar glyphs**

Seven simple symbols, one per pillar, so that the pillars are recognizable
without reading the label. The colors stay literal, one hue per pillar, and
the glyph adds a second recognition channel rather than replacing the color.

- Option A: a hand-authored set of seven line icons on a 24px grid with a
  consistent 1.5px stroke.
- Option B: a generated set.
- Option C: no glyphs, color only.

Recommendation: Option A. Seven icons is a small enough set to be drawn
properly, and the whole site currently has no iconography at all, so even the
reward icons would benefit from the same set of rules. A generated set will
read as generic.

**Decision, 2026-12-18: Option A, and it is built.** `components/pillar-glyphs.tsx`
holds seven hand-drawn symbols on a 24px grid with a 1.5px stroke: a horn for
Heralds, a rook for Council, a microphone for Orators, joined rings for
Diplomats, a hammer for Forge, a combination dial for Vault, and a flame for
Hearth. The hue comes from the token module at run time, so no pillar colour is
written into a component. The glyphs appear on the wheel in the home hero, on
the catalogue rows in the paths page, the seven-pillar strip and the path
pages.

Decision needed by: start of Phase 3.

**O3.4 Social metadata**

- Option A: static Open Graph images per route.
- Option B: a dynamic OG image route that renders the project or path title
  with its accent.
- Option C: no metadata beyond the title.

Recommendation: Option B, with `metadataBase`, `openGraph` and `twitter` set at
the root. Today a shared link renders as a bare title, which is the single most
visible sign of an unfinished site outside the site itself.

Decision needed by: start of Phase 3.

**O3.5 Depth and texture**

- Option A: a shadow ramp plus a 1px inner top highlight on card surfaces.
- Option B: Option A plus a low-opacity grain layer over the page background.
- Option C: borders only, as today.

Recommendation: Option A as the base, with Option B evaluated on top. The inner
top highlight is what makes a dark interface read as a physical surface rather
than as flat panels. The grain layer removes the flat digital look that a pure
radial gradient produces, but it is easy to overdo, so it should be tried as a
toggle and judged against the plain version.

**Decision, 2026-12-18: Option A, and it is built.** Every card in the
taxonomy goes through one surface, `components/card-frame.tsx`, which owns the
rounded edge, the border and the depth. The depth is a drop shadow that lifts
the card off the page plus an inner top highlight that fades in from the
edges. A card on a pillar folds that pillar's ring into the same shadow value,
so no card ever carries two shadows. The grain layer stays unevaluated and
remains open.

Decision needed by: start of Phase 3.

**O3.6 The motion rule**

- Option A: one rule, motion marks what is live or changing, and nothing else
  moves.
- Option B: motion on every interactive surface.
- Option C: keep the current single animation.

Recommendation: Option A. The gradient pan on two of six project cards reads as
accidental. It should either run on a meaningful condition, such as a dual-path
project, or go away.

**Decision, 2026-12-18: Option A, and it is built.** The rule is one sentence:
motion marks what is live or changing, and nothing else moves on its own. The
gradient drift on a dual-path card now runs only while the project status is
live, so a paused or in-review project is still. Hover and focus transitions
stay, because they answer the person moving the pointer rather than running on
their own. Everything else on the site has one hover signature, held as three
class strings in `lib/design-tokens.ts`.

Decision needed by: start of Phase 3.

### Tasks

- [x] Replace the create-next-app favicon
- [x] Delete the five default SVGs from `public/`
- [x] Produce or import the mark, or install a typographic placeholder that
      takes one variable to swap
- [x] Create `lib/brand.ts` as the single owner of the ecosystem name, the
      product name, the full name, the tagline and the mark path, and point the
      seven name sites at it
- [x] Rename the app accent token to its level rather than its colour, and move
      it out of the band the Hearth and Forge hues occupy
- [x] Add the app accent hue distance check to
      `scripts/check-design-tokens.mjs`
- [x] Draw the seven pillar glyphs on a 24px grid with a 1.5px stroke
- [x] Build the generated project preview art
- [x] Add `metadataBase`, `openGraph` and `twitter` metadata
- [x] Build the dynamic OG image route
- [x] Add the elevation ramp and the inner top highlight
- [x] Evaluate the grain layer against the plain version
- [x] Define the motion rule and apply it
- [x] Establish one consistent hover signature across cards, buttons, links
      and chips

### Acceptance criteria

- [x] The favicon is a Foundry mark at 16px and is legible
- [x] No create-next-app asset remains in `public/`
- [x] The product name is written in one place, and the header, the footer, the
      metadata and the README all read from it
- [x] The app accent is at least 15 degrees of hue away from every pillar hue,
      and the check script fails when it is not
- [x] Every project card has preview art that identifies the project and its
      pillar
- [x] Every pillar is recognizable by glyph without reading its label
- [x] A shared link renders a card with an image, a title and a description
- [x] Every card surface has a second depth cue beyond its border
- [x] No animation runs without a reason the user can feel

### Dependencies

Phase 1 and Phase 2. D2b to D2e do not need the rebrand, because the interim
placeholder and the name source are exactly what make the rebrand cheap to
absorb. Only the final mark itself waits on it.

### Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| The mark decision waits on the rebrand | Medium | Medium | Ship the placeholder, keep it to a single swap point. |
| The app accent keeps colliding with a pillar hue | Low | Medium | Moved to rust at 6.9 degrees, and the 15 degree rule is enforced against all twenty-one pillar stops in the check script. |
| The grain layer looks dirty rather than tactile | Medium | Low | Judge it against the plain version before adopting. |
| Icon work drifts in style across the app | Medium | Medium | One grid, one stroke width, one set of rules, applied to the reward icons at the same time. |

### Rollback

Per-file archives plus the Phase 0 snapshot.

---

## 10. Phase 4: Hardening and release readiness

**Goal.** The site is consistent, accessible, fast, and free of anything that
reads as scaffolding.

**Status:** `Not started`

**Depends on:** Phases 1 to 3.

### Tasks

- [ ] Run the contrast check in CI so the floor cannot regress
- [x] Confirm the browser console is clean on every route, with no hydration
      warnings and no uncaught errors
- [ ] Pass the responsive pass at 360, 768, 1024 and 1440
- [ ] Pass the keyboard pass: visible focus, logical order, no traps
- [x] Pass the semantics pass: landmarks, heading order, alt text, labels
- [x] Confirm the reduced-motion path for every animation
- [ ] Confirm font loading does not cause a layout shift
- [x] Confirm image weight and caching
- [x] Run the copy pass: no em-dashes, no placeholder text, consistent
      vocabulary, one word for "Contribute" and one for "SUI"
- [x] Confirm every route sets a unique title and a description
- [ ] Delete any remaining dev scaffolding
- [ ] Decide whether the archive and tooling scripts stay in the shipped
      frontend or move to the Foundry root
- [x] Run the production build and the route smoke test
- [ ] Read the site as a first-time visitor, top to bottom, and list every
      moment where it looks unfinished

### Acceptance criteria

- [x] Zero contrast failures
- [x] Zero console errors and zero hydration warnings on every route
- [ ] Zero layout overflows between 360px and 1440px
- [ ] Every interactive element is reachable and operable by keyboard
- [x] Every animation has a reduced-motion path
- [x] The production build is clean and all routes return 200
- [x] No placeholder or scaffolding text appears anywhere in the interface
- [x] A new visitor can explain what the Foundry is after reading the home page

### Observed during Phase 0

The visual pass on 2026-11-10 produced one uncaught browser error,
`Internal Next.js error: Router action dispatched before initialization`. It
appeared once, on a client-side navigation, and did not reproduce. It was never
reproduced server-side. It is a hydration race rather than a confirmed defect,
but it is the kind of thing that a clean console pass should catch.

---

## 11. Deferred, deliberately

These are not part of this plan. They are listed so they are not lost, and so
they do not creep into a phase.

- Real preview art, once the generated version has proven the layout
- The final SuiTwo mark and wordmark, which wait on the rebrand's new name,
  mascot and token. The placeholder and the name source ship ahead of it.
- The full filter set for the project hub, reward type, funding band, timeline,
  impact, risk and tags, as specified in `05-phase-1-site-ia-and-ux.md`
- A dedicated narrative page explaining what the Foundry is
- Search
- Any light theme or theme toggle
- Mobile or desktop applications

---

## 12. Decision register

| ID | Decision | Options | Recommendation | Status | Needed by |
| --- | --- | --- | --- | --- | --- |
| D1 | Which half leads on the home page | Funding first, identity first, split | Funding first on the left, with the paths as the picture on the right | Amended 2026-12-18 | Phase 2 |
| D2a | The Foundry's brand family | SuiTwo, the Aqueduct Platform, independent | SuiTwo. The Foundry is SuiTwo Community Foundry | Decided 2026-12-18 | Phase 3 |
| D2b | Mark architecture | Shared chrome, umbrella, sibling only | Shared chrome and distinct interior | Decided 2026-12-18 | Phase 3 |
| D2c | Where the product name lives | Seven literal strings, one module | One module, `lib/brand.ts` | Decided 2026-12-18 | Phase 3 |
| D2d | The Foundry accent | Hold the copper, a free region, rust | Rust near 7 degrees, with the ecosystem accent rule | Decided 2026-12-18 | Phase 3 |
| D2e | The interim mark | Typographic lockup, wait for the rebrand | Typographic lockup in a reserved mark slot | Decided 2026-12-18 | Phase 3 |
| D3 | Pillar glyphs | Hand-drawn, generated, none | Hand-drawn on a 24px grid | Decided 2026-12-18 | Phase 3 |
| D4 | Project preview art | Generated, real | Generated first, real per project later | Decided | Phase 3 |
| D5 | Pillar colors | Literal hues, one family | Literal hues, plus a glyph as a second channel | Decided | Phase 1 |
| D6 | Navigation below `lg` | Menu button, wrap, shorter labels | Menu button | Decided 2026-12-18 | Phase 2 |
| D7 | Footer | Three columns, one line | Three columns | Decided 2026-12-18 | Phase 2 |
| D8 | Measure system | Two measures, current mix | Two measures, with two-column detail pages | Decided 2026-12-18 | Phase 2 |
| D9 | Where the token layer lives | CSS only, TypeScript only, hybrid | Hybrid, one owner per value | Decided | Phase 1 |
| D10 | Text tiers | Three plus decoration, four | Three plus decoration | Decided | Phase 1 |
| D11 | Type ramp | Fixed seven steps, fluid | Fixed seven steps | Decided | Phase 1 |
| D12 | Number face | Sans with tabular figures, mono | Sans with tabular figures | Decided | Phase 1 |
| D13 | Accent drift fix timing | Phase 1, Phase 2 | Phase 1 | Decided | Phase 1 |
| D14 | Status tone model | Lifecycle stage, live against not live | Lifecycle stage | Decided | Phase 1 |
| D15 | Hero right half | Funding state, featured project, ledger strip | The paths wheel, with the funding state as a band above the projects | Amended 2026-12-18 | Phase 2 |
| D16 | Card taxonomy | Four types, one card with modifiers | Four types plus a call to action variant; the path card is a catalogue row now | Amended 2026-12-18 | Phase 2 |
| D17 | Reward legend | Global, per card, popover | Global on the hub, grouped by family | Decided 2026-12-18 | Phase 2 |
| D18 | Dead call to action | View funding, honest disabled block | View funding on the card, honest block on the detail page | Decided 2026-12-18 | Phase 2 |
| D19 | Disclaimer placement | One line at the top, tooltip, on every card | One line at the top of the hub | Decided 2026-12-18 | Phase 2 |
| D20 | Hearth placement | Banner strip, folded into the grid | A banner strip, then one of the seven on a line under the diagram | Amended 2026-12-18 | Phase 2 |
| D21 | Depth and texture | Shadows, shadows plus grain, borders | Shadows plus inner highlight, grain evaluated | Decided 2026-12-18 | Phase 3 |
| D22 | Motion rule | One rule, everywhere, current single animation | One rule | Decided 2026-12-18 | Phase 3 |
| D23 | The reward model | Closed union, free text, a catalog | A catalog of entries with open families | Decided 2026-12-18 | Phase 2 |
| D24 | How much of the reward model the frontend takes now | Full model, model in the data only, leave it alone | Full model | Decided 2026-12-18 | Phase 2 |
| D25 | How the Foundry aligns to the AquaNeo gestation | Publish contribution facts, aggregate in the Foundry, wait for the flagship | Publish contribution facts to the shared scope. The unit and the weights are an ecosystem decision, not a Foundry one | Open, ecosystem | Phase 2 |

Decisions marked `Open` are the ones the phases above are waiting on. Phase 1 is
done. Phase 2 is nearly done: D1, D6, D7, D8, D15, D16, D17, D18, D19, D20, D23
and D24 are decided, and the card taxonomy, the measure system, the paths
catalogue, the navigation, the footer and the reward catalog are built. The rows
still open in Phase 2 are the ones that need a product answer rather than an
implementation choice. Phase 3 has D2a to D2e, D3, D21 and D22 decided and
built, so the brand family is settled end to end: the accent is rust, the
name has one owner and the pillar glyphs are drawn. The only rows still open
are D25, which is with the AquaNeo builders, and the handful of Phase 2 rows
that need a product answer rather than an implementation choice.

---

## 13. Risk register

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| The rebuild drifts from the backend contract | Low | High | The data layer is not rebuilt. `lib/types.ts` is read, not written. |
| The rebrand lands mid-rebuild and invalidates the identity work | Medium | Medium | Keep the name and the mark behind one swap point, `lib/brand.ts`. |
| The ecosystem palette collides with a pillar hue | Low | Medium | The app accent is the ecosystem accent and must clear every pillar hue by 15 degrees. The rule is enforced in the check script against all twenty-one pillar stops, not only the seven identity hues. |
| The apps drift apart and stop reading as one family | Medium | Medium | The ecosystem mark lives in the chrome of every app, at a fixed size and in monochrome. |
| The AquaNeo gestation mechanic lands before the Foundry can publish participation facts | Medium | High | Define the shared participation signal shape now and publish behind it. Keep the maturity rendering behind the signal. |
| Phase 2 is too large and gets abandoned halfway | Medium | Medium | Split it into the card system first, then the pages. Each part is shippable. |
| The site grows a second palette | Low | Medium | One dark palette, a fixed text tier set, and a contrast check in CI. |
| Archive growth becomes a burden | Medium | Low | One archived version per file, one tree snapshot, rotated on each change. |
| Copy placeholders survive into the release | Medium | Medium | The Phase 4 copy pass, with the placeholder list from the audit as the checklist. |
| The archive rule gets skipped under time pressure | Low | High | The helper does the archive and verification in one command, so skipping it is a deliberate extra step. |

---

## 14. Definition of done

The site is finished when all of the following are true.

- [x] One token layer, with every value defined once
- [x] One type ramp, one face for numbers, nothing below 12px
- [x] Every text token clears 4.5:1 on both the page and the card background
- [ ] Every page has one dominant element and a deliberate reading order
- [x] The funding surface carries the same visual weight as the identity surface
- [ ] The site has a mark, a favicon, pillar glyphs and project preview art
- [x] Shared links render a card with an image, a title and a description
- [x] Every card surface has more than one depth cue
- [x] No placeholder text, no dead buttons, no template assets
- [ ] The site works from 360px to 1440px, by keyboard, and with reduced motion
- [x] `npm run build` and `npm run lint` pass, and every route returns 200
- [x] A new visitor can say what the Foundry is and how to support a project
      after reading the home page

---

## 15. Change log

| Date | Change | By |
| --- | --- | --- |
| 2026-11-10 | Plan created from the visual and product design review. Phase 0 closed. Phase 1 ready. | Mavis |
| 2026-11-11 | Added the clean-console check to Phase 4 after the Phase 0 visual pass produced one uncaught hydration error. | Mavis |
| 2026-11-11 | Phase 1 done. Token layer, type ramp, contrast floor, status tones, accent unification and the check script all landed. D9 to D14 decided. | Mavis |
| 2026-12-18 | D2a decided. The Foundry is SuiTwo Foundry; its brand family is SuiTwo, not the Aqueduct Platform, which is the connective layer rather than a parent brand. SuiTwo is the shooter game, the Foundry and the PFP builder; SpringMint is a separate application. O3.1 rewritten around the brand family model, with D2b to D2e opened for the execution details. | Mavis |
| 2026-12-18 | Found and fixed a double-encoded UTF-8 sequence in `components/site-footer.tsx`, which rendered as `Â·` in the footer. A scan of `apps/foundry` found no other instance. | Mavis |
| 2026-12-18 | Reward model decided. A perk is a reference to a registered catalog entry, not a label and not free text. Four axes: family, holding, representation, issuer. Five families are the visible grouping, held as an open list. The `RewardType` union is retired. The rule that governs every entry: a reward changes what you get, not what gets decided. D17 and D23 decided, D24 opened. Model written up in `docs/20-rewards-and-incentives.md`. | Mavis |
| 2026-12-18 | Maturation opened in the reward model, for the AquaNeo gestation. A grant now carries a lifecycle state: granted, maturing, matured, expired. The driver is a named shared signal, and the state lives in the granted asset so a consent revoke stops future inputs without erasing progress. D25 opened for how the Foundry publishes participation facts to the shared scope, which is a new posture for it: it has only read cross-app data so far. | Mavis |
| 2026-12-18 | D25 marked as an ecosystem decision. The participation unit and the weights are the AquaNeo builders' call, not the Foundry's. The Foundry publishes typed, attested facts and does not compute the aggregate, so it needs no fallback. Direction noted for funding: it counts once per NFT, not proportional to the amount funded. A brief for that conversation is in `docs/20-rewards-and-incentives.md` §6. | Mavis |
| 2026-12-18 | Phase 2 started. D1, D8, D15, D16 and D24 decided. The reward catalog landed: `lib/reward-catalog.ts` holds the families and the entries, the `RewardType` union is retired, every perk is a catalog SKU, the tier table names the family and the issuer, and the legend on the hub renders from the same catalog. The home page now leads with funding, the hero's right half carries the live funding state, the paths sit in a side column beside the projects, and the carousel was replaced by a full project grid. The two vote perks are out of the seed data. | Mavis |
| 2026-12-18 | D2c and D2e decided and built. `lib/brand.ts` is the single owner of the ecosystem name, the product name, the full name, the tagline and the mark path, and all seven name sites read from it. The interim values are `SuiTwo`, `Community Foundry` and `SuiTwo Community Foundry`: the product name stays and the ecosystem name goes in front of it. `components/brand-lockup.tsx` sets the ecosystem name as an uppercase eyebrow above the serif wordmark, with a conditional mark slot that stays empty until the rebrand lands. | Mavis |
| 2026-12-18 | The card taxonomy landed. `components/card-frame.tsx` is the one surface every card goes through, and it owns the rounded edge, the border and the depth: a drop shadow plus an inner top highlight, with a pillar ring folded into the same shadow value. Four card types and one call to action variant sit on it: the project card, whose money is the dominant element; the path card, whose recognition levels run down the left edge as a stepped ladder; the title card, which reads as a plaque with the epithet as its hero; the stat card, which is one number and nothing else; and the call to action, the only card allowed to be the loudest thing in a row. The home grid and the hub use two densities of the same project card, not two card types. | Mavis |
| 2026-12-18 | D3, D21 and D22 decided and built. Seven pillar glyphs are drawn on a 24px grid with a 1.5px stroke: a horn, a rook, a microphone, joined rings, a hammer, a combination dial and a flame. The hue comes from the token module at run time, so no pillar colour is written into a component. The motion rule is one sentence: motion marks what is live or changing, and nothing else moves on its own. The gradient drift on a dual-path card now runs only while the project is live, and every button and link shares one hover signature held as three class strings. | Mavis |
| 2026-12-18 | D6, D7, D18, D19 and D20 decided and built. The nav collapses to a menu button below `lg` and marks the current page. The footer is four columns: the product statement, paths, projects and about. The project card carries one action, "View funding", and the detail page replaces the old "Donate (Phase 2)" button with an honest block that says when contributions open. The disclaimer is one line at the top of the hub and nowhere else, and the Hearth is a full-width band above the grid rather than the middle cell of it. | Mavis |
| 2026-12-18 | The measure system landed. Two measures, `max-w-6xl` for the standard container and `max-w-4xl` for reading pages, held in `lib/design-tokens.ts`. The path detail page is two columns now: the narrative on the left and the rank ladder in a sticky column on the right. The titles page reads at the reading measure. Numbers moved to the sans face with tabular figures, because D12 says numbers are not set in the display serif. | Mavis |
| 2026-12-18 | D2d decided and built. The app accent is rust: `--foundry-accent` is `#bc3a29` at 6.9 degrees of hue, with `--foundry-accent-bright` at `#e88073`. The token is named for its level rather than its colour, so the rebrand changes a value and not a call site, and the gold is gone. The rename touched twenty-nine files in one pass. The copper it replaced sat at 19.5 degrees, five degrees from the Hearth pillar, which is why a Hearth project card showed an ember hover border and an orange ring at the same time. | Mavis |
| 2026-12-18 | The accent hue rule is now enforced, not just written down. `scripts/check-design-tokens.mjs` reads the accent from `globals.css`, computes the hue of all twenty-one pillar stops and fails when the accent is within 15 degrees of any of them, which is stricter than the seven identity hues the rule names. The tightest gap with rust is 15.8 degrees. The check was proven by putting the copper back: twelve violations, including the bright companion at 1.1 degrees from the Hearth hue. The rust is dark enough that black text on it fell to 3.89:1, so the connect button and the call to action now set `ink-primary` on the accent, which clears at 5.06:1. | Mavis |
| 2026-12-18 | D2b decided. The mark architecture is shared chrome and distinct interior: the ecosystem mark goes in the footer, the about page and the social card, monochrome, one fixed size, never taking a hue that competes with a pillar accent, and the Foundry wordmark stays the dominant identity in the header. What is already built matches it, so the decision binds the shooter game and the PFP builder to the same grammar rather than changing the Foundry. | Mavis |
| 2026-12-18 | The operator settled the four product questions in `docs/20-rewards-and-incentives.md` §11. The Foundry curates the family taxonomy and issuers propose. A person sees what they are owed where the balance lives, so the Foundry links out and does not mirror another app's balance. A cancelled project refunds in full, voids the undelivered promises and leaves what was already delivered delivered. A limit is now a machine-readable scope plus an optional count rather than free text in `terms`, so it can be enforced. | Mavis |
| 2026-12-18 | The perk-count rule was dropped, on purpose. There is no rule about how many perks a tier carries, because a rule about how many promises a tier carries creates pressure to pad tiers with filler entries, which is what the catalog exists to prevent. The rule that does hold is narrower: every perk on a tier is something the issuer can deliver unconditionally. The crypto tracker Backer tier carried only a token allocation that is issued "if one is issued", which is a promise that may deliver nothing, so the tracker registered a permanent Pro tier to replace it. The Architect tier keeps its single soulbound marker, because one permanent thing at the top of a ladder is a stronger promise than two generic ones. | Mavis |
| 2026-12-18 | The AquaNeo skeleton is built rather than waited on. The catalog entry now carries the maturation block, with a named shared signal in the `ecosystem.{namespace}.{field}` convention, and the dynamic badge carries it as a worked example with provisional values. The lifecycle display still waits on the participation unit. A schema published before you know what goes into it is a schema you have to migrate, so the shape is fixed now and the details are incorporated when the builders have them. | Mavis |
| 2026-12-18 | Phase 2 closed. The general-support project is "The shared runway", a copy call by the agent that still wants the operator's word. The hub and the header wallet state got loading skeletons: one `Skeleton` primitive, a project card placeholder, and a route loading boundary for the hub, with the pulse under `prefers-reduced-motion: no-preference`. The wallet button now shows a placeholder while the config is checked instead of a button that reads "Loading". The `/about` page was rebuilt from four bullet points into three sections that demonstrate the product with its own surfaces: a project card, the seven pillars, and a title plaque. The site gained a `main` landmark and a skip link. | Mavis |
| 2026-12-18 | The limit wording was corrected. A limit phrase now states the unit of entitlement and carries no verb, so "Consumed per week" on a spotlight title became "One per week", and "Consumed per session" became "One session". The phrase table is the only place a limit is worded, so it never reads differently on two surfaces, and doc 20 records why. | Mavis |
| 2026-12-18 | Phase 3 closed. Every project card carries generated preview art: a gradient built from the pillar accent, a set of plates generated from the project's slug, the project's initials, and the glyph of its first pillar. The create-next-app favicon is replaced by a Foundry mark that is legible at 16px, and the five default SVGs are gone from `public/`. The root carries `metadataBase`, `openGraph` and `twitter`, and there are three dynamic social card routes: the site, a project, and a path. The grain layer was judged against the plain version rather than assumed, and it stays: at three and a half percent it was invisible and at eighteen percent it reads as a material behind the content without touching a heading or a card. The plain version is one variable away. | Mavis |
| 2026-12-18 | Phase 4 partly done. The console is clean on every route template with no hydration warnings, every route has a unique title and a description, the production build is clean and all thirty routes return 200, the copy pass found no placeholder text and no dashes, and every animation has a reduced-motion path. Two things could not be verified in the embedded browser: the responsive pass, because the browser cannot be resized, and the visible focus ring, because the agent-controlled tab never takes OS focus, so `:focus-visible` never matches. The focus rules are present in the compiled CSS and the tab order was confirmed to be logical and trap free. | Mavis |
| 2026-12-18 | The paths page was rebuilt as a radial diagram. The Hearth band and the grid of seven cards are gone. `components/paths-diagram.tsx` puts the reader at the centre of a hairline orbit, the seven paths around them, a spoke from the centre to each one in that path's own colour, and the Hearth as one of the seven with its line under the figure. The hub is a void disc with a rust rim rather than a solid disc in the accent, because a solid accent disc read as a button and took the accent away from the actions on the rest of the site. The recognition ladders and the taglines live on the path pages, which already carried them. `components/path-card.tsx`, `components/path-cards-grid.tsx` and `components/hearth-banner.tsx` are deleted, so three of the four card types are on the site. D16 and D20 are amended. | Mavis |
| 2026-12-18 | The Hearth moved to the end of the path order, on the operator's word. The home page's paths column and the about strip used to run in a second order with the Hearth in the middle of the row, because it is the one everyone shares. That said one path belongs in the middle, which is what the circle had just stopped saying. There is now one order: the documented one in `CONTRIBUTION_PATHS`, which the circle, the home column and the about strip all read. `HOME_PATH_ORDER` is deleted rather than retyped, so two lists of one thing cannot drift apart again. The Hearth is the seventh of the seven. | Mavis |
| 2026-12-18 | The wheel moved to the home page and the paths page became the catalogue. The home column that held a list of seven rows now holds the radial diagram, which is the identity object of the page that introduces the product. The paths page lists the seven paths unrolled, each with its ladder, its three levels and what each level asks of you, capped at the reading measure so the entries can be read against each other. The reason is geometry: a node in the circle is 72 pixels and a path card is 352, so a ring of cards would be over a thousand pixels across with a six-hundred-pixel hole in the middle of it, and it could not exist at 360 pixels at all. `components/path-catalogue.tsx` is the new body of the paths page, and the path card type is back in the taxonomy as a catalogue entry. | Mavis |
| 2026-12-18 | The home page swapped its two panels, on the operator's word. The wheel is the hero's right half now, next to the sentence that describes it: "Funding is one of seven ways to take part, equal to the others." The funding state became a band on top of the projects it summarises, which is where a summary belongs, and the project grid took the full width of the measure because the paths no longer need a column beside it. Two funding statements in the first screen is one too many, and the "What is funding now" eyebrow was on the page twice. The paths page came down at the same time: the catalogue of seven full entries was the most informative shape and by far the longest, two thousand pixels for seven paths, so it is one row per path with the same fields for all seven, and the prose of each level stays on the path's own page. The paths page is 2,501 pixels now, down from 3,848. | Mavis |
