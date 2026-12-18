import Image from "next/image";
import { PRODUCT_MARK_SRC } from "@/lib/brand";

/**
 * The ecosystem mark.
 *
 * One slot for the SuiTwo mark, used in the chrome: the footer, this page and
 * the social card. It is monochrome and one fixed size, so it never takes a
 * hue that would compete with a pillar accent, and it never carries the word
 * mark, which the product keeps for itself.
 *
 * Until the mark ships the slot is empty and the wordmark stands alone.
 */
export function EcosystemMark({ size = 24 }: { size?: number }) {
  if (!PRODUCT_MARK_SRC) return null;

  return (
    <Image
      src={PRODUCT_MARK_SRC}
      alt=""
      width={size}
      height={size}
      className="shrink-0 grayscale"
      style={{ width: size, height: size }}
    />
  );
}
