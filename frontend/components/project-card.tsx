import Link from "next/link";
import { CardFrame } from "@/components/card-frame";
import { ProjectPathAccentBg } from "@/components/project-path-accent-bg";
import { ProjectPreviewArt } from "@/components/project-preview-art";
import { RewardIcons } from "@/components/reward-icons";
import {
  ACTION_PRIMARY_CLASSES,
  getStatusChipClass,
  getStatusTone,
  IMPACT_CHIP_CLASSES,
} from "@/lib/design-tokens";
import { getProjectAccentRingShadow, getProjectProgressGradient } from "@/lib/path-accents";
import { getProjectRewardSkus } from "@/lib/projects";
import type { FoundryProject } from "@/lib/types";

function highlightText(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx < 0) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <>
      {before}
      <mark className="rounded bg-[var(--foundry-accent)]/25 px-0.5 text-ink-primary">{match}</mark>
      {after}
    </>
  );
}

export type ProjectCardProps = {
  project: FoundryProject;
  /** The search term to highlight in the name, when the card sits in the hub. */
  query?: string;
  /**
   * The two densities of the same card. The hub shows the full card, the home
   * grid shows the compact one. They are one card type, not two.
   */
  density?: "comfortable" | "compact";
};

/**
 * The project card.
 *
 * A project is a funding state, so the money is the dominant element: the
 * raised figure is set in the display serif and the meter sits directly under
 * it. Everything else on the card, the chips, the reward families, the wallet,
 * is smaller than the number it sits beside.
 *
 * The card carries one action, "View funding". The contribution flow itself
 * belongs on the detail page, where it can say honestly when it opens.
 */
export function ProjectCard({ project, query = "", density = "comfortable" }: ProjectCardProps) {
  const pct = Math.min(100, Math.round((project.raisedSui / Math.max(1, project.targetSui)) * 100));
  const ringShadow = getProjectAccentRingShadow(project.pathSlugs);
  const progress = getProjectProgressGradient(project.pathSlugs);
  const live = getStatusTone(project.status) === "live";

  if (density === "compact") {
    return (
      <CardFrame
        as="article"
        flush
        className="transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
        ring={ringShadow}
        wash={
          <ProjectPathAccentBg
            pathSlugs={project.pathSlugs}
            opacityClass="opacity-50"
            live={live}
          />
        }
      >
        <ProjectPreviewArt project={project} heightClass="h-16" />
        <div className="flex flex-1 flex-col p-4">
          <Link
            href={`/p/${project.slug}`}
            className="group flex flex-1 flex-col rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
          >
            <span className="inline-flex self-start rounded-md border border-line-default bg-black/20 px-2 py-0.5 text-eyebrow font-medium uppercase tracking-wide text-ink-secondary">
              {project.category}
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-medium leading-snug text-ink-primary group-hover:text-[var(--foundry-accent-bright)]">
              {project.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
              {project.shortGoal}
            </p>

            <div className="mt-4">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="tabular-nums text-ink-secondary">
                  {project.raisedSui.toLocaleString()} / {project.targetSui.toLocaleString()} SUI
                </span>
                <span className="tabular-nums text-ink-primary">{pct}%</span>
              </div>
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                aria-label={`${project.name} funding ${pct} percent`}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${progress.from}, ${progress.to})`,
                  }}
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-md px-2 py-0.5 ring-1 ${getStatusChipClass(project.status)}`}>
                {project.status}
              </span>
            </div>
          </Link>
        </div>
      </CardFrame>
    );
  }

  return (
    <CardFrame
      as="article"
      flush
      className="transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
      ring={ringShadow}
      wash={
        <ProjectPathAccentBg
          pathSlugs={project.pathSlugs}
          opacityClass="opacity-35"
          live={live}
        />
      }
    >
      <ProjectPreviewArt project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="min-w-0 flex-1 truncate font-[family-name:var(--font-display)] text-lg text-ink-primary sm:text-xl">
            {highlightText(project.name, query)}
          </h2>
          <span className="shrink-0 rounded-full border border-line-default bg-surface-raised px-2.5 py-1 text-xs text-ink-secondary">
            {project.category}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-secondary">{project.shortGoal}</p>

        <div className="mt-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Raised
            </span>
            <span className="text-sm tabular-nums text-ink-secondary">{pct}%</span>
          </div>
          <p className="mt-1 text-2xl font-medium tabular-nums text-ink-primary">
            {project.raisedSui.toLocaleString()}
            <span className="ml-2 text-sm font-normal text-ink-secondary">
              of {project.targetSui.toLocaleString()} SUI
            </span>
          </p>
          <div
            className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label={`Funding ${pct} percent`}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${progress.from}, ${progress.to})`,
              }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className={`rounded-md px-2 py-1 ring-1 ${getStatusChipClass(project.status)}`}>
            {project.status}
          </span>
          <span className={`rounded-md px-2 py-1 ring-1 ${IMPACT_CHIP_CLASSES}`}>{project.impact}</span>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-muted">Rewards</p>
          <RewardIcons skus={getProjectRewardSkus(project)} />
        </div>

        {project.walletLabel ? (
          <p className="mt-3 truncate font-mono text-xs text-ink-muted" title={project.walletLabel}>
            {project.walletLabel}
          </p>
        ) : null}

        <div className="mt-auto pt-5">
          <Link href={`/p/${project.slug}`} className={`${ACTION_PRIMARY_CLASSES} w-full`}>
            View funding
          </Link>
        </div>
      </div>
    </CardFrame>
  );
}
