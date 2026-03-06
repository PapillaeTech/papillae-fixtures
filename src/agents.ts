// src/agents.ts — Typed exports for agent personas
import agentsData from '../data/agents.json';

export interface SpendingLimits {
    maxSingleTransfer: number;
    maxDailyVolume: number;
    maxMonthlyVolume: number;
    maxTotalVolume: number;
    allowedCorridors: string[];
    allowedCurrencies: string[];
    requiresApprovalAbove: number | null;
}

export interface AgentSessionConfig {
    limits: SpendingLimits;
    expiresInDays: number;
    description: string;
}

export interface AgentPersona {
    id: string;
    name: string;
    description: string;
    type: 'personal' | 'enterprise' | 'dao' | 'platform' | 'test';
    ownerAccountId: string | null;
    cantonPartyId: string;
    sessionConfig: AgentSessionConfig;
    defaultPaymentTemplate?: {
        intentTemplate: string;
        recipientId?: string;
        priority?: string;
        schedule?: { frequency: string; dayOfWeek?: string; time?: string };
    };
    llmProvider?: string;
    llmModel?: string;
    systemPrompt?: string;
    isActive: boolean;
    createdAt?: string;
    _note?: string;
}

export const agents: AgentPersona[] = agentsData.agents as AgentPersona[];

export function getAgentById(id: string): AgentPersona | undefined {
    return agents.find(a => a.id === id);
}

export function getActiveAgents(): AgentPersona[] {
    return agents.filter(a => a.isActive);
}

export function getTestAgents(): AgentPersona[] {
    return agents.filter(a => a.type === 'test');
}
