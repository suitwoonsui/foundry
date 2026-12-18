import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { PathsDiagram } from "@/components/paths-diagram";

/**
 * The paths, beside the funding rather than under it.
 *
 * Funding leads the home page, but the paths are the other half of what this
 * place is, so they stay in the first screen instead of scrolling away below
 * the projects. They sit in a narrow column, which keeps them present and
 * subordinate at the same time.
 *
 * The column used to be a list of seven rows: a glyph, a name and a four-word
 * cue for each path. The wheel says the same thing in one glance, and it takes
 * less room than the list did, so the funding grid beside it gets the space.
 */
export function HomePathsColumn() {
  return (
    <CardFrame as="aside" className="h-fit">
      <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
        Seven ways to show up
      </p>
      <p className="mt-2 text-sm text-ink-secondary">Funding is one of them, equal to the others.</p>

      <div className="mt-6">
        <PathsDiagram />
      </div>

      <Link
        href="/paths"
        className="mt-6 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
      >
        How paths and ranks work →
      </Link>
    </CardFrame>
  );
}
