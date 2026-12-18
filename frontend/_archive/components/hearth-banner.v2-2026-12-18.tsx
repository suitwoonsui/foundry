import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { ACTION_PRIMARY_CLASSES, pathRingShadow } from "@/lib/design-tokens";
import type { ContributionPath } from "@/lib/types";

/**
 * The Hearth banner.
 *
 * The Hearth is the warm path and the grid of seven is cold, so it gets a
 * full-width band above the grid rather than the center cell of it. Folding
 * it into the grid made the middle of the layout look like a mistake.
 */
export function HearthBanner({ path }: { path: ContributionPath }) {
  return (
    <CardFrame
      as="section"
      flush
      className="border-[var(--foundry-accent)]/25"
      ring={pathRingShadow(path.slug)}
      wash={<PillarWash slug={path.slug} className="opacity-70" />}
    >
      <div className="grid gap-8 px-5 py-6 sm:px-7 sm:py-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5">
            <PillarGlyph slug={path.slug} size={26} />
            <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-secondary">
              {path.shortLabel}
            </span>
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
            {path.tagline}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-secondary">{path.whatYouDo}</p>
        </div>

        <div className="lg:w-full">
          <ol className="space-y-2.5">
            {path.levels.map((level, i) => (
              <li
                key={level.id}
                className="flex items-center gap-3"
                style={{ paddingLeft: `${i * 14}px` }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-default bg-black/30 text-xs tabular-nums text-ink-secondary">
                  {i + 1}
                </span>
                <span className="text-sm text-ink-primary">{level.name}</span>
              </li>
            ))}
          </ol>
          <Link href={`/paths/${path.slug}`} className={`${ACTION_PRIMARY_CLASSES} mt-5 w-full`}>
            View the Hearth
          </Link>
        </div>
      </div>
    </CardFrame>
  );
}
