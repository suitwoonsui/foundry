import type { ReactNode } from "react";
import { getPathAccent, type PathSlug } from "@/lib/design-tokens";

/**
 * The seven pillar glyphs.
 *
 * One hand-drawn symbol per pillar, on a 24px grid with a 1.5px stroke, so a
 * pillar is recognizable without reading its label. The colour is the second
 * recognition channel and never the only one.
 *
 * The grid is fixed at 24 and the stroke at 1.5, and every glyph here was
 * drawn to those rules, so the set reads as one hand.
 */
const GLYPHS: Record<PathSlug, ReactNode> = {
  // Heralds: a horn, for the ones who carry the message.
  heralds: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h3l7 4V5L8 9H5a1 1 0 0 0-1 1Z" />
      <path d="M18 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M20.5 7a7 7 0 0 1 0 10" />
    </>
  ),
  // Council: a rook, for the ones who hold the strategy.
  council: (
    <>
      <path d="M5 19h14" />
      <path d="M7 19v-4h10v4" />
      <path d="M8 15V8h8v7" />
      <path d="M8 8V5h2.5v1.5h3V5H16v3" />
    </>
  ),
  // Orators: a microphone, for the ones who hold the room.
  orators: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 18v3" />
      <path d="M8.5 21h7" />
    </>
  ),
  // Diplomats: two joined rings, for the ones who open doors.
  diplomats: (
    <>
      <circle cx="9.2" cy="12" r="5.4" />
      <circle cx="14.8" cy="12" r="5.4" />
    </>
  ),
  // Forge: a hammer, for the ones who shape the artifact.
  forge: (
    <>
      <rect x="9" y="3" width="11" height="6" rx="1" />
      <path d="M14.5 9L6 18" />
    </>
  ),
  // Vault: a combination dial, for the ones who fund the runway.
  vault: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 12l3.5-3.5" />
    </>
  ),
  // Hearth: a flame, for the ones who come back.
  hearth: (
    <path d="M12 21c3.3 0 6-2.6 6-5.8 0-4.3-4.3-5.9-4.3-9.8 0 0-2.6 1.2-2.6 4.2 0 1.9-1.2 2.6-1.2 2.6S8.2 10.7 8.2 8.4C7 9.9 6 12.1 6 15.2 6 18.4 8.7 21 12 21Z" />
  ),
};

/**
 * One pillar glyph.
 *
 * The colour comes from the token module at run time, so no hue is written
 * into this file and the check script stays honest about where a pillar
 * colour is allowed to live.
 */
export function PillarGlyph({
  slug,
  size = 20,
  className = "",
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const accent = getPathAccent(slug);
  const glyph = GLYPHS[slug as PathSlug];
  if (!glyph) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={className}
      style={accent ? { color: accent.solid } : undefined}
    >
      {glyph}
    </svg>
  );
}
