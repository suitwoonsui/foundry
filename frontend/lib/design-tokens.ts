/**
 * The single source of truth for the Foundry design tokens that need to exist in
 * two forms: as Tailwind utilities, and as raw color values for inline
 * gradients and inset box shadows.
 *
 * The scalar tokens (void, ember, gold, the ink tiers, the surface tiers and the
 * line tiers) live in `app/globals.css` under `@theme`, because they are plain
 * CSS values that never need a JavaScript copy.
 *
 * The seven pillar accents live here. A pillar used to be defined twice, once
 * as a Tailwind class string in `contribution-paths.ts` and once as raw rgba in
 * `path-accents.ts`, and the two drifted on every ring. Each accent below is
 * written once, as a literal class string, and every other form is derived from
 * it by parsing. The literal string is also what Tailwind's scanner sees, which
 * is why the accent is written as a class rather than as a computed hex.
 */

import type { ProjectStatus } from "./types";

export const PATH_SLUGS = [
  "heralds",
  "council",
  "orators",
  "diplomats",
  "forge",
  "vault",
  "hearth",
] as const;

export type PathSlug = (typeof PATH_SLUGS)[number];

const PATH_LABELS: Record<PathSlug, string> = {
  heralds: "Heralds",
  council: "Council",
  orators: "Orators",
  diplomats: "Diplomats",
  forge: "Forge",
  vault: "Vault",
  hearth: "Hearth",
};

/**
 * The one definition of every pillar accent.
 *
 * The format is `from-<hex>/<alpha> to-<hex>/<alpha> ring-<hex>/<alpha>`.
 *
 * The alphas are uniform on purpose: 20 percent into the wash, 10 percent out
 * of it, 30 percent on the ring. A pillar reads the same on a path card, on a
 * project card, on a progress bar and on a detail page header, because there is
 * only one set of numbers behind all four.
 *
 * Forge stays in the amber family and never touches the brand ember, so "Forge"
 * and "primary action" are no longer the same hue.
 */
const ACCENT_CLASSES: Record<PathSlug, string> = {
  heralds: "from-[#f43f5e]/20 to-[#f97316]/10 ring-[#f43f5e]/30",
  council: "from-[#8b5cf6]/20 to-[#6366f1]/10 ring-[#8b5cf6]/30",
  orators: "from-[#0ea5e9]/20 to-[#06b6d4]/10 ring-[#0ea5e9]/30",
  diplomats: "from-[#10b981]/20 to-[#14b8a6]/10 ring-[#10b981]/30",
  forge: "from-[#f59e0b]/20 to-[#b45309]/10 ring-[#f59e0b]/30",
  vault: "from-[#71717a]/20 to-[#52525b]/10 ring-[#a1a1aa]/30",
  hearth: "from-[#f97316]/20 to-[#92400e]/10 ring-[#f97316]/30",
};

type Stop = { hex: string; alpha: number };

