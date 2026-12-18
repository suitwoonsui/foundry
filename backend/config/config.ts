// ==========================================
// Foundry Backend Configuration
// Mirrors shooter-game pattern:
// - Contract / on-chain IDs (including Corridor caps) come from config/contracts.<network>.json
// - Secrets and runtime settings come from .env
// ==========================================

import { getContractConfig, pick, type SuiNetwork } from './contract-config';

type NodeEnv = 'development' | 'production' | 'test';

interface ServerConfig {
  port: number;
  nodeEnv: NodeEnv;
  corsOrigin: string;
  apiBaseUrl: string;
  appId: string;
  ecosystemId: string;
}

interface SuiConfig {
  network: SuiNetwork;
  rpcUrl: string;
}

interface ContractsConfig {
  corridorCapabilityObjectId?: string;
  corridorAdminCapabilityObjectId?: string;
}

export interface Config {
  server: ServerConfig;
  sui: SuiConfig;
  contracts: ContractsConfig;
}

function resolveNetwork(): SuiNetwork {
  // Same behavior as shooter-game: default to testnet when nothing is set.
  if (process.env.SUI_TESTNET_NETWORK) return 'testnet';
  if (process.env.SUI_MAINNET_NETWORK) return 'mainnet';
  const raw = (process.env.SUI_NETWORK || '').trim().toLowerCase();
  if (raw === 'mainnet' || raw === 'devnet' || raw === 'testnet') return raw as SuiNetwork;
  return 'testnet';
}

export function getConfig(): Config {
  const network = resolveNetwork();
  const cfg = getContractConfig(network);

  const mainnetRpcUrl =
    pick(cfg, 'SUI_MAINNET_RPC_URL') ||
    process.env.SUI_MAINNET_RPC_URL ||
    'https://fullnode.mainnet.sui.io:443';
  const testnetRpcUrl =
    pick(cfg, 'SUI_TESTNET_RPC_URL') ||
    process.env.SUI_TESTNET_RPC_URL ||
    process.env.SUI_TESTET_RPC_URL ||
    'https://fullnode.testnet.sui.io:443';
  const rpcUrl = network === 'mainnet' ? mainnetRpcUrl : testnetRpcUrl;

  const corridorCapabilityObjectId =
    network === 'testnet'
      ? (pick(cfg, 'CORRIDOR_CAPABILITY_OBJECT_ID_TESTNET', 'CORRIDOR_CAPABILITY_OBJECT_ID') || '')
      : (pick(cfg, 'CORRIDOR_CAPABILITY_OBJECT_ID_MAINNET', 'CORRIDOR_CAPABILITY_OBJECT_ID') || '');

  const corridorAdminCapabilityObjectId =
    network === 'testnet'
      ? (pick(cfg, 'CORRIDOR_ADMIN_CAP_OBJECT_ID_TESTNET', 'CORRIDOR_ADMIN_CAP_OBJECT_ID') || '')
      : (pick(cfg, 'CORRIDOR_ADMIN_CAP_OBJECT_ID_MAINNET', 'CORRIDOR_ADMIN_CAP_OBJECT_ID') || '');

  return {
    server: {
      port: parseInt(process.env.PORT || '3002', 10),
      nodeEnv: (process.env.NODE_ENV || 'development') as NodeEnv,
      corsOrigin: process.env.CORS_ORIGIN || '*',
      apiBaseUrl: process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3002',
      appId: (process.env.APP_ID || '').trim().toLowerCase(),
      ecosystemId: (process.env.ECOSYSTEM_ID || '').trim().toLowerCase(),
    },
    sui: {
      network,
      rpcUrl,
    },
    contracts: {
      ...(corridorCapabilityObjectId ? { corridorCapabilityObjectId } : {}),
      ...(corridorAdminCapabilityObjectId ? { corridorAdminCapabilityObjectId } : {}),
    },
  };
}

export default getConfig;

