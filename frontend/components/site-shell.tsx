import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/**
 * The shell.
 *
 * The shell owns the page landmarks: a header, the main content, and a footer.
 * The skip link is the first thing in the tab order, so a keyboard user can
 * step past the navigation and land straight on the content.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="foundry-shell flex min-h-screen flex-col text-ink-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-[var(--foundry-accent)] focus:px-4 focus:text-sm focus:font-semibold focus:text-ink-primary"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
