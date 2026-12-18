"use client";

import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "@/components/skeleton";
import { WARN_TEXT_CLASS } from "@/lib/design-tokens";

declare global {
  interface Window {
    WalletAPI?: any;
    walletAPIInstance?: any;
  }
}

type FrontendConfig = {
  success: boolean;
  network?: string;
  walletModuleUrl?: string;
  storageKey?: string;
  error?: string;
};

function withCacheBust(url: string): string {
  try {
    const u = new URL(url, window.location.origin);
    u.searchParams.set("v", String(Date.now()));
    return u.toString();
  } catch {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}v=${Date.now()}`;
  }
}

function formatAddress(addr: string): string {
  return addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr;
}

async function loadWalletModuleOnce(walletModuleUrl: string): Promise<void> {
  if (window.WalletAPI) return;
  const existing = document.querySelector('script[data-wallet-module="1"]');
  if (existing) return;

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = withCacheBust(walletModuleUrl);
    script.dataset.walletModule = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load wallet module: ${walletModuleUrl}`));
    document.head.appendChild(script);
  });
}

async function ensureWalletReady(params: { network: string; walletModuleUrl: string; storageKey: string }): Promise<void> {
  await loadWalletModuleOnce(params.walletModuleUrl);
  if (!window.WalletAPI) {
    // Best-effort retry (Shooter pattern).
    await loadWalletModuleOnce(params.walletModuleUrl);
  }
  if (!window.WalletAPI || typeof window.WalletAPI.initialize !== "function") {
    throw new Error("WalletAPI.initialize not available (wallet module incompatible or failed to load)");
  }
  if (!window.walletAPIInstance) {
    window.walletAPIInstance = await window.WalletAPI.initialize({
      network: params.network,
      storageKey: params.storageKey,
    });
  }
}

export function WalletConnectButton() {
  const [address, setAddress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [connecting, setConnecting] = useState<boolean>(false);

  const label = useMemo(() => {
    if (address) return formatAddress(address);
    return "Connect";
  }, [address]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/config?source=foundry_frontend", { method: "GET", cache: "no-store" });
        let cfg: FrontendConfig | null = null;
        try {
          cfg = (await res.json()) as FrontendConfig;
        } catch {
          throw new Error("Wallet configuration did not return a readable response.");
        }
        if (!res.ok || !cfg?.success) {
          throw new Error(cfg?.error || `Wallet configuration request failed (${res.status}).`);
        }

        const network = cfg.network === "mainnet" ? "mainnet" : "testnet";
        const walletModuleUrl = (cfg.walletModuleUrl || "http://localhost:3000/wallet-api.umd.cjs").trim();
        const storageKey = (cfg.storageKey || "foundry-user-wallet").trim();

        await ensureWalletReady({ network, walletModuleUrl, storageKey });

        if (cancelled) return;

        try {
          if (window.walletAPIInstance?.isConnected?.()) {
            const a = window.walletAPIInstance.getAddress?.();
            if (a && typeof a === "string") setAddress(a.toLowerCase());
          }
        } catch {
          // ignore
        }
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const onClick = async () => {
    setError(null);
    if (!window.walletAPIInstance) {
      setError("Wallet API not ready yet. Please refresh and try again.");
      return;
    }

    if (address) {
      try {
        await window.walletAPIInstance?.disconnect?.();
      } finally {
        setAddress(null);
      }
      return;
    }

    setConnecting(true);
    try {
      const result = await window.walletAPIInstance.connect();
      if (result?.success && result?.address) {
        setAddress(String(result.address).toLowerCase());
        return;
      }
      const msg = String(result?.error || "");
      const lower = msg.toLowerCase();
      const isUserRejection =
        lower.includes("user rejected") ||
        lower.includes("user cancelled") ||
        lower.includes("rejected") ||
        lower.includes("cancelled") ||
        lower.includes("denied") ||
        msg.includes("dApp.connect");
      if (!isUserRejection && msg) setError(msg);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      const lower = msg.toLowerCase();
      const isUserRejection =
        lower.includes("user rejected") ||
        lower.includes("user cancelled") ||
        lower.includes("rejected") ||
        lower.includes("cancelled") ||
        lower.includes("denied") ||
        lower.includes("trpcclienterror") ||
        lower.includes("dapp.connect");
      if (!isUserRejection) setError(msg || "Wallet connect failed");
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {error ? (
        <span
          className={`hidden items-center gap-1.5 whitespace-nowrap text-xs md:inline-flex ${WARN_TEXT_CLASS}`}
          title={error}
          role="status"
        >
          <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
          Wallet unavailable
        </span>
      ) : null}
      {loading ? (
        <span
          role="status"
          aria-label="Checking the wallet connection"
          className="inline-flex min-h-[44px] w-[108px] items-center justify-center rounded-lg border border-line-default bg-surface-raised"
        >
          <Skeleton className="h-3 w-16" />
        </span>
      ) : (
        <button
          type="button"
          onClick={onClick}
          disabled={connecting}
          className={[
            "min-h-[44px] rounded-lg border border-line-default px-3 py-2 text-sm font-semibold transition-colors",
            address
              ? "bg-surface-raised text-ink-primary hover:bg-white/15"
              : "bg-[var(--foundry-accent)]/90 text-ink-primary hover:bg-[var(--foundry-accent)]",
            connecting ? "opacity-70" : "",
          ].join(" ")}
          title={address ? "Disconnect wallet" : "Connect wallet"}
        >
          {connecting ? "Connecting…" : label}
        </button>
      )}
    </div>
  );
}

