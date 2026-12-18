import { CardFrame } from "@/components/card-frame";
import { Skeleton } from "@/components/skeleton";

/**
 * The project card, waiting.
 *
 * It is the project card's shape with the words taken out: the category pill,
 * the name, the goal, the money block, the meter, the chips, the reward row
 * and the action. A visitor sees a grid of cards settle into place instead of
 * an empty page, and the real cards do not shift when they arrive.
 */
export function ProjectCardSkeleton() {
  return (
    <CardFrame as="article" className="min-h-[352px]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />

      <div className="mt-6">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="mt-3 h-8 w-52" />
        <Skeleton className="mt-4 h-3 w-full rounded-full" />
      </div>

      <div className="mt-5 flex gap-2">
        <Skeleton className="h-6 w-24 rounded-md" />
        <Skeleton className="h-6 w-20 rounded-md" />
      </div>

      <div className="mt-4 flex gap-3">
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-4" />
      </div>

      <Skeleton className="mt-4 h-3 w-40" />

      <div className="mt-auto pt-5">
        <Skeleton className="h-11 w-full rounded-lg" />
      </div>
    </CardFrame>
  );
}
