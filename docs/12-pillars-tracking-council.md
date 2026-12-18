# The Council — tracking + progression (strategy)

This pillar covers **judgment and strategy**: reviews, synthesis, planning, and decision-quality improvements that keep the project pointed correctly.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [08-path-ranks-reference.md](08-path-ranks-reference.md), and the verification/status model from `docs/results.md`.

---

## What “counts” for Council

### Contribution methods (canonical set)

- **Doc/spec review** with actionable feedback
- **Synthesis** that connects inputs across teams into a recommendation
- **Decision notes** (clear tradeoffs, options, rationale)
- **Roadmap pressure-test** (risks, sequencing, constraints)
- **Research briefs** that materially reduce uncertainty

### What should *not* count

- Low-signal opinions, drive-by “LGTM,” repetitive nitpicks, or “I disagree” with no alternative plan.

---

## Project-tied strategy work (reviews tied to a project)

Council contributions should attach to a project when the artifact is part of that project’s delivery.

Examples:

- A roadmap review for a specific app/game: set `project_slug` to that project.
- A cross-project positioning memo: allow `project_slug` to be empty (general Council credit) or attach to multiple via secondary tags later (MVP can stay single-project-only).

Recommended rule:

- If the review references a project-specific spec, issue tracker, or milestone, it should be **project-tied** so the project page can show “decision quality work” alongside builds and funding.

---

## Tracking sources (MVP → later)

### MVP

- Use **artifact links** as evidence:
  - Google Docs / Notion / Markdown PRs
  - Forum threads
  - Deck reviews
- Store events as **self-submitted + steward-approved** until you have tighter integrations.

### Later automation upgrades (optional)

- GitHub/GitLab events for doc repos:
  - PR review submitted
  - PR merged (docs/spec)
  - Issue labels: `strategy`, `proposal`, `decision`

---

## Evidence requirements (per method)

### Doc/spec review

- **Required**
  - Link to artifact (doc URL or PR)
  - Specific section(s) referenced
  - Summary of recommendation (1–3 bullets)
- **Verification**
  - Steward approval OR maintainer ack in thread

### Synthesis / decision notes

- **Required**
  - Link to final note
  - Inputs referenced (links)
  - Clear decision outcome or next step
- **Verification**
  - Steward approval (or “accepted decision note” label)

---

## Verification & anti-abuse rules

- Council is **quality-weighted**.
  - A few high-impact notes should outrank a lot of low-impact chatter.
- Prefer **acceptance signals**:
  - Maintainer replies “adopted”
  - Issue/PR labeled as accepted
  - Decision note used as the canonical reference

---

## Progression: ranks and how to earn them

Council ranks are fixed: **Scribe → Sage → Oracle**.

### Scribe (Rank 1)

Earned by producing clear, useful notes.

- **Sublevels**
  - **Scribe I**: Delivers clear feedback tied to specifics (links, sections, tradeoffs).
  - **Scribe II**: Feedback is repeatedly adopted or acknowledged by maintainers/stewards.
  - **Scribe III**: Produces at least one “reference-grade” note others point back to.
- **Suggested requirements**
  - \(N\) approved reviews with actionable suggestions
  - At least 1 accepted improvement (label/ack)

### Sage (Rank 2)

Earned by connecting dots across workstreams.

- **Sublevels**
  - **Sage I**: Connects inputs across threads into a coherent recommendation.
  - **Sage II**: Spots risks early and proposes feasible mitigations.
  - **Sage III**: Guides group decisions through hard tradeoffs with calm clarity.
- **Suggested requirements**
  - Multiple accepted syntheses or decision notes
  - Demonstrated ability to identify risks early
  - Consistency over time (not one burst)

### Oracle (Rank 3)

Earned by setting the standard for decision quality.

- **Sublevels**
  - **Oracle I**: Sets decision quality standards others follow.
  - **Oracle II**: Mentors reviewers; turns messy input into crisp direction.
  - **Oracle III**: Trusted steward-level judgment: helps pick the right bets, repeatedly.
- **Suggested requirements**
  - Repeatedly produces “reference-grade” notes
  - Coaches others on review craft (peer/steward attestations)
  - Helps resolve high-stakes tradeoffs with clarity

---

## Recommended “mission board” cards (website UX)

- **Review a Spec** (requires link + summary; steward review)
- **Write a Decision Note** (template-driven)
- **Synthesize a Thread** (link inputs + recommendation)
- **Research Brief** (question → sources → recommendation)

---

## Metrics to display publicly (safe + motivating)

- Accepted notes/reviews (count)
- “Reference artifacts” shipped (curated list, not raw volume)
- Steward “impact tags” (e.g. risk found, clarity added, tradeoff resolved)

