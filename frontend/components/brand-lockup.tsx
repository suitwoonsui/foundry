import Image from "next/image";
import { ECOSYSTEM_NAME, PRODUCT_MARK_SRC, PRODUCT_NAME } from "@/lib/brand";

/**
 * The brand lockup.
 *
 * The ecosystem name leads and the product name follows, which is the same
 * order the full name uses everywhere else. One lockup on every surface is
 * what keeps the family reading as one family without every app looking the
 * same: the grammar is shared, the wordmark is not.
 */
export function BrandLockup() {
  return (
    <span className="flex flex-col">
      <span className="flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.2em] text-ink-muted">
        {PRODUCT_MARK_SRC ? (
          <Image src={PRODUCT_MARK_SRC} alt="" width={16} height={16} className="h-4 w-4" />
        ) : null}
        {ECOSYSTEM_NAME}
      </span>
      <span className="font-[family-name:var(--font-display)] text-lg tracking-tight text-ink-primary sm:text-xl">
        {PRODUCT_NAME}
      </span>
    </span>
  );
}
