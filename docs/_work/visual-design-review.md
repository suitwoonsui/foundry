# Foundry visual and product design review

**Status:** Audit complete. Phase 1 of the rebuild has closed the findings in sections 2.5, 2.6, 3.3, 3.4, 3.5 and 3.7. The plan is in `_work/design-rebuild-plan.md`.
**Date:** 2026-11-10
**Scope:** `apps/foundry/frontend` (Next.js 16 App Router, Tailwind 4, no component library)
**Reviewed by:** Mavis, with Luis Centeno
**Baseline snapshot:** `apps/foundry/_archive/frontend.v1-2026-11-10/`, 55 files, SHA-256 verified

---

## 1. What we are designing against

From `01-core-concept-wallets-and-layout.md`, `02-pillars-paths-and-funding-page.md`, and
`05-phase-1-site-ia-and-ux.md`, the site has to do two jobs at once:

1. **Be a funding surface.** Let a supporter find a project they believe in, see how far it is funded,
   understand what the money buys, and contribute to that project's dedicated Sui wallet.
2. **Be an identity surface.** Let someone see where they stand on the Seven Pillars, what they have
   earned, and what the Foundry expects of them.

Those two jobs want different things visually. A funding surface wants clarity, comparison, and
trust: legible numbers, obvious status, an unmistakable call to action. An identity surface wants
ceremony: earned titles, rank, belonging, a sense of place.

**Today the site is built almost entirely for the second job.** The pillars and paths get the
accent colors, the display serif, the motion, and the celebration. The funding surface, which is
the transactional half and probably the reason anyone arrives, gets neutral cards with small gray
numbers and a disabled button.

That imbalance is the biggest single reason the site reads as a draft. It looks like a concept
piece for the identity system rather than a product people can fund projects through.

---

## 2. The design system as it exists today

### 2.1 Palette

Four brand variables in `app/globals.css`, and everything else is Tailwind's zinc ramp:

| Token | Value | Where it is used |
| --- | --- | --- |
| `--foundry-void` | `#0c0b09` | page background |
| `--foundry-ember` | `#c45c2a` | primary button fill, focus rings, Forge accent end |
| `--foundry-ember-bright` | `#e8a06a` | links, the Contribute button, path taglines |
| `--foundry-gold` | `#d4a574` | one fallback progress gradient, and nothing else |

Surfaces are all near-black with a 2 to 6 percent white overlay. There is no elevated-surface
concept anywhere in the app beyond `bg-white/[0.06]`.

### 2.2 Typography

DM Sans for body, Instrument Serif for display. The pairing is good and distinctive, and the serif
is doing real work on the hero and the card titles.

The problem is that the scale is not a scale. There are 275 ad-hoc `text-*` utilities across 33
files, including three sizes below the 12px floor: `text-[0.65rem]` at 10.4px on the recognition
strip, `text-[10px]` for the carousel category badge, and `text-[11px]` for the carousel funding row.

Numbers are set in three different faces in three different places: serif and tabular for the
dashboard stats, mono for the SUI amounts on project cards, mono for the recognition level badges,
and sans for the percentages on carousel cards.

### 2.3 Layout measures

`max-w-6xl` (1152px) is the standard container. But path and title detail pages use `max-w-3xl`
(768px), and the project detail page uses `max-w-6xl` for its sections with `max-w-3xl` inside the
hero. There is no rule about which page type gets which measure.

### 2.4 Surfaces

Every card in the app is the same object: a `rounded-2xl` rectangle, `border-white/10`, a
`white/[0.02]` to `white/[0.06]` fill, an inset ring, and text in it. There are about six card
variants and they are visually interchangeable.

### 2.5 The accent system, and the drift inside it

This is the most concrete defect in the review.

The seven pillar colors are defined **twice**, independently:

- `lib/contribution-paths.ts` holds an `accentClass` Tailwind string per path, used by path cards
  and path detail headers.
- `lib/path-accents.ts` holds `PATH_ACCENT_LAYERS`, raw RGBA and hex, used by project cards,
  progress bars, and rings.

