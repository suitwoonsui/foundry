import Link from "next/link";
import type { ReactNode } from "react";
import { CardFrame } from "@/components/card-frame";

export type StatCardProps = {
  /** The small uppercase label above the number. */
  label: string;
  /** The number, or whatever the number is made of. */
  value: ReactNode;
  /** The unit that follows the number, set at a smaller size. */
  unit?: string;
  /** One line of context under the number. */
  note?: string;
  /** Makes the whole card a link. */
  href?: string;
};

/**
 * The stat card.
 *
 * A stat is one number and what the number means. It is the tightest card in
 * the taxonomy: no prose block, no meter, no list, and no title competing with
 * the figure. It reads as a number first, which is exactly why it must not
 * share a silhouette with the project card or the path card.
 */
export function StatCard({ label, value, unit, note, href }: StatCardProps) {
  const body = (
    <>
      <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">{label}</p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-3xl font-medium tabular-nums text-ink-primary">
        {value}
        {unit ? <span className="text-base font-normal text-ink-secondary">{unit}</span> : null}
      </p>
      {note ? <p className="mt-2 text-sm text-ink-secondary">{note}</p> : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
      >
        <CardFrame
          as="div"
          className="transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
        >
          {body}
        </CardFrame>
      </Link>
    );
  }

  return <CardFrame as="div">{body}</CardFrame>;
}
