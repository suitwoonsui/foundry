import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { ACTION_PRIMARY_CLASSES } from "@/lib/design-tokens";
import { getProjectsByFundingMomentum } from "@/lib/projects";

/**
 * The funding grid.
 *
 * The home page leads with funding, so this is the dominant content: every
 * project visible at once, in funding-momentum order, with no carousel to
 * scroll or arrows to hunt for.
 *
 * The cards here are the compact density of the project card, the same card
 * type the hub shows at full size.
 */
export function HomeFundingGrid() {
  const projects = getProjectsByFundingMomentum();

  return (
    <section aria-labelledby="home-funding-heading">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
            What is funding now
          </p>
          <h2
            id="home-funding-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
          >
            Every initiative, side by side
          </h2>
        </div>
        <Link
          href="/projects"
          className={`${ACTION_PRIMARY_CLASSES} shrink-0`}
        >
          Filter on the hub →
        </Link>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="h-full">
            <ProjectCard project={project} density="compact" />
          </li>
        ))}
      </ul>
    </section>
  );
}
