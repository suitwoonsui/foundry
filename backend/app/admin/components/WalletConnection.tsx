'use client';

import type { AdminStyles } from '../types';
import { CopyableAddress } from './CopyableAddress';

export function WalletConnection(props: {
  isAdminWalletConnected: boolean;
  connectedAddress: string | null;
  walletError: string | null;
  styles: AdminStyles;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const { isAdminWalletConnected, connectedAddress, walletError, styles, onConnect, onDisconnect } = props;

  return (
    <div style={{ marginBottom: '1.25rem', padding: '1rem', background: styles.bgSecondary, borderRadius: 8, border: `1px solid ${styles.border}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ fontWeight: 700 }}>Admin Wallet</div>
        {isAdminWalletConnected ? (
          <button
            type="button"
            onClick={onDisconnect}
            style={{ padding: '0.5rem 0.8rem', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: '0.9rem' }}
          >
            Disconnect
          </button>
        ) : (
          <button
            type="button"
            onClick={onConnect}
            style={{ padding: '0.6rem 0.9rem', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}
          >
            Connect Wallet
          </button>
        )}
      </div>

      {!isAdminWalletConnected ? (
        <div style={{ color: styles.textSecondary }}>
          Connect your admin wallet (must match `FOUNDRY_WALLET_PRIVATE_KEY`’s address).
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <div style={{ fontWeight: 600 }}>Connected:</div>
          {connectedAddress ? <CopyableAddress value={connectedAddress} styles={styles} /> : <span>—</span>}
        </div>
      )}

      {walletError && (
        <div style={{ marginTop: '0.75rem', color: '#721c24' }}>
          <strong>Error:</strong> {walletError}
        </div>
      )}
    </div>
  );
}

