import Link from "next/link";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { getOrderedPaths } from "@/lib/contribution-paths";
import { cardSurfaceShadow, pathRingShadow } from "@/lib/design-tokens";

/**
 * The seven paths, listed.
 *
 * The paths page has been three shapes: a grid of cards with the Hearth
 * stretched across the top of it, a picture of seven medallions around a hub,
 * and a catalogue of seven full entries with their ladders and every level
 * spelled out. That last one was the most informative and by far the longest:
 * two thousand pixels for seven paths, and a page nobody scrolls to the end of.
 *
 * This is the catalogue with the space taken back out. One row per path, the
 * same fields for every one of them, so the seven can be read against each
 * other: the medallion, the name, what the path is, and the three levels you
 * climb. The prose of each level, and the sublevels under them, live on the
 * path's own page, which is where a reader goes to read them.
 *
 * The order is the documented one, clockwise from the top, which is the order
 * the wheel on the home page draws them in.
 */
export function PathCatalogue() {
  return (
    <ul
      className="mx-auto max-w-4xl divide-y divide-line-default"
      role="list"
      aria-label="The seven paths and their recognition levels"
    >
      {getOrderedPaths().map((path) => (
        <li key={path.slug} className="py-5 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <span
              className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line-default bg-surface-card"
              style={{ boxShadow: cardSurfaceShadow(pathRingShadow(path.slug)) }}
            >
              <PillarWash slug={path.slug} className="opacity-80" />
              <PillarGlyph slug={path.slug} size={22} className="h-5 w-5" />
            </span>

            <div className="min-w-0 flex-1">
              <h2 className="font-[family-name:var(--font-display)] text-lg text-ink-primary">
                {path.name}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{path.tagline}</p>
            </div>

            <ol className="flex flex-wrap items-center gap-2">
              {path.levels.map((level, i) => (
                <li
                  key={level.id}
                  className="flex items-center gap-1.5 rounded-full border border-line-default bg-surface-raised px-2.5 py-1 text-xs"
                >
                  <span className="tabular-nums text-ink-muted">{i + 1}</span>
                  <span className="text-ink-secondary">{level.name}</span>
                </li>
              ))}
            </ol>

            <Link
              href={`/paths/${path.slug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
            >
              View path →
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
