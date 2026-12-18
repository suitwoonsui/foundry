import Link from "next/link";
import { CardFrame } from "@/components/card-frame";

export type CtaCardProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  href: string;
  actionLabel: string;
};

/**
 * The call to action variant.
 *
 * A CTA is the one card in the taxonomy that is a variant rather than a kind.
 * It carries no data of its own: one sentence and one action. It is also the
 * only card allowed to be the loudest thing in a row, so it reads as a band
 * with an accent edge rather than as another panel in a grid.
 */
export function CtaCard({ eyebrow, title, body, href, actionLabel }: CtaCardProps) {
  return (
    <CardFrame
      as="div"
      flush
      className="border-[var(--foundry-accent)]/40 bg-[var(--foundry-accent)]/10"
    >
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        {eyebrow ? (
          <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--foundry-accent-bright)]">
            {eyebrow}
          </p>
        ) : null}
        <p className="mt-2 font-[family-name:var(--font-display)] text-xl leading-snug text-ink-primary sm:text-2xl">
          {title}
        </p>
        {body ? <p className="mt-2 max-w-xl text-sm text-ink-secondary">{body}</p> : null}
        <Link
          href={href}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--foundry-accent)] px-4 py-2 text-sm font-semibold text-ink-primary transition-colors hover:bg-[var(--foundry-accent-bright)] hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
        >
          {actionLabel}
        </Link>
      </div>
    </CardFrame>
  );
}
