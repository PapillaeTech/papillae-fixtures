// src/routes.ts — Typed exports and route scoring helpers
import routesData from '../data/routes.json';

export interface RouteHop {
    type: 'bridge' | 'swap' | 'offramp';
    protocol: string;
    fromChain: string;
    toChain: string;
    fromToken: string;
    toToken: string;
    estimatedCostBps: number;
    estimatedLatencyMs: number;
    successRate: number;
}

export interface RouteCandidate {
    id: string;
    corridor: string;
    description: string;
    hops: RouteHop[];
    totalCostBps: number;
    totalLatencyMs: number;
    compositeSuccessRate: number;
    offRampPartner: string;
    payoutMethod: string;
    priority: 'cost' | 'speed' | 'balanced';
    score: number;
    circuitBreakerTripped?: boolean;
    _note?: string;
}

export const routes: RouteCandidate[] = routesData.routes as RouteCandidate[];

export function getRoutesByCorridor(corridor: string): RouteCandidate[] {
    return routes.filter(r => r.corridor === corridor);
}

export function getActiveRoutes(corridor: string): RouteCandidate[] {
    return routes.filter(r => r.corridor === corridor && !r.circuitBreakerTripped);
}

export function getCircuitBrokenRoutes(): RouteCandidate[] {
    return routes.filter(r => r.circuitBreakerTripped === true);
}

export function getBestRoute(corridor: string, priority: 'cost' | 'speed' | 'balanced'): RouteCandidate | undefined {
    return getActiveRoutes(corridor)
        .filter(r => r.priority === priority || priority === 'balanced')
        .sort((a, b) => b.score - a.score)[0];
}
