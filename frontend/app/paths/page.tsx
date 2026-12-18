import Link from "next/link";
import { CtaCard } from "@/components/cta-card";
import { HonorificSection } from "@/components/honorific-section";
import { PathCatalogue } from "@/components/path-catalogue";
import { SiteShell } from "@/components/site-shell";
import { getCrossPathTitles } from "@/lib/community-titles";
import { getPathBySlug } from "@/lib/contribution-paths";
import { MEASURE_STANDARD } from "@/lib/design-tokens";

export const metadata = {
  title: "Contribution paths",
  description:
    "Seven Pillars of the Foundry: paths for contribution and for living in our apps. The Hearth, Vault, Forge, and more: ranks earned, not bought.",
};

export default function PathsPage() {
  const crossPathHonorifics = getCrossPathTitles();
  const hearth = getPathBySlug("hearth");

  return (
    <SiteShell>
      <div className={`${MEASURE_STANDARD} py-10`}>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--foundry-accent-bright)]">Paths</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
          Seven Pillars of the Foundry
        </h1>
        <div className="max-w-3xl">
          <p className="mt-4 text-lg text-ink-secondary">
            Seven <strong className="font-medium text-ink-secondary">paths</strong>: how you contribute, fund, or{" "}
            <strong className="font-medium text-ink-secondary">use what we ship</strong>. Each path is a <em>style</em> of showing
            up, not a rank above another. You can walk more than one. Recognition on a path is{" "}
            <strong className="font-medium text-ink-secondary">earned</strong>, not purchased.
          </p>
          <p className="mt-3 text-sm text-ink-muted">
            Each path below is a ladder of three levels, earned in order. Open a path to see what each level
            asks of you. Titles you personally hold live on{" "}
            <Link
              href="/titles"
              className="text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
            >
              My titles
            </Link>{" "}
            (when accounts are wired).
          </p>
        </div>

        <div className="mt-12">
          <PathCatalogue />

          {hearth ? (
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink-secondary">
              <strong className="font-medium text-ink-primary">The Hearth</strong> is the path for living in
              what we ship.{" "}
              <Link
                href={`/paths/${hearth.slug}`}
                className="text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
              >
                Open the Hearth
              </Link>
            </p>
          ) : null}
        </div>

        {crossPathHonorifics.length > 0 ? (
          <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="cross-path-honorifics-heading">
            <h2
              id="cross-path-honorifics-heading"
              className="font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
            >
              Cross-path honorifics
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              These recognitions are not tied to a single pillar; they show up here so nothing hides in a separate catalog.
            </p>
            <div className="mt-6 space-y-6">
              {crossPathHonorifics.map((t) => (
                <HonorificSection key={t.slug} title={t} />
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-16">
          <CtaCard
            eyebrow="Next"
            title="See what is funding right now"
            body="Funding is one of the seven ways to take part. Every project has its own wallet and its own milestones."
            href="/projects"
            actionLabel="Browse every project"
          />
        </div>
      </div>
    </SiteShell>
  );
}
