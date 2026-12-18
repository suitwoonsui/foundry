# The Forge — tracking + progression (build & ship)

This pillar covers **shipping artifacts**: code, design, tools, docs-as-code, bots, SDKs—work that can be pointed at and reused.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [08-path-ranks-reference.md](08-path-ranks-reference.md), and the GitHub integration guidance in `docs/results.md` (OAuth + webhooks/polling; count merged PRs, not raw commits).

---

## What “counts” for Forge

### Contribution methods (canonical set)

- **Merged PRs** to approved repos (strongest signal)
- **Meaningful code review** (approvals / change requests with substance)
- **Issues resolved** (accepted fixes)
- **Releases shipped** (tagged releases, deploy milestones)
- **Approved ecosystem tools** (bots, SDKs, plugins) with steward/maintainer acceptance
- **Design deliverables** that land in the build (requires acceptance signal)

### What should *not* count

- Raw commit spam, tiny/no-op PRs, self-merged farming (optional policy), low-signal comments.

---

## Project-tied building (PRs tied to a Foundry project)

Forge contributions should attach to a project when the repo/PR is part of delivering that project’s milestones.

MVP mapping options (choose one later; both work):

- **Repo → project** mapping: maintain an allowlist that associates repos (or repo paths) with a `project_slug`.
- **Issue/PR label → project** mapping: PRs labeled `project:<slug>` attach automatically.

Example:

- Project `recon-tactics-prototype`
  - PR merged in the tactics repo with label `project:recon-tactics-prototype`
  - Ingested event stores `project_slug = recon-tactics-prototype`

This enables project pages to show “recent merges, releases, reviews” as momentum alongside funding.

---

## Tracking sources (MVP → later)

### MVP

- **GitHub OAuth**: user links GitHub to Foundry profile.
- **Repo allowlist**: only track approved org repos + approved community repos.
- **Webhook-based ingestion** (best) or API polling (acceptable):
  - `pull_request`, `pull_request_review`, `issues`, `release`

### Later upgrades (optional)

- Label-driven weighting (`feature`, `bug`, `security`, `docs`, `infra`)
- Trivial-change detection (diff size/heuristics)

---

## Evidence requirements (per method)

### PR merged

- **Required**
  - Repo + PR url/id
  - Author github id matches linked account
- **Verification**
  - System (webhook) for merge event

### Code review

- **Required**
  - Review url/id
  - Review type: approve / request changes
- **Verification**
  - System + optional steward “quality tag” for high ranks

### Tool/repo shipped

- **Required**
  - Repo url
  - Maintainer/steward acceptance (approved list)
  - Release tag or deployment artifact if applicable

---

## Verification & anti-abuse rules

- Prefer **merged PRs** and **accepted outcomes**.
- Only count activity in **approved repos**.
- Consider ignoring:
  - PRs closed without merge
  - commits not part of merged PRs
  - repetitive low-impact changes (format-only) after a cap

---

## Progression: ranks and how to earn them

Forge ranks are fixed: **Apprentice → Engineer → Architect**.

### Apprentice (Rank 1)

Earned by shipping real fixes/features.

- **Sublevels**
  - **Apprentice I**: First accepted contributions: merged PR or accepted deliverable.
  - **Apprentice II**: Multiple accepted contributions across more than one day.
  - **Apprentice III**: One meaningful fix/feature or consistently helpful code reviews.
- **Suggested requirements**
  - \(N\) merged PRs OR 1 meaningful merged PR + several accepted reviews
  - Activity spans more than one day (anti-burst)

### Engineer (Rank 2)

Earned by owning slices end-to-end others rely on.

- **Sublevels**
  - **Engineer I**: Owns a small area/module with reliable delivery.
  - **Engineer II**: Ships higher-impact work (feature/infra) with maintainer trust.
  - **Engineer III**: Leads through reviews, design choices, and clean handoffs.
- **Suggested requirements**
  - Multiple merged PRs across a project area
  - At least 1 “owner-level” contribution (feature, module, tool)
  - Consistent accepted reviews (leadership signal)

### Architect (Rank 3)

Earned by setting standards and technical direction.

- **Sublevels**
  - **Architect I**: Sets patterns others follow (accepted ADRs, core refactors).
  - **Architect II**: Mentors contributors and improves team throughput.
  - **Architect III**: Owns system-level direction and keeps quality high across releases.
- **Suggested requirements**
  - Repeated ownership of high-impact work
  - Establishes patterns/standards used by others (accepted ADRs, refactors)
  - Mentors contributors (steward notes or peer attestations)

---

## Recommended “mission board” cards (website UX)

- **Pick up a Good First Issue** (links to repo issue; credit on merge)
- **Ship a PR** (auto-awarded on merge)
- **Review a PR** (auto-awarded; quality-tagged for higher ranks)
- **Release Captain** (steward-assigned; credit on release tag)
- **Toolsmith** (submit repo for approval; credit on acceptance)

---

## Metrics to display publicly (credible)

- Merged PRs (approved repos only)
- PRs reviewed (with a “quality” indicator if you add it)
- Releases shipped / milestones
- “Accepted impact tags” (feature, bug, infra, docs)

