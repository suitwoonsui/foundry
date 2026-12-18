import Link from "next/link";
import { EcosystemMark } from "@/components/ecosystem-mark";
import { PRODUCT_FULL_NAME } from "@/lib/brand";
import { CONTRIBUTION_PATHS } from "@/lib/contribution-paths";
import { PROJECTS } from "@/lib/projects";

const FOOTER_LINK_CLASSES =
  "inline-flex min-h-[32px] items-center text-sm text-ink-secondary transition-colors hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

/**
 * The footer.
 *
 * Three columns, for paths, projects and the rest. It used to be one line of
 * text followed by a large gap, which read as an unfinished page bottom.
 */
export function SiteFooter() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <footer className="mt-20 border-t border-line-default bg-black/20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <EcosystemMark size={22} />
              <p className="font-[family-name:var(--font-display)] text-lg text-ink-primary">
                {PRODUCT_FULL_NAME}
              </p>
            </div>
            <p className="mt-3 text-sm text-ink-secondary">
              Transparent per-project wallets. Participation paths, not pay-to-rank.
            </p>
          </div>

          <nav aria-labelledby="footer-paths-heading">
            <p
              id="footer-paths-heading"
              className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted"
            >
              Paths
            </p>
            <ul className="mt-3 space-y-1">
              {CONTRIBUTION_PATHS.map((path) => (
                <li key={path.slug}>
                  <Link href={`/paths/${path.slug}`} className={FOOTER_LINK_CLASSES}>
                    {path.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-projects-heading">
            <p
              id="footer-projects-heading"
              className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted"
            >
              Projects
            </p>
            <ul className="mt-3 space-y-1">
              {featured.map((project) => (
                <li key={project.slug}>
                  <Link href={`/p/${project.slug}`} className={FOOTER_LINK_CLASSES}>
                    {project.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" className={FOOTER_LINK_CLASSES}>
                  Every project
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-about-heading">
            <p
              id="footer-about-heading"
              className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted"
            >
              About
            </p>
            <ul className="mt-3 space-y-1">
              <li>
                <Link href="/about" className={FOOTER_LINK_CLASSES}>
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/titles" className={FOOTER_LINK_CLASSES}>
                  My titles
                </Link>
              </li>
              <li>
                <Link href="/paths" className={FOOTER_LINK_CLASSES}>
                  Seven paths
                </Link>
              </li>
              <li>
                <Link href="/updates" className={FOOTER_LINK_CLASSES}>
                  Updates
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-line-default pt-6 text-xs text-ink-muted">
          One funding surface and one identity surface, built as the same place.
        </p>
      </div>
    </footer>
  );
}
