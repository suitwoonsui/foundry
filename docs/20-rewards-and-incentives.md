# Rewards and incentives

**Status:** Model settled 2026-12-18. Maturation and the AquaNeo alignment
added the same day. Open questions are listed in §11.

**Scope:** What the Foundry can give someone for funding a project or for
contributing to one, how a promise is represented, and where the line sits
between a benefit and a power.

Related: [17-projects-model.md](17-projects-model.md) (the project and tier
model), [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md)
(how contributions are detected), [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md)
(the paths and the funding rule), [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md)
(the platform modules, including the quarantined list in §3.10),
[18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md)
(the ownership boundary and the perk catalog decision).

---

## 1. Why a reward is not a string

The frontend modelled a reward as a label drawn from five values, with the
perks themselves as free text:

```ts
type RewardType = "NFT" | "Reduced Price" | "Token" | "Title" | "Mixed";
tiers: { minSui: number; label: string; perks: readonly string[] }[]
```

That shape has three faults.

1. **It mixes axes.** "Reduced Price" says what the player gets. "NFT" says how
   it was delivered. "Token" says what they get. They sit in one column, so
   the list cannot grow without becoming incoherent.
2. **It is a closed union.** Adding a reward kind becomes a code change, an
   icon, and a migration. The ecosystem would be forced to pick a fixed set
   once, and would keep discovering kinds after that.
3. **Free text lets a project promise anything.** A perk string is not checked
   against anything, so a tier can promise a thing no issuer intends to
   deliver. That is how "Roadmap voting session" ended up in the seed data at
   750 SUI, and "Feature voting" at 500 SUI. Both conflict with the rule in
   [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md)
   that funders hold no extra governance power, and both sit in the
   quarantined list in
   [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) §3.10.

A reward is therefore a reference to a registered catalog entry, not a label
and not a sentence.

---

## 2. The four axes

A reward is described by four independent attributes. Keeping them separate is
what lets the ecosystem grow without the taxonomy running out.

| Axis | Question it answers | Values | Owner |
| --- | --- | --- | --- |
| **Family** | What does the player get? | access, item, consumable, price, recognition | Foundry, editorial, open |
| **Holding** | How is it stored? | fungible, unique, role, price rule, claim, manual | Platform-shaped |
| **Representation** | How is it delivered on chain? | on-chain NFT, on-chain token, off-chain ledger, none | Platform-shaped |
| **Issuer** | Who fulfils it? | The app that owns the asset | The issuer |

**NFT is not a kind.** It is a representation. The same representation carries
different families, which is only expressible because the axes are separate:

| Reward | Family | Holding | Representation | Issuer |
| --- | --- | --- | --- | --- |
| Supporter badge | recognition | unique | on-chain NFT | the Foundry |
| Rifle skin | item | unique | on-chain NFT | the game |
| Ten playtest sessions | consumable | fungible | off-chain ledger | the game |
| Ten percent off the Pro tier | price | price rule | none | the app that sells it |
| Closed beta entry | access | role | none | the app that gates it |
| A token allocation | consumable | fungible | on-chain token | the project |

---

## 3. Families, the visible grouping

Five families are the starting set. They are the grouping the legend shows
and the filter uses, so a reader can tell at a glance what kind of thing a
project is offering.

| Family | What it covers | Examples |
| --- | --- | --- |
| **Access** | Entry that a gate controls | Early access, VIP, closed beta, whitelist slot, founder's tier access |
| **Item** | A thing that exists in the world | A skin, a weapon, a PFP, an access pass, a collectible |
| **Consumable** | A quantity that can be spent down | Credits, sessions, queue skips, boost supply, a refund credit |
| **Price** | A rule that changes what something costs | Reduced price, lifetime discount, fee waiver |
| **Recognition** | A marker of standing | Project-scoped badge, title, spotlight slot, supporter listing |

Three rules keep the family list open:

- **A family is editorial, not a product primitive.** The platform does not know
  what a family is. It is the Foundry's label for how a reward reads to a
  person.
- **A family is a string, never a union type.** A family with no styling yet
  renders with a generic icon and its own label. Adding one is a single entry
  in a data file, not a release.
- **A perk is a list of entries.** Combinations and bundles need no new
  family. A battle pass is a consumable pack. A tier that grants VIP access,
  a discount and a skin is three entries.

---

## 4. The catalog entry

