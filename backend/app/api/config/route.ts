import { NextRequest } from 'next/server';
import { withApiHandler } from '@/lib/api/api-handler';
import { fetchPlatformConfig } from '@/lib/services/platform/platform-config-client';

type FoundryFrontendConfigResponse = {
  success: true;
  network?: string;
  rpcUrl?: string;
  walletModuleUrl?: string;
  storageKey: 'foundry-user-wallet';
};

export const GET = withApiHandler(async (_request: NextRequest) => {
  const platform = await fetchPlatformConfig();
  if (!platform.success) {
    throw new Error(platform.error || 'Failed to fetch platform config');
  }

  const data: FoundryFrontendConfigResponse = {
    success: true,
    network: platform.network,
    rpcUrl: platform.rpcUrl,
    walletModuleUrl: platform.walletModuleUrl,
    // User wallet storage (separate from admin + platform + other apps)
    storageKey: 'foundry-user-wallet',
  };
  return data;
});

