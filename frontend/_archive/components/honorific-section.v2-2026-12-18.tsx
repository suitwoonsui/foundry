import type { FoundryTitle } from "@/lib/types";
import { honorificAnchorId } from "@/lib/community-titles";

export function HonorificSection({ title }: { title: FoundryTitle }) {
  const anchor = honorificAnchorId(title.slug);
  return (
    <section
      id={anchor}
      aria-labelledby={`${anchor}-heading`}
      className="scroll-mt-28 rounded-2xl border border-line-default bg-surface-card p-5 sm:p-6"
    >
      <h3 id={`${anchor}-heading`} className="font-[family-name:var(--font-display)] text-lg text-ink-primary sm:text-xl">
        {title.name}
      </h3>
      <p className="mt-2 text-sm italic text-ink-muted">&ldquo;{title.epithet}&rdquo;</p>
      <p className="mt-4 text-sm text-ink-secondary">{title.description}</p>
      <div className="mt-6 rounded-xl border border-line-default bg-surface-card p-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">How it&apos;s earned</h4>
        <p className="mt-2 text-sm text-ink-secondary">{title.howEarned}</p>
      </div>
      <div className="mt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">Where it shows</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-secondary">
          {title.shownOn.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
