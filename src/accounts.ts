// src/accounts.ts — Typed exports for accounts fixture data
import accountsData from '../data/accounts.json';

export interface Account {
    id: string;
    email: string;
    fullName: string;
    dateOfBirth: string;
    nationality: string;
    residenceCountry: string;
    residenceState: string;
    kycTier: 'basic' | 'standard' | 'enhanced';
    kycStatus: 'verified' | 'pending' | 'rejected';
    kycVerifiedAt: string;
    kycProvider: string;
    kycSessionId: string;
    primaryWalletAddress: string;
    preferredCorridor: string;
    createdAt: string;
    totalTransfers: number;
    totalVolume: number;
    riskTier: 'low' | 'medium' | 'high';
    _note?: string;
}

export const accounts: Account[] = accountsData.accounts as Account[];

export function getAccountById(id: string): Account | undefined {
    return accounts.find(a => a.id === id);
}

export function getAccountsByRiskTier(tier: 'low' | 'medium' | 'high'): Account[] {
    return accounts.filter(a => a.riskTier === tier);
}

export function getAccountsByCorridor(corridor: string): Account[] {
    return accounts.filter(a => a.preferredCorridor === corridor);
}

export function getFlaggedAccounts(): Account[] {
    return accounts.filter(a => a.id.startsWith('acc_aml'));
}
