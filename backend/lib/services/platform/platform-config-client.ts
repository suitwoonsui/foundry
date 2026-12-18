import { getConfig } from '@/config/config';

export type PlatformConfigResponse = {
  success: boolean;
  network?: string;
  rpcUrl?: string;
  walletModuleUrl?: string;
  storageKey?: string;
  error?: string;
};

function getPlatformBackendUrl(): string {
  const explicit = process.env.PLATFORM_BACKEND_URL || process.env.NEXT_PUBLIC_PLATFORM_BACKEND_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  return 'http://localhost:3000';
}

function platformHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Auth: Foundry already has per-ecosystem API keys in .env; prefer explicit API_KEY/ADMIN_API_KEY when set.
  const apiKey = (process.env.API_KEY || process.env.ADMIN_API_KEY || '').trim();
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers['X-Api-Key'] = apiKey;
  }

  // Shooter-game pattern: send Corridor caps (identity comes from cap on-chain).
  const cfg = getConfig();
  const cap = cfg.contracts.corridorCapabilityObjectId;
  if (cap && cap.startsWith('0x')) headers['X-Corridor-Capability-Object-Id'] = cap;
  const adminCap = cfg.contracts.corridorAdminCapabilityObjectId;
  if (adminCap && adminCap.startsWith('0x')) headers['X-Corridor-Admin-Capability-Object-Id'] = adminCap;

  // Corridor-only identity: do not send X-Ecosystem-Id or X-App-Id.

  return headers;
}

export async function fetchPlatformConfig(): Promise<PlatformConfigResponse> {
  const base = getPlatformBackendUrl();
  const url = new URL(`${base}/api/estuary/connect`);

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: platformHeaders(),
    cache: 'no-store',
  });

  const data = (await res.json()) as PlatformConfigResponse;
  if (!res.ok) {
    return { success: false, error: data?.error || `Platform config request failed: ${res.status}` };
  }
  return data;
}

