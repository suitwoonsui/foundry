import Link from "next/link";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { getOrderedPaths } from "@/lib/contribution-paths";
import { cardSurfaceShadow, getPathAccent, pathRingShadow } from "@/lib/design-tokens";
import type { ContributionPath } from "@/lib/types";

/**
 * The seven paths around you.
 *
 * This is the home page's identity object. It was the paths page once, and it
 * was a grid of seven cards with the Hearth stretched across the top of them.
 * Now it is the right half of the home hero: one reader in the middle, seven
 * ways to show up around them, and a line from the centre to each one in that
 * path's own colour.
 *
 * The hero's sentence is "Funding is one of seven ways to take part, equal to
 * the others", and this is that sentence in pictures. The figure says what the
 * product says, in one glance and without reading: no path sits above another,
 * and the person is at the centre of all seven. The detail is on the paths
 * page, where each path is listed with its ladder.
 *
 * Two things carry the reading. The hairline orbit says "one circle" rather
 * than "seven marks". The hub is a void disc with a rust rim, not a solid disc
 * in the accent, so the accent keeps meaning "action" everywhere else on the
 * site and the word You is the brightest thing in the figure instead.
 *
 * The positions are percentages of a square, so the whole figure scales with
 * the page and nothing is written twice. The medallion and the hub are fixed
 * sizes with one step down for narrow screens, sized for the hero's right
 * column: if the figure moves to a narrower slot, they come down a step.
 */

const ORBIT_RADIUS = 34;

type OrbitNode = {
  path: ContributionPath;
  x: number;
  y: number;
};

/** Seven points, evenly spaced, starting at the top and running clockwise. */
function orbit(paths: readonly ContributionPath[]): OrbitNode[] {
  const step = 360 / paths.length;
  return paths.map((path, index) => {
    const radians = ((-90 + step * index) * Math.PI) / 180;
    return {
      path,
      x: 50 + ORBIT_RADIUS * Math.cos(radians),
      y: 50 + ORBIT_RADIUS * Math.sin(radians),
    };
  });
}

export function PathsDiagram() {
  const nodes = orbit(getOrderedPaths());

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[24rem]"
      role="group"
      aria-label="The seven paths, arranged around you"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
        focusable="false"
      >
        {/*
          * The orbit. A hairline in the neutral line tier, so the seven points
          * read as one circle rather than as seven separate marks.
          */}
        <circle
          cx="50"
          cy="50"
          r={ORBIT_RADIUS}
          stroke="var(--color-line-strong)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {nodes.map(({ path, x, y }) => {
          const accent = getPathAccent(path.slug);
          return (
            <line
              key={path.slug}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke={accent ? accent.solid : "currentColor"}
              strokeWidth="1"
              strokeOpacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {/*
        * You, at the centre.
        *
        * The hub was a solid disc in the app accent, and it read as a button:
        * the loudest thing on the page, in the same colour as every call to
        * action. It is a void disc with a rust rim and a rust word now, which
        * says the same thing and leaves the accent for the actions.
        */}
      <div
        className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--foundry-accent)] bg-[var(--foundry-void)] sm:h-28 sm:w-28"
        style={{
          boxShadow:
            "0 0 0 1px color-mix(in srgb, var(--foundry-accent) 30%, transparent), 0 0 70px color-mix(in srgb, var(--foundry-accent) 26%, transparent)",
        }}
      >
        <span className="font-[family-name:var(--font-display)] text-2xl leading-none text-[var(--foundry-accent-bright)] sm:text-3xl">
          You
        </span>
      </div>

      {nodes.map(({ path, x, y }) => (
        <div
          key={path.slug}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <Link
            href={`/paths/${path.slug}`}
            className="group flex flex-col items-center gap-1.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
          >
            <span
              className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-line-default bg-surface-card transition-colors duration-200 group-hover:border-line-strong sm:h-14 sm:w-14"
              style={{ boxShadow: cardSurfaceShadow(pathRingShadow(path.slug)) }}
            >
              <PillarWash slug={path.slug} className="opacity-80" />
              <PillarGlyph slug={path.slug} size={22} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-xs text-ink-secondary transition-colors duration-200 group-hover:text-[var(--foundry-accent-bright)] sm:text-sm">
              {path.shortLabel}
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
