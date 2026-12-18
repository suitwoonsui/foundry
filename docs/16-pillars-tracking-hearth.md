# The Hearth — tracking + progression (live products)

This pillar covers **real product use**: the people who play the game, run the tools, connect wallets, and return. This is the proof that the ecosystem’s work actually landed.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md), [08-path-ranks-reference.md](08-path-ranks-reference.md).

---

## What “counts” for Hearth

### Contribution methods (canonical set)

- **Qualifying sessions** (policy-defined; not raw “minutes online”)
- **Onboarding milestones** (first wallet connect, first match, first purchase/claim, first tournament, etc.)
- **Return behavior** (comes back across days/weeks)
- **Healthy participation** (no abuse; not sybil farming)

### What should *not* count

- Pure idling, botting, or “account farm” behavior designed to mint reputation.

---

## Project-tied usage (using a specific project’s product)

Hearth events should attach to a project when the usage is for a specific product/app/game slice represented in Foundry.

Example:

- Project `recon-tactics-prototype`
  - First playtest session event stores `project_slug = recon-tactics-prototype`
  - “First public playtest” campaign window can be a `campaign_id` for that project

This allows a project page to show real adoption signals (“playtest sessions,” “return days”) without over-collecting personal telemetry.

---

## Tracking sources (MVP → later)

### MVP (privacy-safe)

- Track only **coarse, consent-based** signals:
  - Wallet connected (yes/no + timestamp)
  - First qualifying action(s) (e.g. first match completed)
  - Return days (count of distinct days with qualifying sessions)
- Avoid collecting detailed behavioral telemetry until you have a privacy policy and opt-in UX.

### Later upgrades (optional)

- Richer “qualifying session” definitions:
  - match completed, level reached, meaningful activity loops
- On-chain milestones if some user progression is minted/recorded.

---

## Evidence requirements (per method)

### Wallet connect milestone

- **Required**
  - Wallet address linked to Foundry profile
  - Timestamp + app id
- **Verification**
  - System

### Qualifying session

- **Required**
  - Internal session record id
  - Minimal facts needed to validate (e.g. match completed)
- **Verification**
  - System

---

## Verification & anti-abuse rules

- **Consent + transparency**
  - Make it clear what is tracked and why.
- **Sybil defenses**
  - Don’t reward trivial actions.
  - Use return behavior and meaningful completions as drivers.
  - Optional: wallet signature for certain “check-in” style events.

---

## Progression: ranks and how to earn them

Hearth ranks are fixed: **Visitor → Resident → Fixture**.

### Visitor (Rank 1)

Earned by crossing the threshold honestly.

- **Sublevels**
  - **Visitor I**: Connects and completes first meaningful action.
  - **Visitor II**: Returns at least once; not a drive-by.
  - **Visitor III**: Completes an onboarding depth step (event/playtest/tournament/etc.).
- **Suggested requirements**
  - Wallet connect + first meaningful action (e.g. first match completed / first tool run)

### Resident (Rank 2)

Earned by returning and learning the loops.

- **Sublevels**
  - **Resident I**: Qualifying activity across multiple distinct days.
  - **Resident II**: Shows depth: engages core loops beyond onboarding.
  - **Resident III**: Reliable return behavior across a season window.
- **Suggested requirements**
  - Qualifying activity on \(N\) distinct days in a rolling window
  - Optional: completes 1–2 “depth” milestones (e.g. first tournament, first crafted item, etc.)

### Fixture (Rank 3)

Earned by becoming a known, steady presence.

- **Sublevels**
  - **Fixture I**: Sustained return behavior with strong anti-sybil confidence.
  - **Fixture II**: Becomes a recognizable regular (optionally steward-tagged).
  - **Fixture III**: A season-long presence that meaningfully lifts the community rhythm.
- **Suggested requirements**
  - Sustained return behavior across a season
  - Optional: steward “community presence” tag for edge cases (helping others, being a regular)
  - Strong anti-sybil confidence (no suspicious patterns)

---

## Recommended “mission board” cards (website UX)

- **First Night at the Hearth** (onboarding checklist)
- **Come Back This Week** (distinct-day goals)
- **Join an Event** (tournament / community play)

---

## Metrics to display publicly (privacy-first)

- Milestones completed (coarse)
- Distinct active days (coarse)
- Season participation badge (optional)