They are supposed to agree. They do not:

| Path | `accentClass` | `PATH_ACCENT_LAYERS` | Drift |
| --- | --- | --- | --- |
| Heralds | `rose-500/20 → orange-500/10`, ring `rose-500/25` | same wash, ring `0.28` | ring |
| Council | `violet-500/20 → indigo-500/10`, ring `violet-500/25` | same wash, ring `0.28` | ring |
| Orators | `sky-500/20 → cyan-500/10`, ring `sky-500/25` | same wash, ring `0.28` | ring |
| Diplomats | `emerald-500/20 → teal-500/10`, ring `emerald-500/25` | same wash, ring `0.28` | ring |
| Forge | `amber-500/25 → ember/15`, ring `ember/35` | `amber 0.22 → ember 0.14`, ring `ember 0.38` | all three |
| Vault | `zinc-500/25 → zinc-600/10`, ring `zinc-400/20` | `zinc-500 0.22`, ring `zinc-400 0.22` | all three |
| Hearth | `orange-500/20 → amber-950/20`, ring `orange-400/30` | `orange 0.2 → amber-950 0.18`, ring `orange-400 0.32` | wash end, ring |

Every ring is wrong somewhere, and Forge, Vault, and Hearth have drifted on every stop. A pillar
therefore looks slightly different depending on whether you are looking at a path card or a
project card.

Two more defects in the same file:

- `getProjectAccentRingColor` returns only `accent.a.ring` in dual mode (`lib/path-accents.ts:105`).
  "Weekly Spaces boost" belongs to both Orators and Heralds, so it gets a two-color wash and a
  single-color ring.
- Forge's accent ends in the brand ember (`to-[var(--foundry-ember)]/15`). That is the same hue as
  the site's primary button, so "Forge" and "primary action" are the same color.

### 2.6 Motion

One animation: a 14-second gradient pan on dual-path project cards, with a reduced-motion
fallback. Everything else is a 150ms color transition.

### 2.7 Imagery and identity

There is none.

- `public/` contains only the five default create-next-app SVGs (`file.svg`, `globe.svg`,
  `next.svg`, `vercel.svg`, `window.svg`).
- `app/favicon.ico` is the create-next-app default, dated 2025-03-05, before the Foundry app
  existed.
- No logo, no wordmark, no OG images, no `metadataBase`, no `openGraph` or `twitter` metadata
  anywhere in the app.
- No project preview art, even though `01-core-concept-wallets-and-layout.md` calls for
  "Preview Art" on the project showcase cards.

### 2.8 The ecosystem has an identity, the Foundry does not

The Foundry is not the only product in the workspace with a visual identity, and the one that
does have one is not being inherited.

The **Aqueduct Platform** ships a complete identity:

| Asset | Path |
| --- | --- |
| Aqueduct mark | `Aqueduct Platform/frontend/assets/Aqueduct Logo.png` and `.webp` |
| Aqueduct mark with wordmark | `Aqueduct Platform/frontend/assets/Aqueduct Logo with Text.png` and `.webp` |
| Platform marketing palette | `Aqueduct Platform/frontend/lib/marketing-styles.ts` |

The mark is a stylized A: a triangular letterform with a bridge and water running through it,
in a blue to cyan gradient. The platform marketing palette is navy `#0B1220` down to `#070A12`,
with sky `#38BDF8` and green `#22C55E` as accents and `#E8EEF8` for text.

The **shooter game** has SuiTwo character art (`frontend/assets/SuiTwo_Character.webp`) but no
logo and no wordmark.

The **Foundry** has neither, and its warm ember on near-black brown shares nothing with the
platform's cool blue on navy. `18-product-vision-to-platform-api-alignment.md` positions the
Foundry as part of the platform product, so the visual relationship is a real question and not
a cosmetic one.

This was found while answering the mark question, after the review was written. It is the
reason mark decision D2 in the plan asks how the Foundry relates to the platform mark rather
than only who draws a new one.

---

