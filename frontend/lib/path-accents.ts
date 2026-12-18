/**
 * How a project's path list maps onto the pillar accents.
 *
 * The accent values themselves live in `design-tokens.ts`. This module only
 * decides the shape of the result: none, one path, or two paths.
 */

import { PATH_ACCENTS, PATH_SLUGS, type PathAccent, type PathSlug } from "./design-tokens";

export { PATH_SLUGS, type PathSlug } from "./design-tokens";
export type { PathAccent };

function normalizePathSlugs(slugs: readonly string[] | undefined): PathSlug[] {
  if (!slugs?.length) return [];
  const set = new Set<string>(PATH_SLUGS);
  return slugs.filter((s): s is PathSlug => set.has(s));
}

export type ProjectPathAccent =
  | { mode: "none" }
  | { mode: "single"; layer: PathAccent }
  | { mode: "dual"; a: PathAccent; b: PathAccent };

export function getProjectPathAccent(pathSlugs: readonly string[] | undefined): ProjectPathAccent {
  const norm = normalizePathSlugs(pathSlugs);
  if (norm.length === 0) return { mode: "none" };
  if (norm.length === 1) return { mode: "single", layer: PATH_ACCENTS[norm[0]] };
  return { mode: "dual", a: PATH_ACCENTS[norm[0]], b: PATH_ACCENTS[norm[1]] };
}

/**
 * The inset ring for a project, as a complete box-shadow value.
 *
 * A project on two paths used to get a two-color wash and a single-color ring,
 * because the ring helper only ever returned the first path's ring. It now
 * returns both: the first path on the inner pixel, the second path one pixel
 * further out.
 */
export function getProjectAccentRingShadow(pathSlugs: readonly string[] | undefined): string | undefined {
  const accent = getProjectPathAccent(pathSlugs);
  if (accent.mode === "none") return undefined;
  if (accent.mode === "single") return `inset 0 0 0 1px ${accent.layer.ring}`;
  return `inset 0 0 0 1px ${accent.a.ring}, inset 0 0 0 2px ${accent.b.ring}`;
}

export function getProjectProgressGradient(pathSlugs: readonly string[] | undefined): {
  from: string;
  to: string;
} {
  const accent = getProjectPathAccent(pathSlugs);
  if (accent.mode === "none") {
    // A project on no pillar falls back to the app accent, deep end to light
    // end. The gold this used to end on sat at 30.6 degrees, inside the band
    // the pillars already occupy.
    return { from: "var(--foundry-accent)", to: "var(--foundry-accent-bright)" };
  }
  if (accent.mode === "single") {
    return { from: accent.layer.progressFrom, to: accent.layer.progressTo };
  }
  return {
    from: accent.a.progressFrom,
    to: accent.b.progressTo,
  };
}
