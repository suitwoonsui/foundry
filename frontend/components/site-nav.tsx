"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/paths", label: "Paths" },
  { href: "/titles", label: "My titles" },
  { href: "/about", label: "How it works" },
  { href: "/updates", label: "Updates" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const LINK_CLASSES =
  "flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm text-ink-secondary transition-colors hover:bg-surface-raised hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]";

/**
 * The navigation.
 *
 * Six items plus the wallet button wrap between roughly 1024 and 1150 pixels,
 * which is exactly the range where a layout looks broken. Below `lg` the nav
 * collapses into a menu button, so no viewport between 360 and 1440 shows a
 * wrapped nav or an orphaned heading.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={[
              LINK_CLASSES,
              isActive(pathname, item.href) ? "bg-surface-raised text-ink-primary" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="foundry-mobile-nav"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-default bg-surface-raised text-ink-primary transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)] lg:hidden"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          aria-hidden
          focusable="false"
        >
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open ? (
        <div
          id="foundry-mobile-nav"
          className="absolute inset-x-0 top-full z-50 border-b border-line-default bg-[var(--foundry-void)]/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={[
                  LINK_CLASSES,
                  isActive(pathname, item.href) ? "bg-surface-raised text-ink-primary" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
