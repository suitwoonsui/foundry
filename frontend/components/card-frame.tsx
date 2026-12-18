import type { ReactNode } from "react";
import { cardSurfaceShadow } from "@/lib/design-tokens";

export type CardFrameProps = {
  children: ReactNode;
  as?: "article" | "div" | "li" | "section" | "header" | "aside";
  /** The accent wash painted behind the content, clipped to the rounded edge. */
  wash?: ReactNode;
  /** The accent ring, as a box-shadow fragment, for a card that sits on a pillar. */
  ring?: string;
  /** Extra classes for the surface itself. */
  className?: string;
  /** Drops the default content inset, for a card type that controls its own padding. */
  flush?: boolean;
  /** The id of the element that labels this card. */
  labelledBy?: string;
  /** The anchor id of the card itself. */
  id?: string;
};

/**
 * The one card surface.
 *
 * The taxonomy has four card types and one call to action variant, and all of
 * them are this frame with different content inside it. What every card needs
 * and no card type should differ on is the rounded edge, the border and the
 * depth. What makes a card read as a project or a path or a title is the
 * content, never the shell.
 *
 * Depth is two cues. The drop shadow lifts the card off the page, and the
 * inner top highlight makes a dark surface read as a physical panel rather
 * than a flat rectangle. The accent ring, on a card that sits on a pillar, is
 * folded into the same shadow value so a card never carries two shadows.
 */
export function CardFrame({
  children,
  as = "article",
  wash,
  ring,
  className = "",
  flush = false,
  labelledBy,
  id,
}: CardFrameProps) {
  const Tag = as;

  return (
    <Tag
      id={id}
      style={{ boxShadow: cardSurfaceShadow(ring) }}
      aria-labelledby={labelledBy}
      className={[
        "card-surface relative flex flex-col overflow-hidden rounded-2xl border border-line-default bg-surface-card",
        flush ? "" : "p-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {wash}
      <span
        aria-hidden
        className="card-highlight pointer-events-none absolute inset-x-0 top-0 z-[1] h-px"
      />
      <div className="relative z-[2] flex flex-1 flex-col">{children}</div>
    </Tag>
  );
}
