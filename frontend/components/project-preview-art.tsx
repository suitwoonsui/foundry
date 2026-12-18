import { PillarGlyph } from "@/components/pillar-glyphs";
import { getProjectProgressGradient } from "@/lib/path-accents";
import type { FoundryProject } from "@/lib/types";

/**
 * The generated preview art.
 *
 * Every project carries art that is its own: a gradient built from the pillar
 * it sits on, a set of plates generated from the project's slug, the project's
 * initials, and the glyph of its first pillar.
 *
 * The plates are generated rather than drawn, so the art is deterministic, it
 * can be produced at build time, and it costs nothing at runtime. Real art can
 * replace it one project at a time without the card changing shape.
 *
 * The gradient is painted by CSS and the plates by SVG, so nothing here needs
 * a document-wide identifier and the same project can appear twice on one
 * page without the second card borrowing the first card's colours.
 */

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i += 1) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A small deterministic generator, so the same slug always draws the same art. */
function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getInitials(name: string): string {
  const words = name
    .replace(/^the\s+/i, "")
    .split(/[\s-]+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export type ProjectPreviewArtProps = {
  project: FoundryProject;
  /** The height of the band. The comfortable card is taller than the compact one. */
  heightClass?: string;
};

export function ProjectPreviewArt({ project, heightClass = "h-24" }: ProjectPreviewArtProps) {
  const { from, to } = getProjectProgressGradient(project.pathSlugs);
  const random = seededRandom(hashSlug(project.slug));

  const plates = Array.from({ length: 7 }, (_, index) => ({
    x: -40 + random() * 300,
    width: 14 + random() * 30,
    rotation: -16 + random() * 32,
    opacity: 0.05 + random() * 0.09,
    pivot: 150 + index * 4,
  }));

  const glyphSlug = project.pathSlugs?.[0];
  const initials = getInitials(project.name);

  return (
    <div
      className={`relative overflow-hidden ${heightClass}`}
      style={{ background: `linear-gradient(118deg, ${from} 0%, ${to} 100%)` }}
    >
      <svg
        viewBox="0 0 320 120"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-ink-primary"
        aria-hidden
        focusable="false"
      >
        {plates.map((plate, index) => (
          <rect
            key={index}
            x={plate.x}
            y={-30}
            width={plate.width}
            height={180}
            rx={plate.width / 2}
            fill="currentColor"
            opacity={plate.opacity}
            transform={`rotate(${plate.rotation} ${plate.pivot} 60)`}
          />
        ))}
      </svg>

      <span aria-hidden className="absolute inset-0 bg-black/35" />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/75 to-transparent"
      />

      <div className="relative flex h-full items-end justify-between gap-3 px-4 pb-3">
        <span className="font-[family-name:var(--font-display)] text-xl leading-none text-ink-primary">
          {initials}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/50">
          {glyphSlug ? <PillarGlyph slug={glyphSlug} size={18} /> : null}
        </span>
      </div>
    </div>
  );
}
