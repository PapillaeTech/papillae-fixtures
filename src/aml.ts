// src/aml.ts — Typed exports and AML lookup helpers
import amlData from '../data/aml-results.json';
import sanctionsData from '../data/sanctions-list.json';

export interface AMLFlag {
    type: string;
    detail: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface AMLResult {
    id: string;
    walletAddress: string;
    accountId: string | null;
    checkType: 'FULL' | 'SANCTIONS_ONLY';
    timestamp: string;
    policyVersion: string;
    amlCheck: {
        result: 'PASS' | 'FAIL' | 'MANUAL_REVIEW' | 'NOT_RUN';
        provider?: string;
        riskScore?: number;
        riskCategory?: string;
        flags?: AMLFlag[];
        reason?: string;
        checkedAt?: string;
    };
    sanctionsCheck: {
        result: 'CLEAR' | 'MATCH' | 'NOT_RUN';
        listsChecked?: string[];
        matchFound?: boolean;
        matchDetails?: {
            list: string;
            entityName: string;
            entityId: string;
            confidence: number;
        };
        checkedAt?: string;
    };
    onChainRisk: {
        provider?: string;
        riskScore?: number;
        riskCategory?: string;
        exposures?: Array<{ category: string; percentage: number }>;
        result?: string;
        checkedAt?: string;
    };
    kycCheck: {
        result: 'VERIFIED' | 'NOT_RUN';
        tier?: string;
        provider?: string;
        sessionId?: string;
        checkedAt?: string;
    };
    travelRule: {
        required: boolean;
        threshold?: number;
        transferAmount?: number;
        reason?: string;
    };
    finalDecision: 'ALLOW' | 'DENY' | 'MANUAL_REVIEW';
    denyReason?: string;
    reviewReason?: string;
    proofHash?: string;
    proofStorageRef?: string;
}

export interface SanctionedAddress {
    address: string;
    chain: string;
    list: string;
    entityName: string;
    entityId: string;
    addedAt: string;
}

export const amlResults: AMLResult[] = amlData.amlResults as AMLResult[];
export const sanctionsList: SanctionedAddress[] = sanctionsData.sanctionsList as SanctionedAddress[];

export function lookupAML(walletAddress: string): AMLResult | undefined {
    return amlResults.find(r => r.walletAddress.toLowerCase() === walletAddress.toLowerCase());
}

export function isSanctioned(address: string): boolean {
    const lower = address.toLowerCase();
    return sanctionsList.some(s => s.address.toLowerCase() === lower) ||
        address.toUpperCase().includes('SANCTIONED');
}

export function getDeniedResults(): AMLResult[] {
    return amlResults.filter(r => r.finalDecision === 'DENY');
}

export function getManualReviewResults(): AMLResult[] {
    return amlResults.filter(r => r.finalDecision === 'MANUAL_REVIEW');
}
