import Link from "next/link";
import { PathsDiagram } from "@/components/paths-diagram";
import { PRODUCT_FULL_NAME } from "@/lib/brand";
import { ACTION_ACCENT_CLASSES, ACTION_PRIMARY_CLASSES, MEASURE_STANDARD } from "@/lib/design-tokens";

/**
 * Home hero.
 *
 * The left half says what this place is and what it takes to take part. The
 * right half is the picture of that sentence: you at the centre, the seven
 * paths around you, a spoke to each one.
 *
 * The funding state used to be here, as a panel of numbers on the right. It
 * sits on top of the projects now, where it summarises the thing it is about,
 * and the hero keeps the one picture that says what the place is. Two funding
 * statements in the first screen was one too many: the paragraph on the left
 * already says that funding is one of seven ways to take part, and the wheel
 * next to it shows the same seven.
 */
export function FoundryHomeHero() {
  return (
    <div className="border-b border-line-default bg-gradient-to-b from-[var(--foundry-accent)]/10 via-black/40 to-transparent">
      <div className={`${MEASURE_STANDARD} grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16`}>
        <div className="lg:col-span-7">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--foundry-accent-bright)]">
            {PRODUCT_FULL_NAME}
          </p>
          <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
            Back the work you want to see built
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-secondary">
            Every project here has its own wallet, its own milestones and its own path. Funding is one of seven
            ways to take part, equal to the others, and every contribution is verifiable on chain.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className={`${ACTION_ACCENT_CLASSES} px-5`}
            >
              Browse what is funding
            </Link>
            <Link
              href="/paths"
              className={`${ACTION_PRIMARY_CLASSES} border border-line-default px-5`}
            >
              How the seven paths work
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Seven ways to show up
          </p>
          <PathsDiagram />
        </div>
      </div>
    </div>
  );
}
