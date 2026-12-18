import Link from "next/link";
import { CtaCard } from "@/components/cta-card";
import { EcosystemMark } from "@/components/ecosystem-mark";
import { PillarsPathGrid } from "@/components/pillars-path-grid";
import { ProjectCard } from "@/components/project-card";
import { SiteShell } from "@/components/site-shell";
import { TitleCard } from "@/components/title-card";
import { ECOSYSTEM_NAME, PRODUCT_FULL_NAME, PRODUCT_TAGLINE } from "@/lib/brand";
import { COMMUNITY_TITLES } from "@/lib/community-titles";
import { MEASURE_STANDARD } from "@/lib/design-tokens";
import { getProjectBySlug } from "@/lib/projects";

export const metadata = {
  title: "How it works",
  description:
    "Projects hold the work, paths hold the recognition, and every reward names the app that owes it.",
};

const LINK_CLASSES =
  "inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]";

/**
 * How it works.
 *
 * The page used to be four bullet points, which described the product without
 * showing it. It is now three sections, and each one demonstrates its mechanism
 * with the surface a visitor will actually meet: a project card, the seven
 * pillars, and a title.
 */
export default function AboutPage() {
  const exampleProject = getProjectBySlug("weekly-spaces-boost");
  const exampleTitle = COMMUNITY_TITLES[0];

  return (
    <SiteShell>
      <div className={`${MEASURE_STANDARD} py-10`}>
        <section className="max-w-3xl" aria-labelledby="about-heading">
          <div className="flex items-center gap-2.5">
            <EcosystemMark size={20} />
            <p className="text-eyebrow font-semibold uppercase tracking-[0.2em] text-ink-muted">
              {ECOSYSTEM_NAME}
            </p>
          </div>
          <h1
            id="about-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight text-ink-primary sm:text-4xl"
          >
            How the Foundry works
          </h1>
          <p className="mt-4 text-lg text-ink-secondary">
            {PRODUCT_FULL_NAME} is where work gets funded and contribution gets recognized. A
            project holds the work, a path holds the recognition, and every reward names the app
            that owes it.
          </p>
          <p className="mt-3 text-sm text-ink-muted">{PRODUCT_TAGLINE}</p>
        </section>

        <section className="mt-16" aria-labelledby="about-projects-heading">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-12">
            <div className="max-w-xl">
              <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--foundry-accent-bright)]">
                One
              </p>
              <h2
                id="about-projects-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
              >
                A project holds the work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Every project gets its own lane: a mission, its milestones, and a dedicated Sui
                wallet once the platform is wired, so the funding is visible rather than promised.
                Its tiers list what you get, and every reward on a tier names the app that
                fulfils it.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Funding is one way to take part. It buys no extra say in what gets built, and a
                cancelled project refunds in full.
              </p>
              <Link href="/projects" className={LINK_CLASSES}>
                See what is funding right now
              </Link>
            </div>
            {exampleProject ? <ProjectCard project={exampleProject} /> : null}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="about-paths-heading">
          <div className="max-w-2xl">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--foundry-accent-bright)]">
              Two
            </p>
            <h2
              id="about-paths-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
            >
              A path holds the recognition
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              The seven pillars describe how you show up. Each one has its own ladder, and the
              ranks on it are earned rather than purchased. Funding is the Vault, one path of the
              seven, and it sits beside building, hosting and advocating rather than above them.
            </p>
          </div>
          <div className="mt-8">
            <PillarsPathGrid />
          </div>
          <Link href="/paths" className={`${LINK_CLASSES} mt-4`}>
            Read what each path asks of you
          </Link>
        </section>

        <section className="mt-16" aria-labelledby="about-titles-heading">
          <div className="max-w-2xl">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--foundry-accent-bright)]">
              Three
            </p>
            <h2
              id="about-titles-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
            >
              A title is what you are owed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Titles are the part of a path that gets written down. Each one says how it is
              earned and where it shows, so nobody has to guess what a name means or who
              decides.
            </p>
          </div>
          {exampleTitle ? (
            <div className="mt-8 max-w-2xl">
              <TitleCard title={exampleTitle} />
            </div>
          ) : null}
        </section>

        <div className="mt-16">
          <CtaCard
            eyebrow="Start here"
            title="Pick one thing to take part in"
            body="Fund a project, walk a path, or just watch what gets built. The Foundry is the contribution layer, and every lane is open to you."
            href="/projects"
            actionLabel="Browse every project"
          />
        </div>
      </div>
    </SiteShell>
  );
}