const STOP_PATTERN = /(from|to|ring)-\[#([0-9a-f]{6})\]\/(\d{1,3})/g;

function parseAccent(classString: string): { from: Stop; to: Stop; ring: Stop } {
  const stops: Partial<Record<"from" | "to" | "ring", Stop>> = {};
  for (const match of classString.matchAll(STOP_PATTERN)) {
    const key = match[1] as "from" | "to" | "ring";
    stops[key] = { hex: match[2], alpha: Number(match[3]) / 100 };
  }
  if (!stops.from || !stops.to || !stops.ring) {
    throw new Error(`Path accent is missing a stop: ${classString}`);
  }
  return { from: stops.from, to: stops.to, ring: stops.ring };
}

function rgba(stop: Stop): string {
  const r = parseInt(stop.hex.slice(0, 2), 16);
  const g = parseInt(stop.hex.slice(2, 4), 16);
  const b = parseInt(stop.hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${stop.alpha})`;
}

export type PathAccent = {
  readonly slug: PathSlug;
  readonly label: string;
  /** Gradient and ring utilities for a path surface, as one class string. */
  readonly accentClass: string;
  /** The ring utility on its own, for surfaces that set the ring separately. */
  readonly ringClass: string;
  /** Raw rgba values for inline gradients and inset box shadows. */
  readonly from: string;
  readonly to: string;
  readonly ring: string;
  /** Opaque stops for progress bars. */
  readonly progressFrom: string;
  readonly progressTo: string;
  /** The pillar colour on its own, for glyphs, dots and accent text. */
  readonly solid: string;
};

function buildAccent(slug: PathSlug): PathAccent {
  const accentClass = ACCENT_CLASSES[slug];
  const stops = parseAccent(accentClass);
  return {
    slug,
    label: PATH_LABELS[slug],
    accentClass,
    ringClass: `ring-[#${stops.ring.hex}]/${Math.round(stops.ring.alpha * 100)}`,
    from: rgba(stops.from),
    to: rgba(stops.to),
    ring: rgba(stops.ring),
    progressFrom: `#${stops.from.hex}`,
    progressTo: `#${stops.to.hex}`,
    solid: `#${stops.from.hex}`,
  };
}

export const PATH_ACCENTS: Record<PathSlug, PathAccent> = Object.fromEntries(
  PATH_SLUGS.map((slug) => [slug, buildAccent(slug)]),
) as Record<PathSlug, PathAccent>;

/** The accent for a path slug, or undefined when the slug is not a pillar. */
export function getPathAccent(slug: string): PathAccent | undefined {
  return PATH_ACCENTS[slug as PathSlug];
}

/**
 * The accent class string for a path slug. Used when building path surfaces so
 * the accent is never hand-written at the call site.
 */
export function getPathAccentClass(slug: string): string {
  return getPathAccent(slug)?.accentClass ?? "";
}

/**
 * Status tones.
 *
 * A chip used to be hardcoded emerald everywhere, so "Paused", "Ideation" and
 * "Building" rendered in the same green as "Funding Open". Tone now follows
 * lifecycle stage. The label always carries the meaning, so color reinforces it
 * rather than being the only signal.
 */
export type StatusTone = "live" | "paused" | "draft" | "done" | "neutral";

export const STATUS_TONES: Record<ProjectStatus, StatusTone> = {
  "Funding Open": "live",
  Building: "live",
  Paused: "paused",
  Ideation: "draft",
  "In Review": "draft",
  Complete: "done",
};

/** Chip treatment per tone. */
export const STATUS_CHIP_CLASSES: Record<StatusTone, string> = {
  live: "border-emerald-500/25 bg-emerald-500/10 text-emerald-200",
  paused: "border-amber-500/25 bg-amber-500/10 text-amber-200",
  draft: "border-sky-500/25 bg-sky-500/10 text-sky-200",
  done: "border-violet-500/25 bg-violet-500/10 text-violet-200",
  neutral: "border-line-default bg-surface-raised text-ink-secondary",
};

/**
 * Impact is a different dimension from status, so it stays neutral. One colored
 * chip per card means the eye goes to the status, which is the thing that
 * changes what someone does next.
 */
export const IMPACT_CHIP_CLASSES = "border-line-default bg-surface-raised text-ink-secondary";

export function getStatusTone(status: ProjectStatus): StatusTone {
  return STATUS_TONES[status];
}

export function getStatusChipClass(status: ProjectStatus): string {
  return STATUS_CHIP_CLASSES[getStatusTone(status)];
}

/**
 * Text for transient and developer-facing states, on an amber tint. The two
 * current uses are the preview-data banner and the wallet-unavailable notice.
 */
export const NOTICE_TEXT_CLASS = "text-amber-100/90";
export const NOTICE_CODE_CLASS = "text-amber-200/80";
export const WARN_TEXT_CLASS = "text-amber-200/90";

/**
 * The measure system.
 *
 * Two measures, used deliberately rather than by habit. The standard measure
 * holds grids, cards and lists. The reading measure holds prose, because a
 * line of text that runs the full width of a wide container is a line the eye
 * loses the start of the next one in.
 */
export const MEASURE_STANDARD = "mx-auto max-w-6xl px-4 sm:px-6";
export const MEASURE_READING = "mx-auto max-w-4xl px-4 sm:px-6";

/**
 * The card surface shadow.
 *
 * Depth is two cues stacked into one value: a drop shadow that lifts the
 * card off the page, and, on a card that sits on a pillar, that pillar's
 * ring. The inner top highlight is a separate element so it can fade in from
 * the edges rather than sitting as a flat line across the top.
 */
export function cardSurfaceShadow(ring?: string): string {
  const lift = "0 20px 60px -40px rgba(0, 0, 0, 0.9)";
  return ring ? `${ring}, ${lift}` : lift;
}

/** The accent ring for a path, as a box-shadow fragment. */
export function pathRingShadow(slug: string): string | undefined {
  const accent = getPathAccent(slug);
  return accent ? `inset 0 0 0 1px ${accent.ring}` : undefined;
}

/**
 * One hover signature.
 *
 * The audit found six card variants and they all hovered differently. These
 * three class strings are the whole signature: a surface that brightens, an
 * edge that strengthens, and a focus ring that is always the app accent.
 * Every button and link on the site uses one of these.
 */
export const ACTION_PRIMARY_CLASSES =
  "inline-flex min-h-[44px] items-center justify-center rounded-xl bg-surface-raised px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

export const ACTION_ACCENT_CLASSES =
  "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--foundry-accent)]/50 bg-[var(--foundry-accent)]/10 px-4 py-2 text-sm font-medium text-[var(--foundry-accent-bright)] transition-colors hover:bg-[var(--foundry-accent)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

export const ACTION_QUIET_CLASSES =
  "inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] transition-colors hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

/**
 * The social card palette.
 *
 * The social card is drawn by Satori, which has no access to the CSS cascade,
 * so these are the same values as the tokens in `app/globals.css` repeated as
 * literals. They live in the token module because that is where a colour is
 * allowed to be written down.
 *
 * No pillar colour is here. A pillar colour is read from `PATH_ACCENTS` at
 * runtime, because a pillar hue is allowed to move and the social card has to
 * follow it.
 */
export const OG_THEME = {
  page: "#0c0b09",
  card: "#131210",
  raised: "#1b1a18",
  inkPrimary: "#f4f4f5",
  inkSecondary: "#a1a1aa",
  inkMuted: "#8f8f97",
  accent: "#bc3a29",
  accentBright: "#e88073",
} as const;

/** The size of every social card. */
export const OG_SIZE = { width: 1200, height: 630 } as const;
