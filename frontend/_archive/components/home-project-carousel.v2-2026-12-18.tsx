"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProjectPathAccentBg } from "@/components/project-path-accent-bg";
import { getProjectAccentRingShadow, getProjectProgressGradient } from "@/lib/path-accents";
import { getStatusChipClass } from "@/lib/design-tokens";
import type { FoundryProject } from "@/lib/types";

function HighlightCard({ project }: { project: FoundryProject }) {
  const pct = Math.min(100, Math.round((project.raisedSui / Math.max(1, project.targetSui)) * 100));
  const ringShadow = getProjectAccentRingShadow(project.pathSlugs);
  const progress = getProjectProgressGradient(project.pathSlugs);

  return (
    <li
      data-carousel-item
      className="shrink-0 snap-start basis-[min(280px,100%)] sm:basis-[280px]"
    >
      <Link
        href={`/p/${project.slug}`}
        className={`group relative flex h-full min-h-[10.5rem] flex-col overflow-hidden rounded-xl border border-line-default bg-surface-raised p-3.5 ring-1 ring-inset transition-colors hover:border-[var(--foundry-ember)]/35 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)] sm:min-h-[12rem] sm:p-4 ${ringShadow ? "ring-transparent" : "ring-line-subtle"}`}
        style={ringShadow ? { boxShadow: ringShadow } : undefined}
      >
        <ProjectPathAccentBg pathSlugs={project.pathSlugs} opacityClass="opacity-55" />
        <span className="relative z-[1] flex min-h-0 flex-1 flex-col">
        <h3 className="font-[family-name:var(--font-display)] text-sm font-medium leading-snug text-ink-primary group-hover:text-[var(--foundry-ember-bright)]">
          <span className="line-clamp-2">{project.name}</span>
        </h3>
        <span className="mt-1.5 inline-flex self-start rounded-md border border-line-default bg-black/20 px-2 py-0.5 text-eyebrow font-medium uppercase tracking-wide text-ink-secondary">
          {project.category}
        </span>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">{project.shortGoal}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span className={`rounded-md px-2 py-0.5 ring-1 ${getStatusChipClass(project.status)}`}>
            {project.status}
          </span>
          <span className="tabular-nums text-ink-secondary">{pct}%</span>
          <span className="text-ink-muted">·</span>
          <span className="tabular-nums text-ink-secondary">
            {project.raisedSui.toLocaleString()} / {project.targetSui.toLocaleString()} SUI
          </span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10" aria-hidden>
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${progress.from}, ${progress.to})`,
            }}
          />
        </div>
        </span>
      </Link>
    </li>
  );
}

function scrollGapPx(el: HTMLElement): number {
  const g = getComputedStyle(el).gap;
  if (g.endsWith("px")) return parseFloat(g) || 12;
  return 12;
}

export function HomeProjectCarousel({ projects }: { projects: readonly FoundryProject[] }) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft;
    setCanPrev(left > 4);
    setCanNext(left < maxScroll - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
    };
  }, [updateArrows, projects.length]);

  const step = useCallback((dir: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-carousel-item]");
    if (!card) return;
    const gap = scrollGapPx(scroller);
    const w = card.getBoundingClientRect().width;
    scroller.scrollBy({ left: dir * (w + gap), behavior: "smooth" });
  }, []);

  if (projects.length === 0) return null;

  const showArrows = projects.length > 1;

  const navBtnClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-default bg-surface-raised text-lg text-ink-primary transition-colors hover:border-[var(--foundry-ember)]/40 hover:bg-white/15 disabled:pointer-events-none disabled:opacity-25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

  return (
    <div className="mt-8" role="region" aria-label="Project highlights carousel">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-3">
        {showArrows ? (
          <button
            type="button"
            aria-label="Previous project"
            disabled={!canPrev}
            onClick={() => step(-1)}
            className={`${navBtnClass} hidden sm:flex sm:col-start-1 sm:row-start-1`}
          >
            <span aria-hidden className="-mt-0.5 block font-[family-name:var(--font-display)] text-xl leading-none">
              ‹
            </span>
          </button>
        ) : null}

        <ul
          ref={scrollerRef}
          className="col-start-1 row-start-1 flex min-h-0 w-full min-w-0 touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)] sm:col-start-2 sm:row-start-1 [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
        >
          {projects.map((p) => (
            <HighlightCard key={p.slug} project={p} />
          ))}
        </ul>

        {showArrows ? (
          <button
            type="button"
            aria-label="Next project"
            disabled={!canNext}
            onClick={() => step(1)}
            className={`${navBtnClass} hidden sm:flex sm:col-start-3 sm:row-start-1`}
          >
            <span aria-hidden className="-mt-0.5 block font-[family-name:var(--font-display)] text-xl leading-none">
              ›
            </span>
          </button>
        ) : null}

        {showArrows ? (
          <div className="col-start-1 row-start-2 flex justify-center gap-2 sm:hidden">
            <button
              type="button"
              aria-label="Previous project"
              disabled={!canPrev}
              onClick={() => step(-1)}
              className={navBtnClass}
            >
              <span aria-hidden className="-mt-0.5 block font-[family-name:var(--font-display)] text-xl leading-none">
                ‹
              </span>
            </button>
            <button
              type="button"
              aria-label="Next project"
              disabled={!canNext}
              onClick={() => step(1)}
              className={navBtnClass}
            >
              <span aria-hidden className="-mt-0.5 block font-[family-name:var(--font-display)] text-xl leading-none">
                ›
              </span>
            </button>
          </div>
        ) : null}
      </div>
      {showArrows ? (
        <p className="mt-2 text-center text-xs text-ink-muted sm:text-left">
          Swipe the row horizontally to move between projects, or use the arrows. Snaps to each card.
        </p>
      ) : null}
    </div>
  );
}
