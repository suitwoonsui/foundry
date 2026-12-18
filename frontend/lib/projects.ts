import type { FoundryProject } from "./types";
import { getFamiliesForEntries, resolveRewardEntries, type RewardEntry, type RewardFamily } from "./reward-catalog";

export const PROJECTS: readonly FoundryProject[] = [
  {
    slug: "general-support",
    pathSlugs: ["vault"],
    name: "The shared runway",
    shortGoal: "Fund the Foundry’s shared runway without inflating any single project’s progress.",
    description:
      "A general support lane for operational runway, infrastructure, and cross-project work. Contributions here count toward Vault recognition, but are intentionally not attributed to any specific project.",
    category: "Treasury & Ops",
    status: "Funding Open",
    tags: ["runway", "ops", "infrastructure", "vault"],
    impact: "Community",
    risk: "Low",
    timeline: "Short",
    fundingBand: "1k-5k",
    targetSui: 5000,
    raisedSui: 0,
    walletLabel: "wallet_general_support.sui",
    whyItMatters: [
      "Keeps project-specific funding honest by separating shared runway from project momentum.",
      "Creates a clean option for supporters who want to help without picking a single initiative.",
    ],
    tiers: [
      { minSui: 10, label: "Backer", perks: ["vault_path_credit", "supporter_listing"] },
      { minSui: 100, label: "Patron", perks: ["priority_updates", "roadmap_briefing_invite"] },
      { minSui: 500, label: "Cornerstone", perks: ["ops_transparency_notes", "hub_acknowledgement"] },
    ],
    milestones: [
      { id: "m1", title: "General support wallet live", done: false },
      { id: "m2", title: "Runway reporting on hub", done: false },
    ],
    team: [{ name: "Ops", role: "Stewardship + reporting" }],
    faqs: [
      {
        q: "Does this fund a specific project?",
        a: "No. This lane supports shared runway and cross-project work. It is intentionally not attributed to a single project’s progress.",
      },
      {
        q: "Does this still count for recognition?",
        a: "Yes. General support is still verifiable funding and counts toward Vault recognition.",
      },
    ],
    updatedAt: "2026-04-06",
    trendingScore: 70,
  },
  {
    slug: "weekly-spaces-boost",
    pathSlugs: ["orators", "heralds"],
    name: "Weekly Spaces boost",
    shortGoal: "Launch a four-week Spaces cadence to keep shipping visible and community-led.",
    description:
      "A focused marketing push: recurring Spaces, recap threads, and aligned messaging so supporters see momentum every week, not a one-off announcement.",
    category: "Marketing",
    status: "Funding Open",
    tags: ["Sui", "community", "Spaces", "narrative"],
    impact: "Community",
    risk: "Low",
    timeline: "Short",
    fundingBand: "1k-5k",
    targetSui: 1500,
    raisedSui: 860,
    walletLabel: "wallet_marketing_push_march2026.sui",
    whyItMatters: [
      "Keeps progress legible without hiding behind a single treasury.",
      "Pairs live conversation with transparent funding so trust stays high.",
    ],
    tiers: [
      {
        minSui: 25,
        label: "Spark",
        perks: ["supporter_badge", "early_recap_links"],
      },
      {
        minSui: 100,
        label: "Signal",
        perks: ["dynamic_badge_nft", "priority_ama_questions"],
      },
      {
        minSui: 200,
        label: "Beacon",
        perks: ["spotlight_title", "whitelist_first_drops"],
      },
    ],
    milestones: [
      { id: "m1", title: "Run of show + weekly calendar", done: true, eta: "Week 1" },
      { id: "m2", title: "First 4 Spaces shipped", done: false, eta: "Weeks 2 to 5" },
      { id: "m3", title: "Public recap hub live", done: false, eta: "Week 5" },
    ],
    team: [
      { name: "Ops lead", role: "Program owner", handle: "@foundry.ops" },
      { name: "Community", role: "Hosts & moderation", handle: "@foundry.comm" },
    ],
    faqs: [
      {
        q: "Is this a donation?",
        a: "It is direct support with planned perks. Wallet transparency comes in Phase 2; perks start manual and high-signal.",
      },
      {
        q: "Where does the SUI go?",
        a: "To this project’s dedicated wallet once live. For now, numbers on the hub are illustrative (Phase 1).",
      },
    ],
    updatedAt: "2026-03-28",
    trendingScore: 92,
  },
  {
    slug: "recon-tactics-prototype",
    pathSlugs: ["forge", "hearth"],
    name: "Recon Tactics prototype",
    shortGoal: "Ship a playable vertical slice for a tactics mini-game with on-chain identity hooks.",
    description:
      "A scoped game slice to validate feel, session length, and wallet moments before scaling art and content.",
    category: "Games",
    status: "Building",
    tags: ["Sui", "shooter game", "prototype", "NFT"],
    impact: "Tech",
    risk: "Medium",
    timeline: "Medium",
    fundingBand: "5k-25k",
    targetSui: 8000,
    raisedSui: 3200,
    walletLabel: "wallet_recon_tactics.sui",
    whyItMatters: [
      "Proves out loop + wallet UX without betting the whole roadmap.",
      "Creates a clean surface for early believers to follow real commits.",
    ],
    tiers: [
      { minSui: 50, label: "Playtester", perks: ["closed_build_access", "patch_note_credits"] },
      { minSui: 250, label: "Patron", perks: ["lifetime_cosmetic_discount", "project_badge_nft"] },
      { minSui: 750, label: "Architect", perks: ["soulbound_marker"] },
    ],
    milestones: [
      { id: "m1", title: "Core loop greybox", done: true },
      { id: "m2", title: "Wallet connect + guest mode", done: true },
      { id: "m3", title: "First public playtest", done: false, eta: "Apr 2026" },
    ],
    team: [{ name: "Game lead", role: "Design & direction" }],
    faqs: [
      { q: "Will perks auto-grant?", a: "Phase 1 is display-only; fulfillment becomes automated in later phases." },
    ],
    updatedAt: "2026-03-30",
    trendingScore: 88,
  },
  {
    slug: "crypto-tracker-dashboard",
    pathSlugs: ["forge", "hearth"],
    name: "Crypto tracker dashboard",
    shortGoal: "A lightweight portfolio + Sui activity view for power users and creators.",
    description:
      "Read-first balances and activity with a path toward alerts, labels, and creator-focused workflows.",
    category: "Apps",
    status: "Ideation",
    tags: ["dashboard", "indexer", "tools"],
    impact: "Revenue",
    risk: "Medium",
    timeline: "Long",
    fundingBand: "25k+",
    targetSui: 30000,
    raisedSui: 1200,
    walletLabel: "wallet_crypto_tracker.sui",
    whyItMatters: [
      "Reduces context switching for people already in your ecosystem.",
      "Creates a reusable component layer for future apps.",
    ],
    tiers: [
      { minSui: 100, label: "Insider", perks: ["private_beta", "reduced_pro_tier"] },
      { minSui: 500, label: "Backer", perks: ["lifetime_pro_tier"] },
    ],
    milestones: [
      { id: "m1", title: "UX spec + API map", done: false },
      { id: "m2", title: "MVP read-only balances", done: false },
    ],
    team: [{ name: "Product", role: "Owner" }],
    faqs: [{ q: "Why so early?", a: "Phase 1 is visibility-only; funding activates when the wallet is wired." }],
    updatedAt: "2026-03-20",
    trendingScore: 40,
  },
  {
    slug: "contributor-portal-v1",
    pathSlugs: ["council", "hearth"],
    name: "Contributor portal v1",
    shortGoal: "Central place for paths (Heralds, Forge, Vault…) with clear next steps, no pay-to-rank.",
    description:
      "Explains how to plug in as a Herald, Forge, Vault, or other path, without conflating money with rank.",
    category: "Community Tools",
    status: "In Review",
    tags: ["onboarding", "identity", "Discord"],
    impact: "Community",
    risk: "Low",
    timeline: "Sprint",
    fundingBand: "<1k",
    targetSui: 800,
    raisedSui: 0,
    whyItMatters: [
      "Makes “choose your path” real on the site, not just in docs.",
      "Keeps funding as one path among equals.",
    ],
    tiers: [
      { minSui: 10, label: "Supporter", perks: ["launch_notes_credit"] },
      { minSui: 75, label: "Pillar seed", perks: ["early_portal_theme_nft"] },
    ],
    milestones: [{ id: "m1", title: "IA + copy deck", done: false }],
    team: [],
    faqs: [],
    updatedAt: "2026-03-25",
    trendingScore: 55,
  },
  {
    slug: "dex-listing-readiness",
    pathSlugs: ["diplomats", "vault"],
    name: "DEX listing readiness",
    shortGoal: "Liquidity, routing checks, and comms pack for a disciplined listing push.",
    description:
      "Coordinates liquidity depth, routing sanity checks, and a calm comms narrative so listings land cleanly.",
    category: "Partnerships & Listings",
    status: "Paused",
    tags: ["DEX", "liquidity", "marketing"],
    impact: "Growth",
    risk: "High",
    timeline: "Medium",
    fundingBand: "5k-25k",
    targetSui: 12000,
    raisedSui: 5400,
    whyItMatters: [
      "Coordinates technical and narrative readiness so listings do not feel rushed.",
    ],
    tiers: [{ minSui: 500, label: "Sponsor", perks: ["cobranded_recap", "behind_the_scenes_call"] }],
    milestones: [
      { id: "m1", title: "Routing simulations", done: true },
      { id: "m2", title: "Comms freeze", done: false },
    ],
    team: [{ name: "Partnerships", role: "Lead" }],
    faqs: [],
    updatedAt: "2026-02-10",
    trendingScore: 30,
  },
] as const;

