import { ProjectCardSkeleton } from "@/components/project-card-skeleton";
import { SiteShell } from "@/components/site-shell";
import { Skeleton } from "@/components/skeleton";
import { MEASURE_STANDARD } from "@/lib/design-tokens";

/**
 * The hub, waiting.
 *
 * The hub is the page a visitor is most likely to arrive on from a shared
 * link, so it gets a loading state that keeps its shape: the introduction,
 * then the grid of cards settling into place. The words are not invented,
 * only the blocks are held in place.
 */
export default function ProjectsLoading() {
  return (
    <SiteShell>
      <div className={`${MEASURE_STANDARD} py-10`} role="status" aria-busy="true">
        <span className="sr-only">Loading projects</span>

        <div className="max-w-2xl" aria-hidden>
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-4 h-8 w-3/4" />
          <Skeleton className="mt-5 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2" aria-hidden>
          {Array.from({ length: 6 }, (_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