```ts
type RewardLimit = {
  scope: "per_wallet" | "per_session" | "per_episode" | "per_question"
       | "per_week" | "per_drop" | "once";
  count?: number;              // when the limit is a number rather than one per thing
};

type RewardEntry = {
  sku: string;                 // stable id, e.g. "foundry_supporter_badge"
  label: string;               // what a person reads
  family: string;              // open list, see §3
  holding: "fungible" | "unique" | "role" | "price_rule" | "claim" | "manual";
  representation: "on_chain_nft" | "on_chain_token" | "off_chain" | "none";
  issuer: string;              // the app that fulfils it
  quantity?: number;           // when it is countable
  limit?: RewardLimit;         // a limit, in a form that can be enforced
  terms?: string;              // a condition on delivery that is not a limit
  summary: string;             // one line for a tooltip
  maturation?: Maturation;     // see §5
};
```

A limit used to sit in the free-text `terms` field, mixed in with things
that are not limits at all, so nothing could act on it. "One session" is a
limit and "Planned for a later phase" is a delivery caveat, and they were
written the same way. A limit is now a closed set of scopes plus an optional
count, so it can be enforced rather than only read. Anything that cannot be
enforced is no longer worded like a limit.

The wording of a limit states the unit of entitlement and carries no verb, so
the same scope reads the same on an access, a consumable and a recognition. A
spotlight title held for a week is "One per week", not "Consumed per week".
The phrase for each scope is written once, in the catalog module, so a limit
never reads differently on two surfaces.

The catalog is **data, not code**. While the backend is not wired, the Foundry
holds a local catalog file with exactly this shape, so the swap to the API is
one function and nothing else moves.

The catalog aligns with the platform layers that already exist, rather than
duplicating them:

| Platform layer | Role in a reward |
| --- | --- |
| **Provisions** | Item definitions: the sword, the badge, the material, with rarity and stack rules. Apps add types freely, and a definition carries no price |
| **Stockroom** | Offers: the SKU, the price, the limits, the sale window, the pack contents |
| **Reservoir** | Holdings, split by `unit_kind` into `fungible` (a count) and `unique` (one of, with metadata) |
| **Shipyard** | On-chain NFT assets, including soulbound identity markers |
| **Insignia** | Rank, threshold and discount keys |
| **Anchor**, **Sustain** | Claims and receipts, for entitlements that are claimed later |
| **App store, Aquifer** | Roles and feature flags, such as early access and VIP |

[18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md)
already decides that there is **one Foundry catalog** where each tier perk is
its own SKU, and that "per-project" is an attribute on the SKU rather than a
separate catalog. This document keeps that decision and gives it a schema.

### How many perks a tier carries

**There is no rule, and there is deliberately no rule.** The operator settled
this on 2026-12-18: the number of perks on a tier is a per-tier decision that
can be changed and adjusted as determined, not a convention the Foundry
enforces.

The reason matters, because the obvious reason to want a convention is the
wrong one. Two-per-tier looked like the pattern in the seed data, and it would
have been easy to write it down as a rule. But a tier is a promise, and a rule
about how many promises a tier carries creates pressure to pad tiers with
filler entries to reach a number. That is precisely what the catalog exists to
prevent: a perk is a reference to something an issuer committed to deliver.

The rule that does hold is the narrower one. **Every perk on a tier is
something the issuer can deliver unconditionally.** A tier whose only promise
is conditional is not a tier. The token allocation was the case in point: it
reads "if one is issued", so it cannot stand alone on a tier, and it was
replaced with a permanent Pro tier the tracker can honour today. The
conditional allocation stays in the catalog, where it belongs, as a secondary
perk for a project that expects a token.

A tier with one perk is fine when that one perk is the tier's whole point. A
marker that cannot be traded away, at the top of a ladder, is a stronger
promise than two generic ones, and it reads as deliberate rather than thin
once the convention is gone.

---

## 5. Maturation: a reward that is not ready yet

Some rewards are granted immediately and are not usable immediately. A token
that vests, a creature that hatches, a pass that becomes active at a launch.
The reward exists, and something is still happening to it.

```ts
type Maturation = {
  base_period: string;      // how long it takes with no participation
  driver: string;           // the shared signal name
  driver_owner: string;     // who defines the unit
  on_mature: string;        // what it becomes or unlocks when the period elapses
};
```

A maturing entry carries a lifecycle state, which is the answer to the
question this section was written for:

