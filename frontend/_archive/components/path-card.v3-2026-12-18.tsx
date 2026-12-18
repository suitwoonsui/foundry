import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { ACTION_PRIMARY_CLASSES, pathRingShadow } from "@/lib/design-tokens";
import type { ContributionPath } from "@/lib/types";

/**
 * The path card.
 *
 * A path is a ladder, so the card is a ladder. The recognition levels run
 * down the left edge as steps, each one further in than the last, so the
 * shape of the card says what a path is before a word of it is read.
 *
 * This is the card that most needs to differ from the project card. A project
 * is a meter and a path is a ladder, and the two should never be mistaken for
 * one another with different words in them.
 */
export function PathCard({
  path,
  className = "",
}: {
  path: ContributionPath;
  className?: string;
}) {
  return (
    <CardFrame
      as="article"
      className={`transition-[border-color] duration-200 hover:border-line-strong ${className}`}
      ring={pathRingShadow(path.slug)}
      wash={<PillarWash slug={path.slug} />}
    >
      <div className="flex items-center gap-2.5">
        <PillarGlyph slug={path.slug} size={22} />
        <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-secondary">
          {path.shortLabel}
        </span>
      </div>

      <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-xl text-ink-primary">
        {path.name}
      </h2>
      <p className="mt-2 text-sm text-ink-secondary">{path.tagline}</p>

      <ol className="mt-5 space-y-2.5 border-t border-line-default pt-4">
        {path.levels.map((level, i) => (
          <li
            key={level.id}
            className="flex items-center gap-3"
            style={{ paddingLeft: `${i * 14}px` }}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-default bg-surface-raised text-xs tabular-nums text-ink-secondary">
              {i + 1}
            </span>
            <span className="text-sm text-ink-primary">{level.name}</span>
          </li>
        ))}
      </ol>

      <div className="mt-auto pt-5">
        <Link href={`/paths/${path.slug}`} className={`${ACTION_PRIMARY_CLASSES} w-full`}>
          View path
        </Link>
      </div>
    </CardFrame>
  );
}
