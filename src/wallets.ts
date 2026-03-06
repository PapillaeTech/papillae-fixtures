// src/wallets.ts — Typed exports for wallets fixture data
import walletsData from '../data/wallets.json';

export type Chain = 'ethereum' | 'polygon' | 'solana' | 'base' | 'arbitrum';

export interface Wallet {
    id: string;
    chain: Chain;
    address: string;
    label: string;
    accountId: string | null;
    balance: Record<string, string>;
    isActive: boolean;
    isFlagged: boolean;
    flagReason?: string;
    chainalysisScore?: number;
    sanctionsListMatch?: string;
    createdAt: string;
}

export const wallets: Wallet[] = walletsData.wallets as Wallet[];

export function getWalletsByChain(chain: Chain): Wallet[] {
    return wallets.filter(w => w.chain === chain);
}

export function getWalletsByAccount(accountId: string): Wallet[] {
    return wallets.filter(w => w.accountId === accountId);
}

export function getFlaggedWallets(): Wallet[] {
    return wallets.filter(w => w.isFlagged);
}

export function getSanctionedWallets(): Wallet[] {
    return wallets.filter(w => w.sanctionsListMatch);
}
