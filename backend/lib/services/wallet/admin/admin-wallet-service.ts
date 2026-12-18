import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { fromHEX } from '@mysten/sui/utils';
import { bech32 } from 'bech32';

function decodePrivateKey(privateKey: string): Uint8Array {
  const pk = privateKey.trim();
  if (pk.startsWith('suiprivkey1')) {
    const decoded = bech32.decode(pk);
    const bytes = bech32.fromWords(decoded.words);
    if (bytes.length === 33) return new Uint8Array(bytes.slice(1));
    if (bytes.length === 32) return new Uint8Array(bytes);
    throw new Error(`Invalid bech32 private key length (${bytes.length})`);
  }

  let hexKey = pk;
  if (hexKey.startsWith('0x') || hexKey.startsWith('0X')) hexKey = hexKey.slice(2);
  if (hexKey.length !== 64) throw new Error(`Invalid hex private key length (${hexKey.length})`);
  return fromHEX(hexKey);
}

export class FoundryAdminWalletService {
  private keypair: Ed25519Keypair | null = null;
  private address: string | null = null;
  private initialized = false;

  private ensureInitialized(): void {
    if (this.initialized) return;

    const privateKey =
      process.env.FOUNDRY_WALLET_PRIVATE_KEY ||
      process.env.ADMIN_WALLET_PRIVATE_KEY;

    if (!privateKey) {
      throw new Error('FOUNDRY_WALLET_PRIVATE_KEY (or ADMIN_WALLET_PRIVATE_KEY) must be set to use foundry admin endpoints.');
    }

    const decoded = decodePrivateKey(privateKey);
    this.keypair = Ed25519Keypair.fromSecretKey(decoded);
    this.address = this.keypair.toSuiAddress();
    this.initialized = true;
  }

  getAddress(): string {
    this.ensureInitialized();
    return this.address!;
  }

  getKeypair(): Ed25519Keypair {
    this.ensureInitialized();
    return this.keypair!;
  }
}

let instance: FoundryAdminWalletService | null = null;

export function getAdminWalletService(): FoundryAdminWalletService {
  if (!instance) instance = new FoundryAdminWalletService();
  return instance;
}

