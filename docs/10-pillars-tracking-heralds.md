# The Heralds — tracking + progression (reach & raids)

This pillar covers **narrative amplification**: raids, signal boosts, campaign assets, and coordination that turns attention into aligned newcomers.

Related: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md), [08-path-ranks-reference.md](08-path-ranks-reference.md), and the event-collection model discussed in `docs/results.md` (identity → evidence collectors → verification → reputation).

---

## What “counts” for Heralds

### Contribution methods (canonical set)

- **Raid participation**: replies / quotes / reposts / likes inside a **declared raid window**.
- **Raid leadership**: creates the raid, sets the brief, posts the target(s), runs the window, and closes with a recap.
- **Campaign assets**: memes, short clips, threads, one-pagers—produced from a brief and shipped publicly.
- **Narrative coaching**: teaches tone / talking points / “how to raid without being cringe.”

### What should *not* count

- Spam replies, low-effort “gm” flooding, duplicate submissions, off-brief content, brigading behavior that violates platform rules.

---

## Project-tied raids (how raids map to projects)

Herald activity can be **general** (counts toward the Herald path) *or* **project-tied** (counts toward the Herald path **and** a specific Foundry project).

- **General raid**: `project_slug` is empty; it advances Herald progression but is not credited to a project.
- **Raid project**: create (or select) a Foundry project aligned to `heralds` (optionally also `orators`, etc.). Each raid window is a **campaign/mission instance** under that project.

Practical example:

- Project: “Launch Week Raid Push” (aligned to `heralds`)
- Campaign instance: “Raid Window — Apr 10 18:00–19:00 UTC”
- Each participant submission stores:
  - `project_slug = launch-week-raid-push`
  - `campaign_id = raid_2026_04_10_1800`

This lets the website show:

- **Per-person**: progress on Herald ranks
- **Per-project**: “raid windows completed,” “participants,” “assets shipped,” and “momentum”

---

## Tracking sources (MVP → later)

### MVP (works with current stack)

- **Telegram raid bot** is the primary source of truth for “raid campaigns” and participation.
  - Admin/lead posts a target via bot → bot creates a `raid_campaign`.
  - User clicks “I raided” → bot collects proof (URL) + links Telegram ↔ X handle if needed.
  - Bot sends event to backend → event enters `pending` then `auto_verified`/`approved`.
- **Manual submission** for campaign assets (URL + brief id) with steward review.

### Later automation upgrades (optional)

- **X API metadata** (if permitted): validate that the URL belongs to the linked X handle and is inside the window.
- **Duplicate detection**: hash normalized X URL; reject repeats globally.

---

## Evidence requirements (per method)

### Raid participation

- **Required**
  - Raid campaign id (created by bot)
  - Action URL (reply/quote/repost URL)
  - Linked X handle on profile
- **Optional**
  - Screenshot (fallback only)
  - Hashtag/keyword proof if your raid rules require it

### Raid leadership

- **Required**
  - Campaign id + creator id
  - Brief text (stored in campaign)
  - Target URL(s) + UTC window
  - Closeout recap link (Telegram message id or site mission log)

### Campaign assets

- **Required**
  - Asset URL (tweet/thread/video)
  - Brief/campaign id
  - Steward approval (quality gate)

---

## Verification & anti-abuse rules

### Statuses

- `pending` → `auto_verified` (format + window checks) → `approved` (steward or system) → `rejected` / `flagged`

### Safeguards

- **One account mapping**: one Telegram id + one X handle per Foundry profile.
- **Cooldowns**: cap low-value raid actions per window/day to avoid spam farming.
- **Quality gating for rank-ups**: higher ranks require leadership/asset contributions, not only volume.
- **No screenshot-only acceptance** except for edge cases.

---

## Progression: ranks and how to earn them

The rank names are fixed by Foundry: **Spark → Signal → Beacon**.

### Spark (Rank 1)

Earned by showing up and learning the brief.

- **Sublevels**
  - **Spark I**: Participate with valid proof inside declared raid windows.
  - **Spark II**: Show consistency across multiple raid windows (not a one-off burst).
  - **Spark III**: Add one quality signal: a strong asset, clean coordination, or steward-noted helpfulness.
- **Suggested requirements**
  - Participation in \(N\) raid campaigns within a rolling window (e.g. 30 days)
  - At least \(M\) approved proof links (not duplicates)
  - No recent flags

### Signal (Rank 2)

Earned by shaping the push, not just joining it.

- **Sublevels**
  - **Signal I**: Reliable raid participation plus occasional “above baseline” lifts.
  - **Signal II**: Co-lead a raid or consistently ship on-brief assets.
  - **Signal III**: Run at least one clean campaign window end-to-end with recap.
- **Suggested requirements**
  - Lead or co-lead at least 1–2 raids (steward-attested)
  - Or ship multiple campaign assets that meet quality bar
  - Consistent participation across multiple weeks (anti-burst farming)

### Beacon (Rank 3)

Earned by setting tone and training others.

- **Sublevels**
  - **Beacon I**: Repeated leadership with steady approval and low abuse risk.
  - **Beacon II**: Mentor others and raise quality across the group (steward/peer attested).
  - **Beacon III**: Sets standards: messaging, briefs, and training others to lead.
- **Suggested requirements**
  - Repeated raid leadership with clean execution + recaps
  - Mentored/validated new raiders (steward notes or peer attestations)
  - Demonstrated “on-brief” voice; low abuse risk

---

## Recommended “mission board” cards (website UX)

- **Join Raid Window** (proof URL required; expires)
- **Lead a Raid** (requires steward pre-approval to create)
- **Create Campaign Asset** (submit URL + brief id; steward review)
- **Narrative Workshop Host** (steward-attested event)

---

## Metrics to display publicly (safe + motivating)

- Approved raids participated (per season)
- Raids led (per season)
- Assets shipped (per season)
- “Reliability” indicator (approval rate; not raw spam volume)

