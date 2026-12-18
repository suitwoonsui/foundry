import { NextRequest } from 'next/server';
import { withApiHandler } from '@/lib/api/api-handler';
import { handleCorsPreflight } from '@/lib/cors';
import { getAdminWalletService } from '@/lib/services/wallet/admin/admin-wallet-service';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

export const GET = withApiHandler(async () => {
  try {
    const adminWallet = getAdminWalletService();
    return { success: true, adminAddress: adminWallet.getAddress() };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: message, adminAddress: null };
  }
});

