import Link from "next/link";
import { notFound } from "next/navigation";
import { CardFrame } from "@/components/card-frame";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProjectCard } from "@/components/project-card";
import { RewardIcons, RewardFamilyIcon } from "@/components/reward-icons";
import { ProjectPathAccentBg } from "@/components/project-path-accent-bg";
import { SiteShell } from "@/components/site-shell";
import { getProjectAccentRingShadow, getProjectProgressGradient } from "@/lib/path-accents";
import { getStatusChipClass, IMPACT_CHIP_CLASSES, MEASURE_STANDARD } from "@/lib/design-tokens";
import { getAllSlugs, getProjectBySlug, getProjectRewardSkus, PROJECTS } from "@/lib/projects";
import { getIssuerLabel, getLimitLabel, getRewardEntry, getRewardFamily } from "@/lib/reward-catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.name,
    description: project.shortGoal,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const pct = Math.min(100, Math.round((project.raisedSui / Math.max(1, project.targetSui)) * 100));
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const pathRingShadow = getProjectAccentRingShadow(project.pathSlugs);
  const progressGrad = getProjectProgressGradient(project.pathSlugs);

  return (
    <SiteShell>
      <article className={`${MEASURE_STANDARD} py-10`}>
        <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link
            href="/projects"
            className="hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
          >
            Projects
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-ink-secondary">{project.name}</span>
        </nav>

        <CardFrame
          as="header"
          flush
          className="mt-6"
          ring={pathRingShadow}
          wash={<ProjectPathAccentBg pathSlugs={project.pathSlugs} opacityClass="opacity-35" />}
        >
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-line-default bg-surface-raised px-3 py-1 text-xs text-ink-secondary">
                {project.category}
              </span>
              <span className={`rounded-full border px-3 py-1 text-xs ${getStatusChipClass(project.status)}`}>
                {project.status}
              </span>
              <span className={`rounded-full border px-3 py-1 text-xs ${IMPACT_CHIP_CLASSES}`}>
                {project.impact}
              </span>
            </div>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
              {project.name}
            </h1>
            <p className="mt-3 max-w-3xl text-lg text-ink-secondary">{project.shortGoal}</p>
            <p className="mt-4 text-sm text-ink-muted">Last updated {project.updatedAt}</p>
          </div>
        </CardFrame>

        <CardFrame as="section" className="mt-10 scroll-mt-24" labelledBy="funding-heading">
          <h2
            id="funding-heading"
            className="font-[family-name:var(--font-display)] text-xl text-ink-primary"
          >
            Funding
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Live wallet balance and explorer links arrive with platform integration. Until then the raised figure is
            illustrative.
          </p>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm text-ink-secondary">Progress</span>
            <span className="text-ink-primary tabular-nums">
              {project.raisedSui.toLocaleString()} / {project.targetSui.toLocaleString()} SUI ({pct}%)
            </span>
          </div>
          <div
            className="mt-2 h-4 w-full overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label={`Funding ${pct} percent`}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${progressGrad.from}, ${progressGrad.to})`,
              }}
            />
          </div>
          {project.walletLabel ? (
            <p className="mt-3 font-mono text-xs text-ink-muted">{project.walletLabel}</p>
          ) : null}
          <div className="mt-6 rounded-xl border border-dashed border-line-default bg-black/20 px-4 py-4">
            <p className="text-sm text-ink-secondary">
              Contributions open when this project&apos;s own wallet is wired to the platform. Until then the raised
              figure above is illustrative, and nothing is being taken from anyone.
            </p>
            <button
              type="button"
              disabled
              className="mt-4 inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-xl border border-line-default bg-surface-raised px-5 text-sm font-medium text-ink-muted"
              title="Contributions open when the project wallet is wired"
            >
              Contributions not open yet
            </button>
          </div>
        </CardFrame>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Rewards</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            What this project offers, and who fulfils it.
          </p>
          <div className="mt-3">
            <RewardIcons skus={getProjectRewardSkus(project)} />
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line-default">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-surface-raised text-xs uppercase tracking-wide text-ink-secondary">
                <tr>
                  <th className="px-4 py-3">From (SUI)</th>
                  <th className="px-4 py-3">Tier</th>
                  <th className="px-4 py-3">Perks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-default">
                {project.tiers.map((t) => (
                  <tr key={t.label} className="bg-surface-card">
                    <td className="px-4 py-3 text-ink-primary tabular-nums">≥ {t.minSui}</td>
                    <td className="px-4 py-3 text-ink-primary">{t.label}</td>
                    <td className="px-4 py-3">
                      <ul className="space-y-2">
                        {t.perks.map((sku) => {
                          const entry = getRewardEntry(sku);
                          if (!entry) return null;
                          const family = getRewardFamily(entry.family);
                          return (
                            <li key={sku} className="flex items-start gap-2">
                              <RewardFamilyIcon
                                family={entry.family}
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--foundry-accent)]"
                              />
                              <span className="min-w-0">
                                <span className="block text-ink-secondary">{entry.label}</span>
                                <span className="mt-0.5 block text-xs text-ink-muted">
                                  {family.label}
                                  <span aria-hidden> · </span>
                                  {getIssuerLabel(entry.issuer)}
                                  {entry.limit ? (
                                    <>
                                      <span aria-hidden> · </span>
                                      {getLimitLabel(entry.limit)}
                                    </>
                                  ) : entry.terms ? (
                                    <>
                                      <span aria-hidden> · </span>
                                      {entry.terms}
                                    </>
                                  ) : null}
                                </span>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Why this matters</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-secondary">
            {project.whyItMatters.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted">{project.description}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Milestones</h2>
          <ol className="mt-4 space-y-3">
            {project.milestones.map((m) => (
              <li
                key={m.id}
                className="flex gap-3 border-t border-line-default pt-3 text-sm text-ink-secondary"
              >
                <span className="mt-0.5 text-[var(--foundry-accent-bright)]" aria-hidden>
                  {m.done ? "✓" : "○"}
                </span>
                <div>
                  <p className="text-ink-primary">{m.title}</p>
                  {m.eta ? <p className="text-xs text-ink-muted">{m.eta}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {project.team.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Team & leads</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {project.team.map((m) => (
                <li key={m.name} className="border-t border-line-default pt-3">
                  <p className="font-medium text-ink-primary">{m.name}</p>
                  <p className="text-sm text-ink-secondary">{m.role}</p>
                  {m.handle ? <p className="mt-1 font-mono text-xs text-ink-muted">{m.handle}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Transparency</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Recent transactions and a Sui explorer deep link will appear here once the per-project wallet API is
            connected.
          </p>
          <div className="mt-4 rounded-xl border border-dashed border-line-default bg-black/20 px-4 py-8 text-center text-sm text-ink-muted">
            No on-chain activity to show yet (Phase 1).
          </div>
        </section>

        {project.faqs.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">FAQs</h2>
            <div className="mt-4">
              <FaqAccordion items={project.faqs} />
            </div>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-ink-primary">Related projects</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} query="" />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}
