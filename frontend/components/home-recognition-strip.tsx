import Link from "next/link";

/** Wire from profile / wallet when available. */
export type HomeRecognitionItem = {
  readonly id: string;
  readonly label: string;
  readonly href?: string;
  readonly kind?: "title" | "badge";
};

type Props = {
  /** When empty, shows placeholder copy. */
  readonly items?: readonly HomeRecognitionItem[];
};

/**
 * Thin bar directly under the site header on the home page: earned titles and (later) badges.
 */
export function HomeRecognitionStrip({ items = [] }: Props) {
  return (
    <div className="border-b border-line-default bg-black/35 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:px-6">
        <div className="flex min-w-0 flex-col gap-2 sm:flex-1 sm:flex-row sm:items-center sm:gap-4">
          <p className="shrink-0 text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Your recognition
          </p>
          <div className="flex min-h-8 min-w-0 flex-wrap items-center gap-2 overflow-hidden sm:min-w-0 sm:flex-1">
            {items.length > 0 ? (
              items.map((item) => {
                const chip = (
                  <span
                    className={`inline-flex max-w-[min(200px,100%)] truncate rounded-full border px-2.5 py-1 text-xs ${
                      item.kind === "badge"
                        ? "border-[var(--foundry-accent)]/35 bg-[var(--foundry-accent)]/10 text-[var(--foundry-accent-bright)]"
                        : "border-line-default bg-surface-raised text-ink-primary"
                    }`}
                    title={item.label}
                  >
                    {item.label}
                  </span>
                );
                return item.href ? (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="min-w-0 max-w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
                  >
                    {chip}
                  </Link>
                ) : (
                  <span key={item.id}>{chip}</span>
                );
              })
            ) : (
              <p className="text-sm text-ink-muted">
                Earned <span className="text-ink-secondary">titles</span> and{" "}
                <span className="text-ink-secondary">badges</span> will show here once your account or wallet is linked.
              </p>
            )}
          </div>
        </div>
        <nav
          className="flex shrink-0 items-center gap-3 border-t border-line-default pt-2 text-xs sm:border-t-0 sm:pt-0"
          aria-label="Recognition shortcuts"
        >
          <Link
            href="/titles"
            className="inline-flex min-h-[44px] min-w-[44px] items-center font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] sm:min-h-0 sm:min-w-0"
          >
            My titles
          </Link>
          <span className="text-ink-muted" aria-hidden>
            ·
          </span>
          <Link
            href="/paths"
            className="inline-flex min-h-[44px] min-w-[44px] items-center text-ink-secondary hover:text-ink-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] sm:min-h-0 sm:min-w-0"
          >
            How to earn
          </Link>
        </nav>
      </div>
    </div>
  );
}
