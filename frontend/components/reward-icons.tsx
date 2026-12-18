import type { ReactNode } from "react";
import { getFamiliesForEntries, resolveRewardEntries } from "@/lib/reward-catalog";

const iconClass = "h-5 w-5 shrink-0 text-[var(--foundry-accent)]";

/**
 * One icon per family, not per reward.
 *
 * The catalog can grow without a new icon: a family that is not in this map
 * falls back to the generic mark and keeps its own label, so nothing breaks
 * when a new kind is registered.
 */
function IconAccess({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" />
      <path d="M10 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 12H4" strokeLinecap="round" />
    </svg>
  );
}

function IconItem({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
      <path d="M4 7.5l8 4.5 8-4.5" />
      <path d="M12 12v9" />
    </svg>
  );
}

function IconConsumable({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="4" y="5" width="16" height="4" rx="1" />
      <rect x="4" y="10.5" width="16" height="4" rx="1" />
      <rect x="4" y="16" width="16" height="3" rx="1" />
    </svg>
  );
}

function IconPrice({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M20 13l-7 7-9-9V4h7l9 9z" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.25" />
    </svg>
  );
}

function IconRecognition({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 3l2.2 4.5L19 8.3l-3.5 3.4.8 4.8L12 14.9 7.7 16.5l.8-4.8L5 8.3l4.8-.8L12 3z" strokeLinejoin="round" />
    </svg>
  );
}

function IconOther({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="16" r="3" />
      <path d="M13 8h5M6 16h5" strokeLinecap="round" />
    </svg>
  );
}

const FAMILY_ICONS: Record<string, (props: { className?: string }) => ReactNode> = {
  access: IconAccess,
  item: IconItem,
  consumable: IconConsumable,
  price: IconPrice,
  recognition: IconRecognition,
};

/** The icon for a family slug, with a generic mark for anything unnamed. */
export function RewardFamilyIcon({ family, className }: { family: string; className?: string }) {
  const Icon = FAMILY_ICONS[family] ?? IconOther;
  return <Icon className={className} />;
}

/**
 * The families a set of rewards falls into, shown as one chip each.
 *
 * Takes catalog SKUs rather than labels, so the icon and the label always
 * come from the same place as the entry itself.
 */
export function RewardIcons({ skus }: { skus: readonly string[] }) {
  const families = getFamiliesForEntries(resolveRewardEntries(skus));

  if (families.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2" role="list" aria-label="Reward types">
      {families.map((family) => (
        <span
          key={family.slug}
          role="listitem"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line-default bg-surface-raised px-2"
          title={`${family.label}. ${family.description}`}
        >
          <span className="sr-only">{family.label}</span>
          <RewardFamilyIcon family={family.slug} className={iconClass} />
        </span>
      ))}
    </div>
  );
}
