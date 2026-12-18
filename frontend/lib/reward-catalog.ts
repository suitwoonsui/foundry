/**
 * The reward catalog.
 *
 * A perk is not a label and not a sentence. It is a reference to a registered
 * catalog entry, and the catalog is data, not code, so adding a reward is a
 * data edit rather than a release.
 *
 * The model is described in `docs/20-rewards-and-incentives.md`. An entry
 * carries four independent attributes:
 *
 *   family          what the player gets         editorial, and an open list
 *   holding         how it is stored              platform-shaped
 *   representation  how it is delivered on chain  platform-shaped
 *   issuer          who fulfils it               the issuer
 *
 * The family is the grouping the legend teaches and the filter uses. It is a
 * plain string on an entry on purpose. A family that has not been named yet
 * still renders, with its own label and a generic icon, rather than breaking
 * the surface.
 */

/** One kind of reward, as the legend groups them. */
export type RewardFamily = {
  readonly slug: string;
  readonly label: string;
  readonly description: string;
};

/**
 * A limit on an entry, in a form that can be enforced.
 *
 * A limit used to live in the free-text `terms` field, mixed in with things
 * that are not limits at all, so nothing could act on it. The scope is a
 * closed set because the platform has to resolve it against something, and
 * the count is optional because some limits are one per thing rather than a
 * number.
 */
export type RewardLimit = {
  readonly scope:
    | "per_wallet"
    | "per_session"
    | "per_episode"
    | "per_question"
    | "per_week"
    | "per_drop"
    | "once";
  readonly count?: number;
};

/**
 * A reward that is granted before it can be used.
 *
 * The driver is a named shared signal, referenced by name so the consumer
 * resolves it against the ecosystem policy rather than against a hardcoded
 * field. The values are provisional until the AquaNeo builders settle the
 * participation unit, but the shape is fixed now so the API swap is one
 * function rather than a rewrite.
 */
export type Maturation = {
  readonly base_period: string;
  readonly driver: string;
  readonly driver_owner: string;
  readonly on_mature: string;
};

/** One registered reward. */
export type RewardEntry = {
  readonly sku: string;
  readonly label: string;
  readonly family: string;
  readonly holding: "fungible" | "unique" | "role" | "price_rule" | "claim" | "manual";
  readonly representation: "on_chain_nft" | "on_chain_token" | "off_chain" | "none";
  readonly issuer: string;
  readonly summary: string;
  readonly quantity?: number;
  /** A limit, in a form that can be enforced. */
  readonly limit?: RewardLimit;
  /** A condition on delivery that is not a limit. */
  readonly terms?: string;
  /** Set when the reward is granted before it can be used. */
  readonly maturation?: Maturation;
};

export const REWARD_FAMILIES: readonly RewardFamily[] = [
  {
    slug: "access",
    label: "Access",
    description: "Entry that a gate controls: early access, VIP, closed beta, a whitelist slot.",
  },
  {
    slug: "item",
    label: "Item",
    description: "A thing that exists in the world: a skin, a weapon, a PFP, an access pass.",
  },
  {
    slug: "consumable",
    label: "Consumable",
    description: "A quantity that gets spent down: credits, sessions, queue skips, boost supply.",
  },
  {
    slug: "price",
    label: "Price",
    description: "A rule that changes what something costs: reduced price, lifetime discount, fee waiver.",
  },
  {
    slug: "recognition",
    label: "Recognition",
    description: "A marker of standing: a project-scoped badge, a title, a spotlight slot.",
  },
];

const UNNAMED_FAMILY: RewardFamily = {
  slug: "other",
  label: "Other",
  description: "A reward kind the catalog has not named yet.",
};

