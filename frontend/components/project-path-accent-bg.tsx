import { getProjectPathAccent } from "@/lib/path-accents";

type Props = {
  pathSlugs: readonly string[] | undefined;
  /** e.g. "opacity-50" */
  opacityClass?: string;
  /**
   * Whether the project is live.
   *
   * Motion marks something that is live or changing, and nothing else moves
   * on its own. The drift on a dual-path card used to run on every card that
   * happened to sit on two pillars, which made two of six cards look broken.
   */
  live?: boolean;
};

/**
 * Absolute inset gradient wash behind card content. Parent must be `relative overflow-hidden` with matching radius.
 */
export function ProjectPathAccentBg({ pathSlugs, opacityClass = "opacity-45", live = false }: Props) {
  const accent = getProjectPathAccent(pathSlugs);

  if (accent.mode === "none") return null;

  if (accent.mode === "single") {
    const { from, to } = accent.layer;
    return (
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 rounded-[inherit] ${opacityClass}`}
        style={{
          background: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`,
        }}
      />
    );
  }

  const { a, b } = accent;
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-[inherit] ${opacityClass} ${
        live ? "project-path-accent-dual-animate" : ""
      }`}
      style={{
        background: `linear-gradient(118deg, ${a.from} 0%, ${a.to} 34%, ${b.from} 66%, ${b.to} 100%)`,
      }}
    />
  );
}