| State | Meaning |
| --- | --- |
| **Granted** | The entitlement exists. The player holds it |
| **Maturing** | It is progressing toward maturity |
| **Matured** | The period elapsed or was accelerated to completion |
| **Expired** | It matured into nothing, or the window closed |

The lifecycle state belongs to the **entry grant**, not to the catalog entry.
The catalog says what a maturing reward looks like. The grant says where this
one is in its life. One entry can have many grants, at different stages.

The driver is a **named shared signal**, not a Foundry-local counter. It is
referenced the way the namespace convention in
`Aqueduct Platform/docs/decisions/DP-05_CROSS_APP_ACCESS_AND_CONSENT.md`
references shared data: by name, so the consumer resolves it against the
ecosystem policy rather than against a hardcoded field.

**The state lives in the granted asset, not in the shared signal.** A player
who revokes a shared namespace stops future inputs and does not lose progress
already recorded. This matches the revocation semantics in DP-05, where a
revoke stops new cross-app writes and leaves existing state alone. It also
removes a trap: a player should never be able to make their own progress
disappear by exercising a consent control.

---

## 6. Alignment with the AquaNeo gestation

AquaNeo is the flagship world of the ecosystem: a flooded world where players
recover fragments of the Liquimind, with evolving creatures, preserved Moments,
a canon system and competition built around credibility rather than pay to
win. Its pitch says that growth is not driven purely by spending, and that
creatures evolve through participation, competition, discovery and
contribution across the ecosystem.

One part of it has **NFTs with a gestation period**. A player's participation,
of whatever type, speeds up the gestation.

**The closest existing mechanic** is the shooter badge: a soulbound dynamic NFT
that evolves by tier, with utility attached, in
`apps/shooter-game/docs/guides/sui-integration/NFT_BADGE_SYSTEM_PLAN.md`. It
advances on a count of games played. Two things are new here: the badge has a
**time** component rather than only a count, and the driver is **cross-app**
rather than local to the game.

### The chain

1. A person participates somewhere: plays the game, uses the PFP builder,
   funds a project, contributes to a mission.
2. The app that knows about it records it. For the Foundry, that is the
   contribution ledger with its methods and attestation tiers.
3. The signal is published to the shared scope.
4. AquaNeo reads the participation for that player and advances the maturation
   progress recorded in the NFT.

Step 3 is the new one for the Foundry. **The Foundry is a publisher to the
shared scope, which it is not today.** It reads cross-app data for the Hearth
path; it has never written to it. The plumbing is the same three-party
handshake the Hearth path needs: the app declares a shared namespace, the
ecosystem policy grants it write, and the player consents where the field
class is player-controlled. The groundwork overlaps, which makes this cheaper
than it looks.

### The split of ownership

| The Foundry owns | The Foundry does not own |
| --- | --- |
| What a contribution is, and how it is attested | The maturation rule and its thresholds |
| The events and the evidence behind them | The exchange rate between participation kinds |
| Publishing those facts to the shared scope | The asset, its visuals and its maturity |

The Foundry publishes typed, attested facts. It does not price its
contributions in gestation units, because that would make the Foundry the
price-setter of the flagship's progression. The ecosystem policy maps the
published facts into a participation unit, and AquaNeo consumes the result.
This keeps the boundary from
[18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md)
§1 intact: the platform holds the facts, the Foundry holds the meaning of its
own contribution, and the ecosystem decides how a shared unit is defined.

### The alignment risk

If the driver is a single raw total of participation events, the cheapest
activity dominates it, and one category of participation quietly becomes worth
more than the others. Funding is the case that matters most here: if the
exchange rate is proportional to SUI, then money buys gestation speed, which
contradicts the flagship's own line that growth is not driven by spending, and
it breaks the Foundry's rule that a funder is a contributor among contributors
rather than a larger one.

### The conversation to have with the AquaNeo builders

The unit and the weights are not the Foundry's to decide. The Foundry's part
is to publish facts that a shared driver can be built on, and to stay ready
while that is being settled elsewhere.

| What the Foundry holds and can attest | What the Foundry needs from the AquaNeo side |
| --- | --- |
| Funding events: a verified transfer to a project wallet, with the chain receipt | The name of the shared signal the maturation reads, in the `ecosystem.{namespace}.{field}` convention |
| Contribution events: merged work, reviews, hosted sessions, accepted missions, each with its method code, evidence and attestation tier | The definition of the participation unit, and the weight each kind of participation carries |
| Path credit and level, per path, derived from those events | The maturation rule: the base period, what shortens it, and what the NFT becomes at maturity |
| Project-scoped markers, and the list of projects a contribution supported | Where the maturation progress is recorded, so the Foundry can show the state without holding a second source of truth |