## 3. Why it reads as a draft

Eight causes, ordered by how much each one contributes.

### 3.1 The funding surface is visually demoted

The transactional half of the product has smaller, lower-contrast, less decorated elements than the
identity half. Money is 14px mono zinc-400 with a "Phase 1" footnote underneath. Titles and pillars
get 30 to 48px serif.

### 3.2 Everything is the same rectangle

No elevation model, no focal hierarchy, no composition. The page is a stack of identical bordered
boxes, which is exactly what a wireframe looks like.

### 3.3 Contrast is below the legibility floor where it matters most

Measured against the real background colors, not the nominal Tailwind values:

| Pair | Ratio | AA body (4.5:1) | Used for |
| --- | --- | --- | --- |
| `zinc-500` on void | 4.07:1 | fail | card meta, the Phase 1 note, stat labels, wallet labels |
| `zinc-500` on card fill | 3.87:1 | fail | the same, on card backgrounds |
| `zinc-600` on void | 2.55:1 | fail | footer subline, carousel hint, "scroll sideways" |
| `zinc-600` on card fill | 2.42:1 | fail | separator dots and hints |
| `zinc-400` on void | 7.68:1 | pass | body text |
| `ember-bright` on void | 9.06:1 | pass | links |

`zinc-600` at 2.55:1 is the footer and the hints. `zinc-500` at 4.07:1 is the funding disclaimer on
every single card. The one thing that needs to be loudest, the funding state, is the thing that
fails.

### 3.4 Status does not look like status

Every status chip is hardcoded emerald, in `components/project-card.tsx:50`,
`app/p/[slug]/page.tsx:63`, and `components/home-project-carousel.tsx:34`. "Paused", "Ideation",
and "Building" all render in the same green as "Funding Open". A paused project looks like an open
one.

### 3.5 Sub-12px type on the most important numbers

`text-[11px]` holds the status, the percentage, and the SUI amounts on the carousel cards.
`text-[10px]` holds the category. `text-[0.65rem]` holds "YOUR RECOGNITION". None of them meet the
4.5:1 contrast floor, and none meet the 12px legibility floor.

### 3.6 The accent system is decorative rather than structural

Color appears as a wash on a card. It never encodes a category of information, it never carries
across a page, and it is absent from the header, the nav, the stat blocks, and the detail page
body. The Hearth path page has an orange hero and then pure zinc for everything below it.

### 3.7 Placeholder content is visible

"Phase 1: illustrative until live wallet sync" on every card, "Donate (Phase 2)" as a disabled
button, "Preview: showing data for preview-neighbor from lib/mock-user.ts", a project literally
titled "General support (not project-tied)", fake wallet hostnames like
`wallet_general_support.sui`, and a "Funding Open" card sitting at 0 of 5,000 SUI. Each one is
individually reasonable. Together they read as a build in progress.

### 3.8 Dead and borrowed scaffolding

`components/community-home-strip.tsx` is defined, never imported, and contains a broken paragraph
with a run of stray spaces. The Next.js default favicon and five default SVGs ship in `public/`.
The empty `src/app/` folder remains from the removed Vite app.

---

## 4. Improvement tracks

Seven tracks. Each is independent, and they can be taken in any order. Effort is rough.

### Track A: One source of truth for the design system

**What.** Collapse the two accent definitions into one. Add semantic tokens for what the UI
actually means: surface levels, text tiers, status, and the seven pillars. Have every component
read from those.

**Why.** The pillar colors are defined twice and have drifted on every ring. Every visual change
below has to touch that file, and every new component will reintroduce the drift unless this is
fixed first.

**Concrete changes.**

- One `lib/design-tokens.ts` exporting the seven pillars as
  `{ washFrom, washTo, ring, progressFrom, progressTo, solid }`.
- `PATH_ACCENT_LAYERS` becomes the only definition. `accentClass` on `ContributionPath` is derived
  from it rather than hand-written.
