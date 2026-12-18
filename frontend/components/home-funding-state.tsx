import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { getProjectProgressGradient } from "@/lib/path-accents";
import {
  countProjectsFundingOpen,
  getProjectsByFundingMomentum,
  getTotalRaisedSui,
} from "@/lib/projects";

/**
 * The live funding state.
 *
 * This was the right half of the hero, a tall panel of numbers next to the
 * statement. It is a band on top of the projects now, which is where a summary
 * belongs: it says how much has been raised and which initiatives are moving,
 * and the grid underneath is what it is summarising.
 *
 * As a band it is about a fifth of the height it was, so the projects come up
 * under it instead of being pushed down by it.
 */
export function HomeFundingState() {
  const open = countProjectsFundingOpen();
  const total = getTotalRaisedSui();
  const moving = getProjectsByFundingMomentum().slice(0, 3);

  return (
    <CardFrame as="div" className="sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:items-center lg:gap-10">
        <div>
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
        </div>

        <ul className="grid gap-5 sm:grid-cols-3">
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
      </div>
    </CardFrame>
  );
}
