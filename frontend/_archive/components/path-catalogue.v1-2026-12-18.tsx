import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { getOrderedPaths } from "@/lib/contribution-paths";
import { cardSurfaceShadow, pathRingShadow } from "@/lib/design-tokens";

/**
 * The seven paths, unrolled.
 *
 * The paths page has been three shapes. It was a grid of seven cards with the
 * Hearth stretched across the top of it, then a picture of seven medallions
 * around a hub, and now it is this: the catalogue.
 *
 * A path is a ladder, so a catalogue that hides the ladder is a catalogue of
 * names. Every entry carries the same fields in the same order, so the seven
 * can be read against each other: what the path is, what it asks of you, and
 * the levels you climb.
 *
 * The order is the documented one, clockwise from the top, which is the order
 * the wheel on the home page draws them in.
 */
export function PathCatalogue() {
  return (
    <ul
      className="mx-auto max-w-4xl space-y-6"
      role="list"
      aria-label="The seven paths and their recognition levels"
    >
      {getOrderedPaths().map((path) => (
        <li key={path.slug}>
          <CardFrame
            as="article"
            flush
            ring={pathRingShadow(path.slug)}
            wash={<PillarWash slug={path.slug} className="opacity-60" />}
          >
            <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-10">
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-3">
                  <span
                    className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-line-default bg-surface-card"
                    style={{ boxShadow: cardSurfaceShadow(pathRingShadow(path.slug)) }}
                  >
                    <PillarWash slug={path.slug} className="opacity-80" />
                    <PillarGlyph slug={path.slug} size={22} className="h-5 w-5" />
                  </span>
                  <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-secondary">
                    {path.shortLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl text-ink-primary">
                  {path.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{path.tagline}</p>

                <Link
                  href={`/paths/${path.slug}`}
                  className="mt-5 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
                >
                  View the {path.shortLabel} path →
                </Link>
              </div>

              <div>
                <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Recognition levels
                </p>
                <ol className="mt-4 space-y-3">
                  {path.levels.map((level, i) => (
                    <li
                      key={level.id}
                      className="flex gap-3"
                      style={{ paddingLeft: `${i * 14}px` }}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-default bg-surface-raised text-xs tabular-nums text-ink-secondary">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-primary">{level.name}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{level.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </CardFrame>
        </li>
      ))}
    </ul>
  );
}