- A text-tier scale (`text-primary`, `text-secondary`, `text-muted`, `text-faint`) with four
  contrast-checked values, replacing the free use of `zinc-300/400/500/600`.
- Three surface levels (`surface-0` page, `surface-1` card, `surface-2` raised) instead of five
  different `white/[0.02]` to `white/[0.06]` values.
- A `STATUS_TONE` map: "Funding Open" and "Building" get live tones, "Paused" gets a muted tone,
  "Ideation" and "In Review" get a draft tone, "Complete" gets a done tone.

**Effort:** small to medium. **Risk:** low. Purely additive, and the drift disappears immediately.

---

### Track B: A real type and numeric scale

**What.** Fourteen ad-hoc sizes down to a defined ramp, and one rule for numbers.

**Why.** The two faces are right. What is missing is a scale, so headings do not relate to each
other, and the three sub-12px sizes are simply mistakes.

**Concrete changes.**

- A ramp of seven: 12, 14, 16, 20, 24, 32, 48. An 11px "micro label" is allowed for uppercase
  eyebrows, never for data.
- Numbers get one face. Recommendation: keep the SUI amounts in the sans at `tabular-nums`, not
  mono. Mono reads as code, and these are amounts of money. Reserve mono for wallet addresses.
- The dashboard stat numerals move off the display serif. Instrument Serif has no proper tabular
  figures, so "6" and "2" sit on an uneven baseline while the cards around them are sans.
- The display serif is reserved for page and card titles only. It currently sits on stat numerals,
  level badges, and the pillars strip, where it dilutes itself.

**Effort:** small. **Risk:** low.

---

### Track C: Contrast and legibility floor

**What.** No text below 4.5:1 on its actual background, and no data below 12px.

**Why.** The funding numbers fail today. This is also the cheapest item on the list to fix and the
one a reviewer or a screen reader user notices first.

**Concrete changes.**

- `zinc-500` and `zinc-600` are retired as text colors. The new muted tier lands at or above
  4.5:1 on both the void and the card fill.
- The carousel funding row moves from 11px to 12px or 14px, and the category badge from 10px to an
  11px uppercase eyebrow.
- "YOUR RECOGNITION" moves from 10.4px to 11px with wider tracking.
- Add a contrast check to the lint or test script so the floor cannot regress.

**Effort:** small. **Risk:** low. The footer and hints get slightly less quiet, which is the point.

---

### Track D: Composition and layout

**What.** Stop stacking identical rectangles. Give each page one dominant element and a clear
reading order.

**Why.** This is the "looks like a draft" feeling. The content is right, the composition is not.

**Concrete changes, in order of impact.**

- **Hero.** The right half of the hero is empty above 1024px. Fill it with something that carries
  meaning: the live funding state of the community (total raised across open projects, what is
  funding right now), or one featured project. Right now the hero sells the idea and nothing else.
- **Two measures, defined.** Path and title detail pages go to `max-w-4xl` with a deliberate
  two-column body (narrative left, rank ladder right). This also fixes the lonely 768px column.
- **The Hearth on `/paths`.** The isolated full-width row reads as an empty page. Either give it a
  distinct treatment (a banner strip with the Hearth story above the grid of seven) or fold it into
  the grid and mark the center.
- **Home section order.** The vision document puts project showcase cards in the example layout.
  The current home leads with identity and pushes projects into a carousel. Consider leading with
  what is funding now, then the pillars.
- **Footer.** One line of text and then a large gap. Give it three columns (paths, projects, about)
  or cut it to a single line and remove the empty band.
- **Nav.** Six items plus the wallet button wrap between roughly 1024 and 1150px. Below `lg`,
  collapse to a menu button.

**Effort:** medium. **Risk:** medium on the hero and the home order, because those are taste calls
that need your eye.

---

### Track E: Identity and imagery

**What.** Give the Foundry a mark, a wordmark treatment, project art, and pillar glyphs.

**Why.** There is no visual identity to speak of. The site has a color language (seven pillar
hues) and a font pairing, but no symbol, no crest, and no way to represent a project visually.
`01-core-concept-wallets-and-layout.md` already asks for preview art on project cards.

