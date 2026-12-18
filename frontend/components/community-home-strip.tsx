import Link from "next/link";
import { CONTRIBUTION_PATHS } from "@/lib/contribution-paths";

export function CommunityHomeStrip() {
  const pathPreview = CONTRIBUTION_PATHS.slice(0, 3);

  return (
    <section className="border-t border-line-default bg-black/25" aria-labelledby="community-strip-heading">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 id="community-strip-heading" className="font-[family-name:var(--font-display)] text-xl text-ink-primary sm:text-2xl">
          Beyond funding: pillars, paths & titles
        </h2>
        <p className="mt-3 max-w-3xl text-ink-secondary">
          Projects are one lane. <strong className="font-medium text-ink-secondary">Seven Pillars of the Foundry</strong> frame how
          we talk about contribution and product use; <strong className="font-medium text-ink-secondary">paths</strong> are how you
          actually show up and progress.           <strong className="font-medium text-ink-secondary">My titles</strong> will list honorifics tied to your account;
          how each is earned is spelled out on the path it belongs to.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foundry-accent-bright)]">
              Contribution paths
            </h3>
            <ul className="mt-4 space-y-3">
              {pathPreview.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/paths/${p.slug}`}
                    className="flex min-h-[44px] flex-col justify-center rounded-xl border border-line-default bg-surface-card px-4 py-3 transition-colors hover:border-[var(--foundry-accent)]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-medium text-ink-primary">{p.name}</span>
                    <span className="text-sm text-ink-muted">{p.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/paths"
              className="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
            >
              All paths →
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foundry-accent-bright)]">
              My titles
            </h3>
            <p className="mt-4 rounded-xl border border-line-default bg-surface-card px-4 py-4 text-sm text-ink-secondary">
              Honorifics you&apos;ve been awarded will appear here once profiles or wallets connect. Until then, open any
              path to see its ranks and earned honorifics in full.
            </p>
            <Link
              href="/titles"
              className="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
            >
              Open My titles →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