Three questions to put to them.

1. **What is the participation unit?** A session, a contribution, a path credit
   or a raw event count. And is it one number, or several counters with a
   policy that combines them.
2. **Does a funding contribution count, and what is its weight?** The direction
   so far is once per NFT rather than proportional to the amount funded, so
   that money cannot buy speed and a player cannot stack acceleration by
   funding repeatedly. That needs their confirmation.
3. **Who owns the mapping?** The platform cannot own it, because it must not
   invent stat catalogs. The ecosystem policy is the likely home, and the
   Foundry can publish into it without knowing the rate in advance.

One thing worth stating plainly to them: **the Foundry publishes facts, not
scores.** If the maturation driver needs a single number per player, that
number is computed on their side or in ecosystem policy, not in the Foundry.
The contribution ledger is evidence, not a verdict.

---

## 7. Who fulfils what

**Only registered entries are displayable.** A tier references catalog entries.
It cannot carry free text. A project cannot promise something that no issuer
has registered, because there would be nothing to reference.

The split of responsibility follows from the issuer rule:

- The **issuer** registers what it can actually deliver. Only the app that owns
  a game skin knows it can deliver a game skin.
- The **Foundry** curates the family taxonomy and displays the catalog.
- The **project** selects from the catalog. It does not author.

This is the part that makes the Foundry's promises true. The Foundry is the
display surface, so anything it shows must be something somebody committed to.

Most rewards do not need cross-app access at all. The reward path is a claim
path, not a shared-state path: funding happens, the Foundry issues a claim,
the issuer verifies and delivers, the issuer records it. Roles and feature
flags are app-private by design, and E1 deleted `EntitlementRegistry`, so the
issuer app checks its own gate. The only reward that needs a shared namespace
is a consumable that is meant to be redeemable somewhere else, which is the
cross-promo case already listed in
[07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) §3.2.

---

## 8. Two grant paths

The same catalog serves both ways of earning.

| Path | Trigger | What it grants |
| --- | --- | --- |
| **Funding** | A tier threshold in SUI is met | The entries that tier lists |
| **Contribution** | A mission is accepted, at the attestation tier its `reward_mode` requires | The entries the mission lists, plus path credit |

A mission's reward mode stays as
[17-projects-model.md](17-projects-model.md) §4.0.3 defines it: `prestige_only`
awards path credit with no token payout, and `prestige_plus_tokens` adds a
budget and a payout policy. What is new here is that both grant from one
catalog, so a project does not need a separate mechanism for "what funders get"
and "what contributors get".

---

## 9. Benefit and power

The one rule that governs every entry:

> **A reward changes what you get, not what gets decided.**

Access, items, discounts and credits are benefits. Scope, messaging, staffing
and votes are power. The size of the perk is irrelevant to which side it sits
on: a 10 SUI tier that grants a vote breaks the rule just as badly as a
1000 SUI tier does.

No entry may carry a decision right, whatever its family. This is the rule
that [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) §3.10 was
written to enforce, and it is why the following stay out:

| Idea | Why it stays out |
| --- | --- |
| Roadmap or milestone votes, vote tokens per round | Sells influence. Funding becomes leverage |
| Kudos credits that unlock perks | Makes recognition issued rather than earned, which is purchase in recognition's clothes |
| Signal boosts that change sort weight | Makes the top slot purchasable |
| Project featuring credits | Pays for visibility and lets treasuries buy past curation |

Recognition follows a separate path. Path ranks are earned and set through
Insignia when the criteria are met, and no catalog entry may grant one. A
funded tier can grant a **project-scoped** marker, which says nothing about
standing anywhere else in the ecosystem.

A maturation is a benefit, not a power, so it does not cross this line. A
faster birth is something you get. A vote is something you decide with.

---

## 10. How it renders

- **The legend** groups by family, so a reader learns the vocabulary once.
  It lives globally on the hub, not on every card.
- **A project card** shows the families that project offers, as icons with
  their family label.
- **A tier table** shows entries, each with its family, its label, its issuer
  and its terms. A quantity appears as a quantity.
- **Every entry names who fulfils it.** A person should never have to guess
  where a perk lands, especially when it lands in a different app from the one
  they are reading.