**Concrete changes.**

- A Foundry mark: a forge glyph, an anvil, a seven-pointed rosette, or an abstract seven-segment
  ring. It has to work at 16px in a favicon.
- Pillar glyphs: seven simple line icons, one per path, so the pillars are recognizable without
  reading the label.
- Project preview art, either real (screenshots) or generated (a deterministic gradient plus the
  pillar glyph plus the project initials). The generated version is cheap, consistent, and
  immediately stops the project grid looking like a wireframe.
- Social metadata: `metadataBase`, `openGraph`, and a per-route OG image. Right now a shared link
  renders as a bare title.
- Replace the create-next-app favicon and delete the five default SVGs from `public/`.

**Effort:** medium to large. **Risk:** low technically, but this is where taste matters most and
where a designer's hand would help.

---

### Track F: Motion, depth, and texture

**What.** Give the surfaces a sense of place without turning the site into an effects showcase.

**Why.** Right now the only depth cue is a 1px border at 10 percent white. A second elevation cue
does more for "finished" than any amount of new layout.

**Concrete changes.**

- A real elevation ramp: cards get a soft shadow, raised elements get a stronger one.
- A 1px inner top highlight (`inset 0 1px 0 rgba(255,255,255,0.04)`) on card surfaces. This is what
  makes a dark interface read as a physical surface.
- An optional low-opacity noise or grain layer over the page background. It removes the flat
  digital look that a pure radial gradient produces.
- The dual-path gradient pan stays, but it needs a rule. It runs on two of six project cards, which
  reads as accidental rather than intentional.
- One consistent hover signature. Currently cards lift, buttons brighten, links underline, and
  chips change border.

**Effort:** medium. **Risk:** medium. Effects are easy to overdo.

---

### Track G: States, content, and production polish

**What.** Remove the visible scaffolding and fill in the states the app does not have yet.

**Why.** Half of the "this is a draft" impression is content, not design.

**Concrete changes.**

- The "Phase 1: illustrative until live wallet sync" note moves from every card to one line at the
  top of the hub, or into a tooltip on the number itself.
- The disabled "Donate (Phase 2)" becomes an honest call to action: "View funding" on the card,
  and on the detail page either a real form or a clearly labeled "Contributions open when the
  platform wires up" block. A dead primary button always reads as unfinished.
- The "Contribute" button on the project card should not link to an anchor that lands on a disabled
  control.
- "General support (not project-tied)" gets a real title. Parenthetical implementation notes do not
  belong in product titles.
- Fake wallet labels get a label, a copy action, and a placeholder treatment.
- The mock-data banner on `/titles` stays, but it is styled as a developer affordance rather than a
  yellow alert.
- Loading skeletons for the hub, the carousel, and the header wallet state.
- Delete `components/community-home-strip.tsx` (dead) and the empty `src/app/` folder.
- The site has no dedicated "what is the Foundry" explainer, and `/about` is four bullet points.
  The product has a genuinely good story in `01-core-concept-wallets-and-layout.md`. A short
  narrative page would give the site a voice.

**Effort:** small to medium, mostly copy and judgment. **Risk:** low.

---

## 5. Recommended sequence

**Phase 1, one pass, low risk, high visible payoff.** Tracks A, B, and C. These are the ones that
make the site stop looking like a wireframe: one set of tokens, one type scale, one set of
contrast-safe colors, and honest status colors. The accent drift fix lands here too, which means
every later visual change is made once instead of twice.

**Phase 2, the project surfaces.** Tracks D (hub and detail pages) and G (content and states). The
funding half of the product gets the same care as the identity half, and the dead buttons and
repeated disclaimers go away.

**Phase 3, identity.** Track E, with Track F alongside it. A mark, project art, and social metadata.
This is the track where the site stops looking like a template and starts looking like the Community
Foundry. It is also the track where outside eyes would help most.

---

## 6. What I am not recommending, and why

