import { CardFrame } from "@/components/card-frame";
import { TitleCard } from "@/components/title-card";
import { honorificAnchorId } from "@/lib/community-titles";
import type { FoundryTitle } from "@/lib/types";

/**
 * One honorific, on a path page or in the cross-path list.
 *
 * The body of the card is the title card in the taxonomy. This wrapper only
 * carries the anchor a deep link needs.
 */
export function HonorificSection({ title }: { title: FoundryTitle }) {
  return <TitleCard title={title} id={honorificAnchorId(title.slug)} />;
}
