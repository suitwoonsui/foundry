# The Orators — tracking + progression (voice & stages)

This pillar covers **hosting and holding the room**: X Spaces, AMAs, live stages, and recurring beats that keep the ecosystem legible and welcoming.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [08-path-ranks-reference.md](08-path-ranks-reference.md), and `docs/results.md` (check-in codes, moderator verification, hybrid model).

---

## What “counts” for Orators

### Contribution methods (canonical set)

- **Host a Space** (primary)
- **Co-host / moderator role**
- **Speaker segment** (verified)
- **Run AMAs / community stages** (Discord/Telegram/forum)
- **Program a series** (recurring cadence with consistent quality)

### What should *not* count

- Low-effort or off-topic Spaces, attendance farming, recycled content without intent, or events run with deceptive practices (giveaway-bait, etc.).

---

## Project-tied events (Spaces that belong to a project)

Orator work can be **general** (counts toward Orators) or **project-tied** (counts toward Orators **and** a specific Foundry project).

Examples:

- A project like `weekly-spaces-boost` is explicitly aligned to `["orators","heralds"]`.
- Each episode becomes a mission/campaign instance, e.g.:
  - `project_slug = weekly-spaces-boost`
  - `campaign_id = space_episode_2026_04_15`

Recommended rule:

- **Hosting/co-hosting** should attach to the project when the Space is “official” for that project.
- **Attendance check-ins** attach to the same project/campaign id so the project can display “episode participation” without letting attendance dominate rank progression.

---

## Tracking sources (MVP → later)

### MVP (does not require fragile platform scraping)

- **Event declaration + steward verification**
  - Host submits Space/event link + details after completion.
  - Stewards confirm it happened and met minimum bar (topic, duration, quality).
- **Check-in code for attendance** (strong hybrid)
  - For official events, show a one-time code during the Space/stage.
  - Attendees enter code on the website (time-limited; wallet-sign optional).
- **Telegram bot capture**
  - For Telegram-native AMAs, bot can log event posts and participant confirmations.

### Later automation upgrades (optional)

- Pull limited metadata via platform APIs if permitted (Space id, host, start/end).
- Auto-verify “host” by matching linked X handle to Space metadata.

---

## Evidence requirements (per method)

### Host a Space

- **Required**
  - Space URL or platform id
  - Scheduled + actual start time (UTC)
  - Title + short agenda
  - Linked X handle on profile
- **Recommended**
  - Replay link (if public) OR steward presence note

### Co-host / moderator

- **Required**
  - Space URL/id
  - Host or steward attestation (peer/steward tier)

### Attendance (for “attended Space”)

- **Required**
  - Valid check-in code (time-limited)
- **Optional**
  - Wallet signature (anti-farm), if your UX supports it

---

## Verification & anti-abuse rules

- **High-trust actions require stronger attestation**
  - Hosting and programming series should be **steward** or **system** verified.
- **Attendance is not rank fuel by itself**
  - Attending can be displayed, but should not be the main driver of rank-ups.
- **Minimum bar**
  - Duration threshold (e.g. 20–30 min)
  - Topic relevance
  - No excessive “dead air” or bait patterns

---

## Progression: ranks and how to earn them

Orators ranks are fixed: **Voice → Curator → Maestro**.

### Voice (Rank 1)

Earned by showing up on stage with competence.

- **Sublevels**
  - **Voice I**: Verified participation: co-host, speaker segment, or small hosted beat.
  - **Voice II**: Consistent stage presence with good pacing and on-topic questions.
  - **Voice III**: Hosts at least one clean event that meets the quality bar (steward verified).
- **Suggested requirements**
  - Co-host or speak on \(N\) verified events
  - Or host at least 1 verified small event with steward approval

### Curator (Rank 2)

Earned by shaping programming and consistency.

- **Sublevels**
  - **Curator I**: Runs repeatable formats and keeps events tight.
  - **Curator II**: Programs a short series with consistent cadence.
  - **Curator III**: Improves the whole stage: guests, arc, and follow-up recaps.
- **Suggested requirements**
  - Host multiple verified Spaces
  - Demonstrate cadence (e.g. weekly/biweekly beats)
  - Positive steward quality notes

### Maestro (Rank 3)

Earned by running the “stage system” and training others.

- **Sublevels**
  - **Maestro I**: Owns a signature series and keeps it alive across a season.
  - **Maestro II**: Trains other hosts and raises the bar (peer/steward attested).
  - **Maestro III**: Ties stages to shipped work and turns events into enduring narrative.
- **Suggested requirements**
  - Own a series (program + lineup + arc)
  - Train/mentor other hosts (peer/steward attestations)
  - Consistent quality across a season

---

## Recommended “mission board” cards (website UX)

- **Host a Community Space** (submit link after; steward review)
- **Co-host an Official Space** (roster-based approval)
- **Attend & Check In** (code-based; expires quickly)
- **Run an AMA** (Telegram/Discord; bot + steward confirm)
- **Program a Series** (requires steward pre-approval to create the mission)

---

## Metrics to display publicly (safe + motivating)

- Spaces hosted (verified)
- Series cadence streak (verified)
- Co-host credits (verified)
- Attendance (optional display; not a rank driver)

