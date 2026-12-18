import Link from "next/link";
import { BrandLockup } from "@/components/brand-lockup";
import { SiteNav } from "@/components/site-nav";
import { PRODUCT_TAGLINE } from "@/lib/brand";
import { WalletConnectButton } from "./wallet-connect-button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-default bg-[var(--foundry-void)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="group flex min-h-[44px] flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foundry-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foundry-void)]"
        >
          <BrandLockup />
          <span className="text-xs text-ink-secondary transition-colors group-hover:text-ink-secondary">
            {PRODUCT_TAGLINE}
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <SiteNav />
          <WalletConnectButton />
        </div>
      </div>
    </header>
  );
}
