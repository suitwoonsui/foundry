/**
 * The skeleton primitive.
 *
 * A placeholder keeps the shape of what is coming, so the page does not jump
 * when the real content lands. It never invents content, and it is hidden
 * from assistive technology because it carries no information.
 *
 * The pulse lives in `globals.css` and runs only when the visitor has not
 * asked for less motion.
 */
export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`skeleton-pulse block rounded-md bg-white/10 ${className}`} />;
}
