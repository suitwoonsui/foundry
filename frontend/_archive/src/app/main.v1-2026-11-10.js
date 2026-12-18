/* Foundry frontend wallet connect (platform wallet module via foundry backend). */

async function getFoundryBackendBaseUrl() {
  // Same-origin when served behind the backend; allow override like shooter-game (meta tag).
  const meta = typeof document !== 'undefined'
    ? document.querySelector('meta[name="backend-url"]')
    : null;
  const override = meta && meta.getAttribute ? meta.getAttribute('content') : null;
  if (override && String(override).trim()) return String(override).trim().replace(/\/+$/, '');

  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    // If you're serving this static file directly (file://), origin will be "null".
    if (window.location.origin && window.location.origin !== 'null') return window.location.origin;
  }
  return 'http://localhost:3002';
}

function formatAddress(addr) {
  if (!addr || typeof addr !== 'string') return '';
  return addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr;
}

function withCacheBust(url) {
  try {
    const u = new URL(String(url), window.location && window.location.origin ? window.location.origin : undefined);
    u.searchParams.set('v', String(Date.now()));
    return u.toString();
  } catch (_) {
    const s = String(url);
    const sep = s.includes('?') ? '&' : '?';
    return `${s}${sep}v=${Date.now()}`;
  }
}

async function loadWalletModule(walletModuleUrl) {
  return new Promise((resolve, reject) => {
    if (window.WalletAPI) return resolve();
    const existing = document.querySelector('script[data-wallet-module="1"]');
    if (existing) return resolve();

    const script = document.createElement('script');
    script.async = true;
    script.src = withCacheBust(walletModuleUrl);
    script.dataset.walletModule = '1';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load wallet module: ${walletModuleUrl}`));
    document.head.appendChild(script);
  });
}

async function resolveWalletModuleUrlFromBackend(base) {
  // Shooter-game style: prefer asking our backend for the platform-provided wallet module URL.
  try {
    const configRes = await fetch(`${base}/api/config`, { method: 'GET' });
    const config = await configRes.json().catch(() => null);
    if (configRes.ok && config && config.success && typeof config.walletModuleUrl === 'string' && config.walletModuleUrl.trim()) {
      return config.walletModuleUrl.trim();
    }
  } catch (_) {
    // ignore
  }
  return null;
}

function resolveWalletModuleUrlFromMeta() {
  const meta = typeof document !== 'undefined'
    ? document.querySelector('meta[name="wallet-module-url"]')
    : null;
  const override = meta && meta.getAttribute ? meta.getAttribute('content') : null;
  return override && String(override).trim() ? String(override).trim() : null;
}

async function init() {
  const connectBtn = document.getElementById('connectBtn');
  const disconnectBtn = document.getElementById('disconnectBtn');
  const walletAddressEl = document.getElementById('walletAddress');
  const walletErrorEl = document.getElementById('walletError');

  const setError = (msg) => {
    if (!walletErrorEl) return;
    if (!msg) {
      walletErrorEl.style.display = 'none';
      walletErrorEl.textContent = '';
      return;
    }
    walletErrorEl.style.display = 'block';
    walletErrorEl.textContent = msg;
  };

  const setConnectedUI = (address) => {
    if (walletAddressEl) {
      walletAddressEl.style.display = address ? 'block' : 'none';
      walletAddressEl.textContent = address ? formatAddress(address) : '';
      walletAddressEl.title = address || '';
    }
    if (connectBtn) connectBtn.style.display = address ? 'none' : 'inline-block';
    if (disconnectBtn) disconnectBtn.style.display = address ? 'inline-block' : 'none';
  };

  try {
    const base = await getFoundryBackendBaseUrl();
    const configRes = await fetch(`${base}/api/config`, { method: 'GET' });
    const config = await configRes.json().catch(() => null);
    if (!configRes.ok || !config || !config.success) {
      throw new Error((config && config.error) || 'Failed to load /api/config from foundry backend');
    }

    const network = config.network || 'testnet';
    const storageKey = typeof config.storageKey === 'string' && config.storageKey.trim()
      ? config.storageKey.trim()
      : 'foundry-user-wallet';

    // Resolve wallet module URL:
    // 1) backend /api/config (platform-provided)
    // 2) meta tag override (optional)
    // 3) localhost platform
    const fromBackend = await resolveWalletModuleUrlFromBackend(base);
    const fromMeta = resolveWalletModuleUrlFromMeta();
    const walletModuleUrl = fromBackend || fromMeta || config.walletModuleUrl || 'http://localhost:3000/wallet-api.umd.cjs';

    // Load wallet bundle with one retry if WalletAPI doesn't materialize.
    await loadWalletModule(walletModuleUrl);
    if (!window.WalletAPI) {
      await loadWalletModule(walletModuleUrl);
    }
    if (!window.WalletAPI || typeof window.WalletAPI.initialize !== 'function') {
      throw new Error('WalletAPI.initialize not available (wallet module incompatible or failed to load)');
    }

    window.walletAPIInstance = await window.WalletAPI.initialize({ network, storageKey });

    // Hydrate UI from existing connection (if any).
    try {
      if (window.walletAPIInstance?.isConnected?.()) {
        const addr = window.walletAPIInstance.getAddress?.();
        if (addr) setConnectedUI(String(addr).toLowerCase());
      } else {
        setConnectedUI(null);
      }
    } catch {
      setConnectedUI(null);
    }

    if (connectBtn) {
      connectBtn.addEventListener('click', async () => {
        setError(null);
        connectBtn.disabled = true;
        try {
          const result = await window.walletAPIInstance.connect();
          if (result?.success && result?.address) {
            setConnectedUI(String(result.address).toLowerCase());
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
          if (!isUserRejection && msg) setError(msg);
        } catch (e) {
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
          if (!isUserRejection) setError(msg || 'Wallet connect failed');
        } finally {
          connectBtn.disabled = false;
        }
      });
    }

    if (disconnectBtn) {
      disconnectBtn.addEventListener('click', async () => {
        setError(null);
        disconnectBtn.disabled = true;
        try {
          await window.walletAPIInstance?.disconnect?.();
        } finally {
          setConnectedUI(null);
          disconnectBtn.disabled = false;
        }
      });
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    setError(msg);
    setConnectedUI(null);
    if (connectBtn) connectBtn.disabled = true;
  }
}

init();

