# Foundry documentation

Canonical documentation for this app uses the same bucket layout as Aqueduct Platform and the other apps when this repository is used as a **local integration workspace** (each app has its own repository in production).

| Bucket | Purpose |
| --- | --- |
| `guides/` | How to run, integrate, or use Foundry (onboarding, tutorials) |
| `reference/` | Stable technical reference (APIs, data shapes, architecture notes) |
| `runbooks/` | Deployment, operations, and procedural checklists |
| `decisions/` | ADR-style decisions (“why we chose X”) |
| `_work/` | Audits, plans, and in-flight notes |
| `_archive/` | Superseded or historical material kept for context |

Numbered topic files at the root of `docs/` (for example `06-*.md`) can be moved into `guides/` or `reference/` when you next edit them.

## Index

### Product

| File | Topic |
| --- | --- |
| `foundry-initial-full.md` | Original product vision and the eleven-phase roadmap |
| `foundry-whitepaper-breakdown.md` | Whitepaper breakdown |
| `01-core-concept-wallets-and-layout.md` | Core concept, project wallets, site layout |
| `02-pillars-paths-and-funding-page.md` | The Seven Pillars, the paths, recognition rules |
| `03-path-naming-options.md` | Path naming options |
| `04-ecosystem-roadmap-phases.md` | Ecosystem roadmap phases |
| `05-phase-1-site-ia-and-ux.md` | Phase 1 site scope, IA and UX |
| `08-path-ranks-reference.md` | Path ranks reference |
| `09-contribution-methods-tracking.md` | Contribution methods and how they are tracked |
| `10` to `16-*-tracking-*.md` | Per-pillar tracking: Heralds, Orators, Council, Diplomats, Forge, Vault, Hearth |
| `17-projects-model.md` | The project data model |
| `20-rewards-and-incentives.md` | The reward catalog: what a perk can be, how it is registered, who fulfils it, and the line between a benefit and a power |

### Platform integration

| File | Topic |
| --- | --- |
| `18-product-vision-to-platform-api-alignment.md` | How the platform serves the product vision, the ownership boundary, the integration sequence, and the open questions list |
| `19-identity-and-onboarding.md` | Foundry identity: testnet handles, object ids, the onboarding procedure, and what changes for mainnet |
| `06-backend-and-aqueduct-platform-api.md` | How to call the platform over HTTP from the Foundry backend |
| `07-aqueduct-modules-scope.md` | Which platform modules matter, with verified route paths and the recommended order |

### In flight

| File | Topic |
| --- | --- |
| `_work/visual-design-review.md` | Visual and product design review of the frontend: design system audit, eight causes behind the draft look, and seven improvement tracks. The audit behind the rebuild |
| `_work/design-rebuild-plan.md` | Frontend rebuild plan: four phases, the options to discuss inside each phase, task checkboxes, acceptance criteria, a 29-item decision register and a risk register. Phase 0 and Phase 1 done, Phase 2 nearly done, Phase 3 started |

### Rebuild baseline

| File | Topic |
| --- | --- |
| `../_archive/frontend.v1-2026-11-10/` | Verified snapshot of the frontend at the start of the rebuild, 55 files with a SHA-256 manifest per file. Lives at the Foundry root, outside `docs/` |

## Status note

Documents numbered 18 and 19 are the current platform-integration references. Documents 06 and 07 were corrected on 2026-11-04 to match the post-Greenfield platform; the earlier versions are in `_archive/`.
