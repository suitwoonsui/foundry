import { getPathAccent } from "@/lib/design-tokens";

/**
 * The pillar wash.
 *
 * A project or a path sits on a pillar, and the wash is that pillar's colour
 * bleeding into the card from the top left. The stops come from the token
 * module, so a hue is written once and every surface that uses it matches.
 */
export function PillarWash({ slug, className = "" }: { slug: string; className?: string }) {
  const accent = getPathAccent(slug);
  if (!accent) return null;

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-[inherit] ${className}`}
      style={{
        background: `linear-gradient(145deg, ${accent.from} 0%, ${accent.to} 100%)`,
      }}
    />
  );
}
