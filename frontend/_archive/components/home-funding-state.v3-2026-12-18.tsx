import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { ACTION_ACCENT_CLASSES } from "@/lib/design-tokens";
import {
  countProjectsFundingOpen,
  getProjectsByFundingMomentum,
  getTotalRaisedSui,
} from "@/lib/projects";
import { getProjectProgressGradient } from "@/lib/path-accents";

/**
 * The live funding state.
 *
 * The home page leads with funding, so the first thing a visitor sees is what
 * is funding, how much has been raised, and where to go next. This is the
 * right half of the hero.
 */
export function HomeFundingState() {
  const open = countProjectsFundingOpen();
  const total = getTotalRaisedSui();
  const moving = getProjectsByFundingMomentum().slice(0, 3);

  return (
    <CardFrame as="div" className="sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
          What is funding now
        </p>
        <span className="shrink-0 rounded-md border border-line-default bg-surface-raised px-2 py-0.5 text-eyebrow font-medium uppercase tracking-wide text-ink-secondary">
          Preview
        </span>
      </div>

      <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-3xl font-medium tabular-nums text-ink-primary">
        {total.toLocaleString()}
        <span className="text-lg font-normal text-ink-secondary">SUI raised</span>
      </p>
      <p className="mt-1 text-sm text-ink-secondary">
        across {open} {open === 1 ? "initiative" : "initiatives"} open for funding
      </p>

      <ul className="mt-5 space-y-3 border-t border-line-default pt-5">
        {moving.map((project) => {
          const pct = Math.min(
            100,
            Math.round((project.raisedSui / Math.max(1, project.targetSui)) * 100),
          );
          const progress = getProjectProgressGradient(project.pathSlugs);
          return (
            <li key={project.slug}>
              <Link
                href={`/p/${project.slug}`}
                className="group block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-sm text-ink-primary group-hover:text-[var(--foundry-accent-bright)]">
                    {project.name}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-ink-secondary">{pct}%</span>
                </span>
                <span className="mt-1.5 block h-1 w-full overflow-hidden rounded-full bg-white/10" aria-hidden>
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${progress.from}, ${progress.to})` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/projects"
        className={`${ACTION_ACCENT_CLASSES} mt-5`}
      >
        Browse every project →
      </Link>
    </CardFrame>
  );
}