/** Top projects for the home dashboard (by trending score). */
export function getHomeHighlightProjects(max = 6): FoundryProject[] {
  return [...PROJECTS]
    .sort((a, b) => (b.trendingScore ?? 0) - (a.trendingScore ?? 0))
    .slice(0, max);
}

/**
 * The funding state, in the order the home page reads it.
 *
 * Open projects come first, because "what is funding now" is the question the
 * home page leads with. The rest follow by how much they have raised.
 */
export function getProjectsByFundingMomentum(): FoundryProject[] {
  return [...PROJECTS].sort((a, b) => {
    const aOpen = a.status === "Funding Open" ? 1 : 0;
    const bOpen = b.status === "Funding Open" ? 1 : 0;
    if (aOpen !== bOpen) return bOpen - aOpen;
    return b.raisedSui - a.raisedSui;
  });
}

/** Total raised across every project, in SUI. */
export function getTotalRaisedSui(): number {
  return PROJECTS.reduce((sum, p) => sum + p.raisedSui, 0);
}

/** Total raised across the projects that are funding right now, in SUI. */
export function getTotalOpenRaisedSui(): number {
  return PROJECTS.filter((p) => p.status === "Funding Open").reduce((sum, p) => sum + p.raisedSui, 0);
}

/** The projects that are funding right now. */
export function getOpenProjects(): FoundryProject[] {
  return PROJECTS.filter((p) => p.status === "Funding Open");
}

/** All projects for the home carousel, newest momentum first. */
export function getAllProjectsSortedByTrending(): FoundryProject[] {
  return [...PROJECTS].sort((a, b) => (b.trendingScore ?? 0) - (a.trendingScore ?? 0));
}

export function countProjectsFundingOpen(): number {
  return PROJECTS.filter((p) => p.status === "Funding Open").length;
}

export function getProjectCount(): number {
  return PROJECTS.length;
}

export function getProjectBySlug(slug: string): FoundryProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return PROJECTS.map((p) => p.slug);
}

/** Every reward a project grants, across its tiers. */
export function getProjectRewardEntries(project: FoundryProject): RewardEntry[] {
  return resolveRewardEntries(project.tiers.flatMap((t) => t.perks));
}

/** The catalog SKUs a project grants. */
export function getProjectRewardSkus(project: FoundryProject): readonly string[] {
  return project.tiers.flatMap((t) => t.perks);
}

/** The families a project offers, in legend order. */
export function getProjectRewardFamilies(project: FoundryProject): RewardFamily[] {
  return getFamiliesForEntries(getProjectRewardEntries(project));
}