- **A maturing entry shows its state**, so a person can see that something is
  progressing rather than wondering why it has not landed yet.

The frontend work that follows from this model is tracked in
[_work/design-rebuild-plan.md](_work/design-rebuild-plan.md), in the Phase 2
options on the reward catalog and the legend.

---

## 11. Open questions

### Decided on 2026-12-18

Four of these are the Foundry's to settle, and they are settled.

**Who curates a family? The Foundry curates, issuers propose.** A family is
the grouping the legend teaches and the filter uses, so letting every issuer
coin one makes the legend meaningless and the filter unusable. When an issuer
needs something that does not fit, the answer is a new *entry* in an existing
family, not a new family. The list grows only when a kind of thing genuinely
cannot be described by any of the five, so the default is that it stays small.

**Where does a person see what they are owed? The Foundry links out, it does
not mirror.** The Foundry can show entitlements it issued, but a balance that
lives in the game is the game's to show, and splitting the view across two
apps is a real cost. A consolidated "what you are owed" screen needs the
platform's cross-app read and consent, which
[18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md)
§6.2 and the platform's own cross-app decision cover, so it is a later project
rather than a Phase 2 one. The Hearth cross-app read is the precedent.

**What happens to a promised entry when a project is cancelled? Two rules.**
The refund is automatic and in full, and an undelivered promise is void
rather than rolled over, because rolling a "closed build access" pass into an
unrelated project is nonsense. Anything already delivered stays delivered, so
a minted badge or an active discount survives. The funding side of this is
already covered in
[07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md) §3.3; these two
rules cover the delivered side, which it did not.

**Do entries carry a limit? Yes, and the limit is now machine-readable.** See
§4. A limit is a closed set of scopes plus an optional count, so it can be
enforced rather than only read, and anything that cannot be enforced is no
longer worded like a limit.

### Still open, and with the AquaNeo builders

These three are not the Foundry's to decide. The Foundry publishes typed,
attested facts and does not convert them into a unit. The platform cannot own
the mapping, because it must not invent stat catalogs, and AquaNeo should not
price the Foundry's contributions, so the SuiTwo ecosystem policy is the likely
home. The Foundry does not need a fallback here, because it does not compute
the aggregate. Recorded as D25 in the rebuild plan.

- **Who defines the participation unit?** A session, a contribution, a path
  credit or a raw event count.
- **One unit or separate counters?** The Foundry's preference is separate
  counters combined by policy, because a single converted unit sets an
  exchange rate between a play session and a merged pull request, and that
  rate ends up set by whichever activity is cheapest. Also an ecosystem
  decision rather than the Foundry's alone.
- **Does funding count toward maturation?** Direction so far: it counts, and
  the weight is **once per NFT**, not proportional to the amount funded. That
  keeps money from buying speed and stops a player stacking acceleration by
  funding repeatedly. To be confirmed with the AquaNeo builders.

The lifecycle-state question was answered by §5. A grant carries a state, and
the state lives with the grant.

### What is built now, and what waits

The skeleton is built. The catalog entry carries the maturation block, with a
named shared signal in the `ecosystem.{namespace}.{field}` convention, and one
entry, the dynamic badge, carries it as a worked example. The values in it
are provisional, and the lifecycle display waits on the participation unit
being settled.

That is the deliberate order. A schema published before you know what goes
into it is a schema you have to migrate, so the shape is fixed now and the
details are incorporated when the builders have them.

---

## 12. Cross-links

- Paths, ranks and the funding rule: [02-pillars-paths-and-funding-page.md](02-pillars-paths-and-funding-page.md)
- Contribution methods and attestation: [09-contribution-methods-tracking.md](09-contribution-methods-tracking.md)
- Project, tier and mission model: [17-projects-model.md](17-projects-model.md)
- Platform modules and the quarantined list: [07-aqueduct-modules-scope.md](07-aqueduct-modules-scope.md)
- Ownership boundary and the perk catalog decision: [18-product-vision-to-platform-api-alignment.md](18-product-vision-to-platform-api-alignment.md)
- The flagship and its world: `apps/shooter-game/docs/guides/suitwo/SUITWO_ECOSYSTEM_MASTER_PITCH.md`
- The existing soulbound badge mechanic: `apps/shooter-game/docs/guides/sui-integration/NFT_BADGE_SYSTEM_PLAN.md`
