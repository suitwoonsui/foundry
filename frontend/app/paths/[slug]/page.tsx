import Link from "next/link";
import { notFound } from "next/navigation";
import { CardFrame } from "@/components/card-frame";
import { HonorificSection } from "@/components/honorific-section";
import { PillarGlyph } from "@/components/pillar-glyphs";
import { PillarWash } from "@/components/pillar-wash";
import { SiteShell } from "@/components/site-shell";
import { getTitlesForPath } from "@/lib/community-titles";
import { getAllPathSlugs, getPathBySlug } from "@/lib/contribution-paths";
import { MEASURE_STANDARD, pathRingShadow } from "@/lib/design-tokens";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPathSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const path = getPathBySlug(slug);
  if (!path) return { title: "Path" };
  return {
    title: `${path.name} · Paths`,
    description: path.tagline,
  };
}

export default async function PathDetailPage({ params }: Props) {
  const { slug } = await params;
  const path = getPathBySlug(slug);
  if (!path) notFound();

  const pathHonorifics = getTitlesForPath(path.slug);

  return (
    <SiteShell>
      <article className={`${MEASURE_STANDARD} py-10`}>
        <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link
            href="/paths"
            className="hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
          >
            Paths
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-ink-primary">{path.shortLabel}</span>
        </nav>

        <CardFrame
          as="header"
          flush
          className="mt-6"
          ring={pathRingShadow(path.slug)}
          wash={<PillarWash slug={path.slug} className="opacity-60" />}
        >
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <p className="flex items-center gap-2.5">
              <PillarGlyph slug={path.slug} size={24} />
              <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-secondary">
                {path.shortLabel}
              </span>
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
              {path.name}
            </h1>
            <p className="mt-2 max-w-3xl text-lg text-ink-secondary">{path.tagline}</p>
            <p className="mt-4 max-w-3xl text-ink-secondary">{path.whatYouDo}</p>
          </div>
        </CardFrame>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-12">
          <div className="min-w-0">
            <section aria-labelledby="levels-heading">
              <h2
                id="levels-heading"
                className="font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
              >
                Recognition levels
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                Labels for depth on <em>this</em> path only. They are not a global leaderboard, and none of them can
                be bought.
              </p>

              <ol className="mt-6 space-y-4">
                {path.levels.map((level, i) => (
                  <li
                    key={level.id}
                    className="rounded-xl border border-line-default bg-surface-card px-4 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-default bg-surface-raised text-sm tabular-nums text-ink-secondary">
                        {i + 1}
                      </span>
                      <h3 className="font-medium text-ink-primary">{level.name}</h3>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">{level.summary}</p>
                    {level.sublevels?.length ? (
                      <ol className="mt-3 space-y-2">
                        {level.sublevels.map((s) => (
                          <li
                            key={s.id}
                            className="rounded-lg border border-line-default bg-black/20 px-3 py-2"
                          >
                            <p className="text-sm font-medium text-ink-primary">{s.name}</p>
                            <p className="mt-0.5 text-xs text-ink-muted">{s.summary}</p>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>

            {pathHonorifics.length > 0 ? (
              <section className="mt-10" aria-labelledby="honorifics-heading">
                <h2
                  id="honorifics-heading"
                  className="font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl"
                >
                  Earned honorifics
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                  Named recognition for depth on this path, not ranks you buy. Your own awards show on{" "}
                  <Link href="/titles" className="text-[var(--foundry-accent-bright)] hover:underline">
                    My titles
                  </Link>{" "}
                  when accounts are wired.
                </p>
                <div className="mt-6 space-y-6">
                  {pathHonorifics.map((t) => (
                    <HonorificSection key={t.slug} title={t} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-28">
            <CardFrame as="div">
              <p className="flex items-center gap-2.5">
                <PillarGlyph slug={path.slug} size={22} />
                <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  The ladder
                </span>
              </p>

              <ol className="mt-4 space-y-3">
                {path.levels.map((level, i) => (
                  <li
                    key={level.id}
                    className="flex items-center gap-3"
                    style={{ paddingLeft: `${i * 12}px` }}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-default bg-surface-raised text-xs tabular-nums text-ink-secondary">
                      {i + 1}
                    </span>
                    <span className="text-sm text-ink-primary">{level.name}</span>
                  </li>
                ))}
              </ol>

              {pathHonorifics.length > 0 ? (
                <p className="mt-5 border-t border-line-default pt-4 text-sm text-ink-secondary">
                  {pathHonorifics.length} earned honorific
                  {pathHonorifics.length === 1 ? "" : "s"} on this path.
                </p>
              ) : null}

              <Link
                href="/paths"
                className="mt-5 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
              >
                ← All paths
              </Link>
            </CardFrame>
          </aside>
        </div>
      </article>
    </SiteShell>
  );
}
