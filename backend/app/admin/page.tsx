'use client';

import { useEffect, useState } from 'react';
import { WalletConnection } from './components/WalletConnection';
import { getStyles } from './utils/get-styles';
import { useWalletConnection } from './hooks/useWalletConnection';

export default function FoundryAdminPage() {
  const [darkMode, setDarkMode] = useState(false);
  const styles = getStyles(darkMode);

  const {
    adminAddress,
    connectedAddress,
    walletError,
    isAdminWalletConnected,
    connectWallet,
    disconnectWallet,
  } = useWalletConnection();

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('foundryAdminDarkMode') : null;
    if (saved === 'true') setDarkMode(true);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (typeof window !== 'undefined') localStorage.setItem('foundryAdminDarkMode', String(next));
  };

  return (
    <div style={{ minHeight: '100vh', background: styles.bgPrimary, color: styles.text }}>
      <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto', fontFamily: 'system-ui' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ margin: 0 }}>Foundry Admin</h1>
            <div style={{ marginTop: 6, color: styles.textSecondary, fontSize: 13 }}>
              Wallet connect is wired through the Aqueduct Platform wallet module.
            </div>
          </div>
          <button
            type="button"
            onClick={toggleDarkMode}
            style={{
              padding: '0.5rem 0.85rem',
              backgroundColor: darkMode ? styles.bgTertiary : styles.bgSecondary,
              color: styles.text,
              border: `1px solid ${styles.border}`,
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>

        <WalletConnection
          isAdminWalletConnected={isAdminWalletConnected}
          connectedAddress={connectedAddress}
          walletError={walletError}
          styles={styles}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
        />

        <div style={{ padding: '1rem', background: styles.bgSecondary, borderRadius: 8, border: `1px solid ${styles.border}` }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Status</div>
          <div style={{ color: styles.textSecondary, fontSize: 13, lineHeight: 1.5 }}>
            <div><strong>Admin address (server):</strong> {adminAddress || '—'}</div>
            <div><strong>Connected address (wallet):</strong> {connectedAddress || '—'}</div>
            <div><strong>Admin verified:</strong> {isAdminWalletConnected ? 'yes' : 'no'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

