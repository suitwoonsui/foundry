'use client';

import { useEffect, useState } from 'react';
import { getApiUrl } from '../utils/get-api-url';

declare global {
  interface Window {
    WalletAPI?: any;
    walletAPIInstance?: any;
  }
}

export function useWalletConnection() {
  const [adminAddress, setAdminAddress] = useState<string | null>(null);
  const [connectedAddress, setConnectedAddress] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);

  useEffect(() => {
    fetch(getApiUrl('api/admin/verify-wallet'))
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data?.adminAddress) setAdminAddress(String(data.adminAddress).toLowerCase());
      })
      .catch(() => {
        // ignore
      });
  }, []);

  useEffect(() => {
    let checkInterval: NodeJS.Timeout | null = null;

    const loadWalletAPI = async () => {
      if (window.walletAPIInstance) return;

      // avoid duplicate script tags
      if (document.querySelector('script[src*="wallet-api"]')) return;

      try {
        const configResponse = await fetch(getApiUrl('api/admin/config'));
        if (!configResponse.ok) throw new Error(`Config API returned ${configResponse.status}`);
        const config = await configResponse.json();
        if (!config?.success) throw new Error(config?.error || 'Config API unsuccessful');

        const network = config.network || 'testnet';
        const walletModuleUrl = config.walletModuleUrl || 'http://localhost:3000/wallet-api.umd.cjs';
        const storageKey = config.storageKey || 'foundry-admin-wallet';

        const script = document.createElement('script');
        script.src = walletModuleUrl;
        script.async = true;

        script.onload = async () => {
          if (typeof window.WalletAPI?.initialize === 'function') {
            window.walletAPIInstance = await window.WalletAPI.initialize({ network, storageKey });
          } else {
            setWalletError('WalletAPI.initialize not found. Wallet module might be incompatible.');
          }
        };

        script.onerror = () => {
          setWalletError(`Failed to load wallet module (${walletModuleUrl}). Is the platform backend running?`);
        };

        document.head.appendChild(script);
      } catch (e: any) {
        setWalletError(e instanceof Error ? e.message : 'Failed to load wallet API');
      }
    };

    loadWalletAPI();

    const checkConnection = () => {
      const api = window.walletAPIInstance;
      if (!api) return;
      try {
        if (typeof api.isConnected === 'function' && api.isConnected()) {
          const addr = typeof api.getAddress === 'function' ? api.getAddress() : null;
          if (addr && typeof addr === 'string') setConnectedAddress(addr.toLowerCase());
        }
      } catch {
        // ignore
      }
    };

    checkInterval = setInterval(checkConnection, 1000);
    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, []);

  const connectWallet = async () => {
    setWalletError(null);
    const api = window.walletAPIInstance;
    if (!api) {
      setWalletError('Wallet API not loaded yet. Wait a moment and try again.');
      return;
    }
    try {
      const result = await api.connect();
      if (result?.success && result?.address) {
        setConnectedAddress(String(result.address).toLowerCase());
        return;
      }
      const msg = String(result?.error || '');
      const lower = msg.toLowerCase();
      const isUserRejection =
        lower.includes('user rejected') ||
        lower.includes('user cancelled') ||
        lower.includes('rejected') ||
        lower.includes('cancelled') ||
        lower.includes('denied') ||
        msg.includes('dApp.connect');
      if (!isUserRejection && msg) setWalletError(msg);
    } catch (e: any) {
      const msg = e instanceof Error ? e.message : String(e);
      const lower = msg.toLowerCase();
      const isUserRejection =
        lower.includes('user rejected') ||
        lower.includes('user cancelled') ||
        lower.includes('rejected') ||
        lower.includes('cancelled') ||
        lower.includes('denied') ||
        lower.includes('trpcclienterror') ||
        lower.includes('dapp.connect');
      if (!isUserRejection) setWalletError(msg || 'Failed to connect wallet');
    }
  };

  const disconnectWallet = async () => {
    try {
      await window.walletAPIInstance?.disconnect?.();
    } finally {
      setConnectedAddress(null);
      setWalletError(null);
    }
  };

  const isAdminWalletConnected =
    connectedAddress !== null && adminAddress !== null && connectedAddress === adminAddress;

  return {
    adminAddress,
    connectedAddress,
    walletError,
    isAdminWalletConnected,
    connectWallet,
    disconnectWallet,
  };
}