**A light theme.** The dark theme is right for this product and the pillar color system depends on
it. A light mode is a second design system, not a theme switch, and it is not worth the cost now.

**A component library (MUI, shadcn, Chakra).** The app has no third-party UI, and the custom look
is half of what makes it feel specific. A library would flatten the pillar language into generic
primitives. The right answer is the tokens in Track A, not a dependency.

**Replacing the serif.** Instrument Serif and DM Sans is a good pairing. The problem is that the
scale is inconsistent, not that the faces are wrong.

**Animating more.** Motion is underused rather than overused, but the correct response is
consistency (Track F), not more movement.

**A dark mode toggle.** There is no light mode. A toggle implies a second palette that does not
exist.

---

## 7. Questions from Luis, answered

Recorded on 2026-11-10. The full decision register, with every open option and a
recommendation, lives in `_work/design-rebuild-plan.md` section 12.

**Which half should lead on the home page.** Not decided, and deliberately left
open. Funding projects is how the community grows, and recognition for
contributions is how it grows in a different way, so neither half is a
secondary. The home page order is decision D1 in the register, inside Phase 2,
with three options: funding first, identity first, or a split opening.

**Preview art.** Generated treatment first, real art later per project. That is
decision D4. The mechanics of the generated version are settled in Phase 3.

**The mark.** A mark is the symbol, as opposed to the wordmark, which is the
name set in type. So the mark is the logo icon: what sits in the favicon, what
sits next to the name in the header, and what sits on a shared link. The
rebrand is the open item, so the mark is decision D2. Phase 1 and Phase 2 will
use a typographic placeholder that takes one change to swap when the mark
arrives.

Checking the ecosystem for something to inherit turned up the Aqueduct
Platform mark and wordmark in `Aqueduct Platform/frontend/assets/`, so D2 is
not only about drawing a new symbol. It is about how the Foundry relates to
the parent identity, and that belongs in the rebrand conversation. See section
2.8.

**Pillar colors.** Literal stays, one hue per pillar. The glyph idea is kept,
and it means a second recognition channel rather than a replacement for the
color: a simple symbol per pillar, so the pillars are recognizable without
reading the label. That is decision D5, and the glyph set itself is decision D3.
Track E already carried the glyph idea, so nothing in the review changes.

## 8. Glossary

Terms used across the review and the plan, defined once so they are not
interpreted differently in each document.

| Term | Meaning |
| --- | --- |
| **Mark** | The graphic symbol, the logo icon. What appears in the favicon, beside the wordmark, and on a social card. |
| **Wordmark** | The name set in type, with no separate symbol. |
| **Glyph** | A small symbol that stands for a thing. Here, one per pillar, so the pillars are recognizable without reading their labels. |
| **Preview art** | The image that represents a project on its card. Generated in the first pass, real later. |
| **Token** | A named design value in one place, so it is never written by hand in a component. |
| **Surface tier** | One level of the elevation stack: the page, a card, a raised card. |
| **Measure** | The maximum width of a text column. The site uses a wide container and a narrower reading column. |
| **Elevation** | The cues that make one surface sit above another, such as a border, a shadow, an inner highlight. |
| **Accent layer** | The set of colors a pillar contributes to a surface, meaning the wash, the ring, the progress stops and the solid color. |

## 9. Where the work goes

This document is the audit. The execution plan is `_work/design-rebuild-plan.md`,
which carries the phases, the options to discuss inside each phase, the task
checkboxes, the acceptance criteria, the decision register and the risk
register.

Phase 1 is done. It closed the accent drift in section 2.5, the type scale and
number faces in section 2.6, the contrast floor in section 3.3, the status
colors in section 3.4, the sub-12px type in section 3.5, and the status chip
problem in section 3.7. The composition findings in section 3.2 and the identity
findings in section 2.7 are Phase 2 and Phase 3.

The site being reviewed is preserved as a verified baseline at
`apps/foundry/_archive/frontend.v1-2026-11-10/`. The rebuild works from the
presentation layer down, keeps the routes and the data contract, and never
touches the backend.
