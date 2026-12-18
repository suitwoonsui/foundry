import { NextRequest } from 'next/server';
import { withApiHandler } from '@/lib/api/api-handler';
import { fetchPlatformConfig } from '@/lib/services/platform/platform-config-client';

type FoundryAdminConfigResponse = {
  success: true;
  network?: string;
  rpcUrl?: string;
  walletModuleUrl?: string;
  storageKey: 'foundry-admin-wallet';
};

export const GET = withApiHandler(async (_request: NextRequest) => {
  const platform = await fetchPlatformConfig();
  if (!platform.success) {
    throw new Error(platform.error || 'Failed to fetch platform config');
  }

  const data: FoundryAdminConfigResponse = {
    success: true,
    network: platform.network,
    rpcUrl: platform.rpcUrl,
    walletModuleUrl: platform.walletModuleUrl,
    // Admin wallet storage (separate from user + platform + other apps)
    storageKey: 'foundry-admin-wallet',
  };
  return data;
});

