import { REWARD_FAMILIES, type RewardFamily } from "@/lib/reward-catalog";
import { RewardFamilyIcon } from "./reward-icons";

/**
 * The reward legend.
 *
 * The vocabulary is defined once, here, and taught once. Every card, icon and
 * tier table on the site points at a family, so the legend explains the whole
 * set in one place rather than repeating it on every surface.
 */
export function RewardLegend({
  families = REWARD_FAMILIES,
}: {
  families?: readonly RewardFamily[];
}) {
  return (
    <section aria-labelledby="reward-legend-heading">
      <h2 id="reward-legend-heading" className="text-sm font-medium text-ink-primary">
        What a reward can be
      </h2>
      <p className="mt-1 text-xs text-ink-muted">
        Every reward a project offers is one of these. Each one names who fulfils it.
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {families.map((family) => (
          <li
            key={family.slug}
            className="flex gap-3 rounded-xl border border-line-default bg-surface-card px-3 py-3"
          >
            <span className="mt-0.5 shrink-0">
              <RewardFamilyIcon family={family.slug} className="h-5 w-5 text-[var(--foundry-accent)]" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink-primary">{family.label}</span>
              <span className="mt-0.5 block text-xs text-ink-secondary">{family.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
