import Link from "next/link";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { getOrderedPaths } from "@/lib/contribution-paths";

/**
 * Single row of seven pillars: the glyph, the compact title (`shortLabel`) and
 * a very short `homeCue`. The glyph is the recognition channel that does not
 * depend on reading the label.
 *
 * Horizontal scroll on small viewports; seven equal columns from `lg` up.
 */
export function PillarsPathGrid() {
  const paths = getOrderedPaths();

  return (
    <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
      <ul
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 pt-1 sm:gap-3 lg:grid lg:snap-none lg:grid-cols-7 lg:gap-3 lg:overflow-visible lg:pb-0"
        role="list"
        aria-label="Seven paths"
      >
        {paths.map((p) => (
          <li
            key={p.slug}
            className="relative z-0 w-[min(100%,11rem)] shrink-0 snap-start hover:z-20 sm:w-40 lg:w-auto lg:min-w-0"
          >
            <Link
              href={`/paths/${p.slug}`}
              className={`group flex min-h-[5.5rem] flex-col justify-between rounded-xl border border-line-default bg-gradient-to-br px-3 py-2.5 text-left ring-1 ring-inset transition-[transform,box-shadow,border-color,ring-color] duration-300 ease-out will-change-transform motion-reduce:transition-colors motion-reduce:duration-200 hover:-translate-y-1 hover:border-[var(--foundry-accent-bright)]/45 hover:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.65),0_0_36px_-8px_rgba(232,128,115,0.18)] hover:ring-[var(--foundry-accent)]/35 motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)] active:translate-y-0 active:shadow-md active:duration-150 motion-reduce:active:shadow-none ${p.accentClass}`}
            >
              <PillarGlyph slug={p.slug} size={22} />
              <span className="mt-2 font-[family-name:var(--font-display)] text-sm font-medium leading-tight text-ink-primary transition-colors duration-300 group-hover:text-[var(--foundry-accent-bright)] motion-reduce:group-hover:text-ink-primary">
                {p.shortLabel}
              </span>
              <span className="mt-1 text-xs leading-tight text-ink-muted transition-colors duration-300 group-hover:text-ink-secondary">
                {p.homeCue}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-ink-muted lg:hidden" aria-hidden="true">
        Scroll sideways for all seven →
      </p>
    </div>
  );
}
