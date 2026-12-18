import type { ContributionPath } from "./types";
import { getPathAccentClass } from "./design-tokens";

/** The seven named paths (Seven Pillars of the Foundry). Slugs and routes use `paths`. */
export const CONTRIBUTION_PATHS: readonly ContributionPath[] = [
  {
    slug: "heralds",
    name: "The Heralds",
    shortLabel: "Heralds",
    tagline: "Rally attention, sharpen the message, bring the right eyes to our work.",
    homeCue: "Reach & raids",
    whatYouDo:
      "You speak with signal and care. You coordinate lifts in public, carry our narrative, and help curious strangers become the people who were meant to find us.",
    accentClass: getPathAccentClass("heralds"),
    levels: [
      {
        id: "herald-1",
        name: "Spark",
        summary: "Arrive curious, learn our voice, and join the push.",
        sublevels: [
          { id: "spark-i", name: "Spark I", summary: "Participate with valid proof inside declared raid windows." },
          { id: "spark-ii", name: "Spark II", summary: "Show consistency across multiple raid windows (not a one-off burst)." },
          { id: "spark-iii", name: "Spark III", summary: "Add one quality signal: a strong asset, clean coordination, or steward-noted helpfulness." },
        ],
      },
      {
        id: "herald-2",
        name: "Signal",
        summary: "Lead short bursts and keep the crew in rhythm.",
        sublevels: [
          { id: "signal-i", name: "Signal I", summary: "Reliable raid participation plus occasional “above baseline” lifts." },
          { id: "signal-ii", name: "Signal II", summary: "Co-lead a raid or consistently ship on-brief assets." },
          { id: "signal-iii", name: "Signal III", summary: "Run at least one clean campaign window end-to-end with recap." },
        ],
      },
      {
        id: "herald-3",
        name: "Beacon",
        summary: "Own the tone, coach others, and land the story.",
        sublevels: [
          { id: "beacon-i", name: "Beacon I", summary: "Repeated leadership with steady approval and low abuse risk." },
          { id: "beacon-ii", name: "Beacon II", summary: "Mentor others and raise quality across the group (steward/peer attested)." },
          { id: "beacon-iii", name: "Beacon III", summary: "Sets standards: messaging, briefs, and training others to lead." },
        ],
      },
    ],
  },
  {
    slug: "council",
    name: "The Council",
    shortLabel: "Council",
    tagline: "Challenge the plan, tighten the story, so launch day carries the narrative you chose.",
    homeCue: "Strategy",
    whatYouDo:
      "You read roadmaps the way a mentor reads a speech: line by line, for the audience. You pressure-test strategy, refine positioning, and name the blind spot before the world does.",
    accentClass: getPathAccentClass("council"),
    levels: [
      {
        id: "c1",
        name: "Scribe",
        summary: "Leave sharp notes on direction, decks, and docs.",
        sublevels: [
          { id: "scribe-i", name: "Scribe I", summary: "Delivers clear feedback tied to specifics (links, sections, tradeoffs)." },
          { id: "scribe-ii", name: "Scribe II", summary: "Feedback is repeatedly adopted or acknowledged by maintainers/stewards." },
          { id: "scribe-iii", name: "Scribe III", summary: "Produces at least one “reference-grade” note others point back to." },
        ],
      },
      {
        id: "c2",
        name: "Sage",
        summary: "Thread reviews and connect workstreams across the whole picture.",
        sublevels: [
          { id: "sage-i", name: "Sage I", summary: "Connects inputs across threads into a coherent recommendation." },
          { id: "sage-ii", name: "Sage II", summary: "Spots risks early and proposes feasible mitigations." },
          { id: "sage-iii", name: "Sage III", summary: "Guides group decisions through hard tradeoffs with calm clarity." },
        ],
      },
      {
        id: "c3",
        name: "Oracle",
        summary: "Set the bar and walk others through hard judgment calls.",
        sublevels: [
          { id: "oracle-i", name: "Oracle I", summary: "Sets decision quality standards others follow." },
          { id: "oracle-ii", name: "Oracle II", summary: "Mentors reviewers; turns messy input into crisp direction." },
          { id: "oracle-iii", name: "Oracle III", summary: "Trusted steward-level judgment: helps pick the right bets, repeatedly." },
        ],
      },
    ],
  },
  {
    slug: "orators",
    name: "The Orators",
    shortLabel: "Orators",
    tagline: "Hold the room, host the moment, welcome newcomers with warmth and purpose.",
    homeCue: "Voice & stages",
    whatYouDo:
      "You open the meeting on time, on purpose, and with room for questions. You run Spaces, AMAs, and public beats so our ecosystem stays legible, human, and worth returning to.",
    accentClass: getPathAccentClass("orators"),
    levels: [
      {
        id: "o1",
        name: "Voice",
        summary: "Co-host with warmth, ask sharp questions, hold attention.",
        sublevels: [
          { id: "voice-i", name: "Voice I", summary: "Verified participation: co-host, speaker segment, or small hosted beat." },
          { id: "voice-ii", name: "Voice II", summary: "Consistent stage presence with good pacing and on-topic questions." },
          { id: "voice-iii", name: "Voice III", summary: "Hosts at least one clean event that meets the quality bar (steward verified)." },
        ],
      },
      {
        id: "o2",
        name: "Curator",
        summary: "Program recurring beats: shape lineup, arc, and flow for Spaces and AMAs.",
        sublevels: [
          { id: "curator-i", name: "Curator I", summary: "Runs repeatable formats and keeps events tight." },
          { id: "curator-ii", name: "Curator II", summary: "Programs a short series with consistent cadence." },
          { id: "curator-iii", name: "Curator III", summary: "Improves the whole stage: guests, arc, and follow-up recaps." },
        ],
      },
      {
        id: "o3",
        name: "Maestro",
        summary: "Train hosts, lock cadence, tie stages to shipped work.",
        sublevels: [
          { id: "maestro-i", name: "Maestro I", summary: "Owns a signature series and keeps it alive across a season." },
          { id: "maestro-ii", name: "Maestro II", summary: "Trains other hosts and raises the bar (peer/steward attested)." },
          { id: "maestro-iii", name: "Maestro III", summary: "Ties stages to shipped work and turns events into enduring narrative." },
        ],
      },
    ],
  },
  {
    slug: "diplomats",
    name: "The Diplomats",
    shortLabel: "Diplomats",
    tagline: "Open doors, keep both sides heard, turn introductions into lasting tracks.",
    homeCue: "Partnerships",
    whatYouDo:
      "You build handshakes that survive the inbox. You prepare integrations and listings, follow through with care, and grow relationships that pay the community back over time.",
    accentClass: getPathAccentClass("diplomats"),
    levels: [
      {
        id: "d1",
        name: "Envoy",
        summary: "Offer warm intros and follow up like you mean it.",
        sublevels: [
          { id: "envoy-i", name: "Envoy I", summary: "Steward-attested intro(s) with consent and clear follow-up." },
          { id: "envoy-ii", name: "Envoy II", summary: "Reliable handoffs: keeps both sides informed and aligned." },
          { id: "envoy-iii", name: "Envoy III", summary: "Supports a track to a concrete milestone (even if small)." },
        ],
      },
      {
        id: "d2",
        name: "Emissary",
        summary: "Own the partner track and keep alignment with care.",
        sublevels: [
          { id: "emissary-i", name: "Emissary I", summary: "Owns a track through multiple stages." },
          { id: "emissary-ii", name: "Emissary II", summary: "Lands at least one verified public milestone." },
          { id: "emissary-iii", name: "Emissary III", summary: "Maintains long-term alignment and prevents drift." },
        ],
      },
      {
        id: "d3",
        name: "Ambassador",
        summary: "Frame how we partner and coach others to do the same.",
        sublevels: [
          { id: "ambassador-i", name: "Ambassador I", summary: "Repeated milestone delivery with discretion and professionalism." },
          { id: "ambassador-ii", name: "Ambassador II", summary: "Defines templates/standards for outreach and follow-through." },
          { id: "ambassador-iii", name: "Ambassador III", summary: "Coaches others and scales the partnership function." },
        ],
      },
    ],
  },
  {
    slug: "forge",
    name: "The Forge",
    shortLabel: "Forge",
    tagline: "Shape the artifact, ship the tool, hold the standard others build on.",
    homeCue: "Build & ship",
    whatYouDo:
      "You turn ideas into something we can touch: interfaces, contracts, and glue code. You make the rest of us faster, safer, and proud to point at what is live.",
    accentClass: getPathAccentClass("forge"),
    levels: [
      {
        id: "f1",
        name: "Apprentice",
        summary: "Ship fixes, small features, and honest prototypes.",
        sublevels: [
          { id: "apprentice-i", name: "Apprentice I", summary: "First accepted contributions: merged PR or accepted deliverable." },
          { id: "apprentice-ii", name: "Apprentice II", summary: "Multiple accepted contributions across more than one day." },
          { id: "apprentice-iii", name: "Apprentice III", summary: "One meaningful fix/feature or consistently helpful code reviews." },
        ],
      },
      {
        id: "f2",
        name: "Engineer",
        summary: "Own slices end-to-end that others rely on.",
        sublevels: [
          { id: "engineer-i", name: "Engineer I", summary: "Owns a small area/module with reliable delivery." },
          { id: "engineer-ii", name: "Engineer II", summary: "Ships higher-impact work (feature/infra) with maintainer trust." },
          { id: "engineer-iii", name: "Engineer III", summary: "Leads through reviews, design choices, and clean handoffs." },
        ],
      },
      {
        id: "f3",
        name: "Architect",
        summary: "Define structure, standards, and technical direction.",
        sublevels: [
          { id: "architect-i", name: "Architect I", summary: "Sets patterns others follow (accepted ADRs, core refactors)." },
          { id: "architect-ii", name: "Architect II", summary: "Mentors contributors and improves team throughput." },
          { id: "architect-iii", name: "Architect III", summary: "Owns system-level direction and keeps quality high across releases." },
        ],
      },
    ],
  },
  {
    slug: "vault",
    name: "The Vault",
    shortLabel: "Vault",
    tagline: "Fund the milestone, stay visible, back the work with clear roles and plain intent.",
    homeCue: "Fuel runway",
    whatYouDo:
      "You put capital where the next release can breathe: campaigns, liquidity, runway. You support builders with clear intent: backing the craft while keeping accountability and roles easy for everyone to read.",
    accentClass: getPathAccentClass("vault"),
    levels: [
      {
        id: "v1",
        name: "Patron",
        summary: "Put fuel where the next milestone can run.",
        sublevels: [
          { id: "patron-i", name: "Patron I", summary: "First verified support to a project wallet/campaign." },
          { id: "patron-ii", name: "Patron II", summary: "Repeat support across time (not a single spike)." },
          { id: "patron-iii", name: "Patron III", summary: "Funds a specific milestone push with clear intent." },
        ],
      },
      {
        id: "v2",
        name: "Steward",
        summary: "Back projects steadily with transparent wallets.",
        sublevels: [
          { id: "steward-i", name: "Steward I", summary: "Consistent seasonal support with clean provenance." },
          { id: "steward-ii", name: "Steward II", summary: "Opt-in transparency (label) or steward-attested identity." },
          { id: "steward-iii", name: "Steward III", summary: "Supports multiple milestones without attempting to steer unfairly." },
        ],
      },
      {
        id: "v3",
        name: "Cornerstone",
        summary: "Anchor bigger pushes with public, plain alignment.",
        sublevels: [
          { id: "cornerstone-i", name: "Cornerstone I", summary: "Anchors major pushes with disciplined behavior." },
          { id: "cornerstone-ii", name: "Cornerstone II", summary: "Enables long-run runway (repeat support; anti-wash clean)." },
          { id: "cornerstone-iii", name: "Cornerstone III", summary: "Sets the cultural standard for funding without control." },
        ],
      },
    ],
  },
  {
    slug: "hearth",
    name: "The Hearth",
    shortLabel: "Hearth",
    tagline: "Come back, belong, and let real use prove what the forge built.",
    homeCue: "Live products",
    whatYouDo:
      "You belong at the heart of the story: you play the game, use the tool, open the wallet. Return visits, deep loops, and belonging are how we know the work earned its fire.",
    accentClass: getPathAccentClass("hearth"),
    levels: [
      {
        id: "hearth-1",
        name: "Visitor",
        summary: "Cross the threshold with real onboarding and first honest time in the product.",
        sublevels: [
          { id: "visitor-i", name: "Visitor I", summary: "Connects and completes first meaningful action." },
          { id: "visitor-ii", name: "Visitor II", summary: "Returns at least once; not a drive-by." },
          { id: "visitor-iii", name: "Visitor III", summary: "Completes an onboarding depth step (event/playtest/tournament/etc.)." },
        ],
      },
      {
        id: "hearth-2",
        name: "Resident",
        summary: "Return often, learn the loops, and take your seat at the Hearth.",
        sublevels: [
          { id: "resident-i", name: "Resident I", summary: "Qualifying activity across multiple distinct days." },
          { id: "resident-ii", name: "Resident II", summary: "Shows depth: engages core loops beyond onboarding." },
          { id: "resident-iii", name: "Resident III", summary: "Reliable return behavior across a season window." },
        ],
      },
      {
        id: "hearth-3",
        name: "Fixture",
        summary: "Become essential. The Hearth is fuller because you keep showing up.",
        sublevels: [
          { id: "fixture-i", name: "Fixture I", summary: "Sustained return behavior with strong anti-sybil confidence." },
          { id: "fixture-ii", name: "Fixture II", summary: "Becomes a recognizable regular (optionally steward-tagged)." },
          { id: "fixture-iii", name: "Fixture III", summary: "A season-long presence that meaningfully lifts the community rhythm." },
        ],
      },
    ],
  },
] as const;

export function getPathBySlug(slug: string): ContributionPath | undefined {
  return CONTRIBUTION_PATHS.find((p) => p.slug === slug);
}

export function getAllPathSlugs(): string[] {
  return CONTRIBUTION_PATHS.map((p) => p.slug);
}

/**
 * The order the paths appear in everywhere the site lists them.
 *
 * There is one order now, and it is the documented one in `CONTRIBUTION_PATHS`.
 * The paths page draws them as a circle around the reader, the home column and
 * the about strip list them in that same sequence, and the Hearth is the
 * seventh of the seven.
 *
 * There used to be a second order for the home page, with the Hearth in the
 * middle of the row because it is the one everyone shares. Two lists of one
 * thing is how they drift apart, and it also said what the circle had already
 * contradicted: that one path belongs in the middle.
 */
export function getOrderedPaths(): readonly ContributionPath[] {
  return CONTRIBUTION_PATHS;
}
