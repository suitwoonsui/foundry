import Link from "next/link";
import { HomeProjectCarousel } from "@/components/home-project-carousel";
import {
  countProjectsFundingOpen,
  getAllProjectsSortedByTrending,
  getProjectCount,
} from "@/lib/projects";

/**
 * Compact project strip for the home dashboard, below the pillars grid.
 */
export function HomeDashboardProjects() {
  const carouselProjects = getAllProjectsSortedByTrending();
  const total = getProjectCount();
  const open = countProjectsFundingOpen();

  if (carouselProjects.length === 0) return null;

  return (
    <section
      className="border-b border-line-default bg-gradient-to-b from-zinc-950/80 to-[var(--foundry-void)]"
      aria-labelledby="home-dashboard-projects-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="rounded-2xl border border-line-default bg-surface-card p-5 ring-1 ring-inset ring-line-subtle sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Dashboard</p>
              <h2
                id="home-dashboard-projects-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
              >
                Projects at a glance
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Highlights under the pillars, where paths meet the work that still needs fuel. Open any card for
                milestones, tiers, and (soon) live wallets.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-line-default bg-surface-raised px-4 py-2 text-sm font-medium text-ink-primary transition-colors hover:border-[var(--foundry-ember)]/40 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
            >
              Full project hub →
            </Link>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md sm:grid-cols-3">
            <div className="rounded-lg border border-line-subtle bg-black/20 px-4 py-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">Initiatives</dt>
              <dd className="mt-1 text-2xl tabular-nums text-ink-primary">{total}</dd>
            </div>
            <div className="rounded-lg border border-line-subtle bg-black/20 px-4 py-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">Funding open</dt>
              <dd className="mt-1 text-2xl tabular-nums text-[var(--foundry-ember-bright)]">
                {open}
              </dd>
            </div>
            <div className="col-span-2 rounded-lg border border-line-subtle bg-black/20 px-4 py-3 sm:col-span-1">
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">Showing</dt>
              <dd className="mt-1 text-sm text-ink-secondary">
                All {carouselProjects.length} projects <span className="text-ink-muted">·</span>{" "}
                <span className="text-ink-muted">momentum order · filter on the hub</span>
              </dd>
            </div>
          </dl>

          <HomeProjectCarousel projects={carouselProjects} />
        </div>
      </div>
    </section>
  );
}
