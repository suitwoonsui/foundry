import { HearthBanner } from "@/components/hearth-banner";
import { PathCard } from "@/components/path-card";
import { CONTRIBUTION_PATHS } from "@/lib/contribution-paths";

const HEARTH_SLUG = "hearth";

const pathsWithoutHearth = CONTRIBUTION_PATHS.filter((p) => p.slug !== HEARTH_SLUG);
const hearthPath = CONTRIBUTION_PATHS.find((p) => p.slug === HEARTH_SLUG);

/**
 * The seven paths.
 *
 * The Hearth gets its own band above the grid, and the other six sit in a
 * grid of their own. The cards stretch to the height of their row, so the
 * action always lands on the same line.
 */
export function PathCardsGrid() {
  return (
    <div className="mt-12">
      {hearthPath != null ? <HearthBanner path={hearthPath} /> : null}

      <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pathsWithoutHearth.map((p) => (
          <li key={p.slug} className="flex h-full min-h-0">
            <PathCard path={p} className="h-full w-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}
