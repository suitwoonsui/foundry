import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import type { FoundryTitle } from "@/lib/types";

export type TitleCardProps = {
  title: FoundryTitle;
  /** The anchor id, so a deep link lands on this card. */
  id?: string;
  /** Where this card sits in the page heading outline. */
  headingLevel?: 2 | 3 | 4;
};

/**
 * The title card.
 *
 * A title is an honour, so the card reads like a plaque rather than a panel.
 * The epithet is the hero, set in the display serif; the name is the small
 * uppercase label above it; how it is earned and where it shows sit under a
 * rule in a quieter register.
 *
 * It is the only card in the taxonomy whose leading element is a sentence
 * rather than a number or a meter, and that is what keeps it from reading as
 * another project card with different words in it.
 */
export function TitleCard({ title, id, headingLevel = 3 }: TitleCardProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <CardFrame
      as="section"
      id={id}
      flush
      className="scroll-mt-28"
      aria-labelledby={headingId}
    >
      <div className="border-l-2 border-[var(--foundry-accent)] px-5 py-5 sm:px-6 sm:py-6">
        <Heading
          id={headingId}
          className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted"
        >
          {title.name}
        </Heading>
        <p className="mt-2 font-[family-name:var(--font-display)] text-xl leading-snug text-ink-primary sm:text-2xl">
          &ldquo;{title.epithet}&rdquo;
        </p>
        <p className="mt-3 text-sm text-ink-secondary">{title.description}</p>

        <dl className="mt-5 grid gap-4 border-t border-line-default pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              How it&apos;s earned
            </dt>
            <dd className="mt-1.5 text-sm text-ink-secondary">{title.howEarned}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Where it shows
            </dt>
            <dd className="mt-1.5 text-sm text-ink-secondary">{title.shownOn.join(", ")}</dd>
          </div>
        </dl>
      </div>
    </CardFrame>
  );
}

/**
 * A title the viewer already holds.
 *
 * The same card type as the catalogue card, without the parts a visitor does
 * not have yet: there is no epithet to read and nothing to earn, only the name
 * of the recognition and where its meaning is written down.
 */
export function OwnedTitleCard({
  label,
  kind,
  href,
}: {
  label: string;
  kind: "badge" | "title";
  href?: string;
}) {
  return (
    <CardFrame as="div" flush>
      <div className="border-l-2 border-[var(--foundry-accent)] px-5 py-5 sm:px-6">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
          {kind === "badge" ? "Badge" : "Title"}
        </p>
        <p className="mt-2 font-[family-name:var(--font-display)] text-xl text-ink-primary">{label}</p>
        <p className="mt-2 text-sm text-ink-secondary">
          Earned, not purchased. What this recognition means is written on the path it comes from.
        </p>
        {href ? (
          <Link
            href={href}
            className="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--foundry-accent-bright)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)]"
          >
            Read what it means →
          </Link>
        ) : null}
      </div>
    </CardFrame>
  );
}