function humanize(slug: string): string {
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

/** The family for a slug, falling back to an unnamed family for anything new. */
export function getRewardFamily(slug: string): RewardFamily {
  const known = REWARD_FAMILIES.find((f) => f.slug === slug);
  if (known) return known;
  return { ...UNNAMED_FAMILY, slug, label: humanize(slug) };
}

/** Who fulfils each reward. The issuer is the app that owns the asset. */
export const REWARD_ISSUERS: Record<string, string> = {
  foundry: "The Foundry",
  shooter: "The shooter game",
  tracker: "The tracker app",
};

export function getIssuerLabel(slug: string): string {
  return REWARD_ISSUERS[slug] ?? humanize(slug);
}

/**
 * The limit of an entry, in words.
 *
 * The phrase for each scope is written once here so the same limit never
 * reads differently on two surfaces. A phrase states the unit of entitlement
 * and carries no verb, so it reads the same on an access, a consumable and a
 * recognition. A title held for a week is not "consumed" per week.
 */
const LIMIT_PHRASES: Record<RewardLimit["scope"], string> = {
  per_wallet: "One per wallet",
  per_session: "One session",
  per_episode: "One per episode",
  per_question: "One per question",
  per_week: "One per week",
  per_drop: "One per drop",
  once: "One time",
};

const LIMIT_COUNT_PHRASES: Record<RewardLimit["scope"], string> = {
  per_wallet: "Up to {n} per wallet",
  per_session: "Up to {n} sessions",
  per_episode: "Up to {n} per episode",
  per_question: "Up to {n} per question",
  per_week: "Up to {n} per week",
  per_drop: "Up to {n} per drop",
  once: "One time",
};

export function getLimitLabel(limit: RewardLimit): string {
  if (limit.count == null) return LIMIT_PHRASES[limit.scope];
  return LIMIT_COUNT_PHRASES[limit.scope].replace("{n}", String(limit.count));
}

/**
 * The catalog.
 *
 * Every entry is something an issuer has committed to deliver. A project
 * selects from this list. It cannot author a perk that is not here, which is
 * what stops a tier from promising something nobody intends to fulfil.
 */
export const REWARD_CATALOG: readonly RewardEntry[] = [
  // Access
  {
    sku: "closed_build_access",
    label: "Closed build access",
    family: "access",
    holding: "fungible",
    representation: "off_chain",
    issuer: "shooter",
    summary: "A session with the unreleased build.",
    limit: { scope: "per_session" },
  },
  {
    sku: "private_beta",
    label: "Private beta",
    family: "access",
    holding: "role",
    representation: "none",
    issuer: "tracker",
    summary: "An account with access to the private beta.",
  },
  {
    sku: "early_recap_links",
    label: "Early recap links",
    family: "access",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "A link to each episode recap before it goes public.",
    limit: { scope: "per_episode" },
  },
  {
    sku: "priority_updates",
    label: "Priority updates",
    family: "access",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "Project updates ahead of the public channel.",
  },
  {
    sku: "roadmap_briefing_invite",
    label: "Roadmap briefing",
    family: "access",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "A seat at a roadmap briefing.",
  },
  {
    sku: "behind_the_scenes_call",
    label: "Behind the scenes call",
    family: "access",
    holding: "manual",
    representation: "none",
    issuer: "foundry",
    summary: "A call with the people working on the project.",
  },
  {
    sku: "whitelist_first_drops",
    label: "Whitelist first drops",
    family: "access",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "A guaranteed slot when a drop opens.",
    limit: { scope: "once" },
  },
  {
    sku: "ops_transparency_notes",
    label: "Ops transparency notes",
    family: "access",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "Notes on how the shared runway is being spent.",
  },

  // Item
  {
    sku: "early_portal_theme_nft",
    label: "Early portal theme",
    family: "item",
    holding: "unique",
    representation: "on_chain_nft",
    issuer: "foundry",
    summary: "A portal theme minted for early supporters.",
  },

  // Consumable
  {
    sku: "priority_ama_questions",
    label: "Priority AMA questions",
    family: "consumable",
    holding: "fungible",
    representation: "off_chain",
    issuer: "foundry",
    summary: "A place at the front of the AMA queue.",
    limit: { scope: "per_question" },
  },
  {
    sku: "token_allocation",
    label: "Token allocation",
    family: "consumable",
    holding: "fungible",
    representation: "on_chain_token",
    issuer: "tracker",
    summary: "An allocation of the project's token, if one is issued.",
    terms: "Only if the project issues a token. Never a tier's only promise.",
  },

  // Price
  {
    sku: "lifetime_cosmetic_discount",
    label: "Lifetime cosmetics discount",
    family: "price",
    holding: "price_rule",
    representation: "none",
    issuer: "shooter",
    summary: "A permanent discount on cosmetic items.",
  },
  {
    sku: "reduced_pro_tier",
    label: "Reduced Pro tier",
    family: "price",
    holding: "price_rule",
    representation: "none",
    issuer: "tracker",
    summary: "The Pro tier at a reduced rate.",
  },
  {
    sku: "lifetime_pro_tier",
    label: "Pro tier, permanently",
    family: "price",
    holding: "price_rule",
    representation: "none",
    issuer: "tracker",
    summary: "The Pro tier, for good.",
    terms: "The tracker honours this for the life of the account.",
  },

  // Recognition
  {
    sku: "vault_path_credit",
    label: "Counts toward your Vault path",
    family: "recognition",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "Funding counts toward recognition on the Vault path.",
  },
  {
    sku: "supporter_listing",
    label: "Supporter listing",
    family: "recognition",
    holding: "manual",
    representation: "none",
    issuer: "foundry",
    summary: "Your name in the supporter listing. Opt in.",
  },
  {
    sku: "supporter_badge",
    label: "Foundry Supporter badge",
    family: "recognition",
    holding: "unique",
    representation: "on_chain_nft",
    issuer: "foundry",
    summary: "A supporter badge for the display.",
  },
  {
    sku: "dynamic_badge_nft",
    label: "Dynamic badge",
    family: "recognition",
    holding: "unique",
    representation: "on_chain_nft",
    issuer: "foundry",
    summary: "A badge that changes as your standing changes.",
    terms: "Minted when the badge ships",
    maturation: {
      base_period: "Provisional. One season, pending the AquaNeo builders.",
      driver: "ecosystem.participation.maturity",
      driver_owner: "SuiTwo ecosystem policy",
      on_mature: "The badge reaches its final tier and unlocks the utility attached to it.",
    },
  },
  {
    sku: "spotlight_title",
    label: "Spotlight title",
    family: "recognition",
    holding: "claim",
    representation: "none",
    issuer: "foundry",
    summary: "A week in the contributor spotlight.",
    limit: { scope: "per_week" },
  },
  {
    sku: "patch_note_credits",
    label: "Credits in patch notes",
    family: "recognition",
    holding: "claim",
    representation: "none",
    issuer: "shooter",
    summary: "Your name in the patch notes.",
  },
  {
    sku: "project_badge_nft",
    label: "Project badge",
    family: "recognition",
    holding: "unique",
    representation: "on_chain_nft",
    issuer: "shooter",
    summary: "A badge marking you as an early backer of this project.",
  },
  {
    sku: "soulbound_marker",
    label: "Soulbound marker",
    family: "recognition",
    holding: "unique",
    representation: "on_chain_nft",
    issuer: "shooter",
    summary: "A marker that cannot be traded away.",
    terms: "Planned for a later phase",
  },
  {
    sku: "launch_notes_credit",
    label: "Name in launch notes",
    family: "recognition",
    holding: "manual",
    representation: "none",
    issuer: "foundry",
    summary: "Your name in the launch notes.",
  },
  {
    sku: "cobranded_recap",
    label: "Co-branded recap",
    family: "recognition",
    holding: "manual",
    representation: "none",
    issuer: "foundry",
    summary: "A recap that carries the project name alongside its partner.",
  },
  {
    sku: "hub_acknowledgement",
    label: "Acknowledgement on the hub",
    family: "recognition",
    holding: "manual",
    representation: "none",
    issuer: "foundry",
    summary: "An acknowledgement on the project hub.",
  },
];

export function getRewardEntry(sku: string): RewardEntry | undefined {
  return REWARD_CATALOG.find((e) => e.sku === sku);
}

/** Resolve SKUs to entries, dropping anything the catalog does not know. */
export function resolveRewardEntries(skus: readonly string[]): RewardEntry[] {
  const out: RewardEntry[] = [];
  for (const sku of skus) {
    const entry = getRewardEntry(sku);
    if (entry) out.push(entry);
  }
  return out;
}

/** The families present in a set of entries, in legend order, without repeats. */
export function getFamiliesForEntries(entries: readonly RewardEntry[]): RewardFamily[] {
  const present = new Set(entries.map((e) => e.family));
  const out: RewardFamily[] = [];
  for (const family of REWARD_FAMILIES) {
    if (present.has(family.slug)) out.push(family);
  }
  for (const slug of present) {
    if (!REWARD_FAMILIES.some((f) => f.slug === slug)) out.push(getRewardFamily(slug));
  }
  return out;
}
