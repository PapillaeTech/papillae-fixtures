// src/canton-seed.ts
// Run: npx ts-node src/canton-seed.ts
// Seeds Canton DevNet with test parties and contracts from fixture data

import accountsData from '../data/accounts.json';
import agentsData from '../data/agents.json';
import corridorsData from '../data/corridors.json';
import partnersData from '../data/partners.json';

interface PartyAllocationResult {
    party: string;
    displayName: string;
}

async function allocateParty(ledgerUrl: string, token: string, displayName: string): Promise<string> {
    const response = await fetch(`${ledgerUrl}/v1/parties/allocate`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            displayName,
            identifierHint: displayName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        }),
    });

    if (!response.ok) {
        throw new Error(`Failed to allocate party ${displayName}: ${response.statusText}`);
    }

    const data = await response.json() as { result: PartyAllocationResult };
    return data.result.party;
}

async function seedCanton() {
    const ledgerUrl = process.env.CANTON_LEDGER_URL;
    const adminToken = process.env.CANTON_ADMIN_TOKEN;

    if (!ledgerUrl || !adminToken) {
        console.error('❌ Missing required env vars: CANTON_LEDGER_URL, CANTON_ADMIN_TOKEN');
        process.exit(1);
    }

    console.log('🌱 Seeding Canton DevNet...');
    console.log(`   Ledger URL: ${ledgerUrl}`);

    // 1. Allocate Canton parties for orchestrator and off-ramp partners
    console.log('\n📦 Creating infrastructure parties...');
    const orchestratorParty = await allocateParty(ledgerUrl, adminToken, 'Papillae-Orchestrator');
    console.log(`   ✅ Orchestrator: ${orchestratorParty}`);

    const partnerParties: Record<string, string> = {};
    for (const partner of partnersData.partners) {
        partnerParties[partner.id] = await allocateParty(ledgerUrl, adminToken, `OffRamp-${partner.name}`);
        console.log(`   ✅ ${partner.name}: ${partnerParties[partner.id]}`);
    }

    // 2. Create parties for test accounts (first 10)
    console.log('\n👤 Creating user parties...');
    const userParties: Record<string, string> = {};
    for (const account of accountsData.accounts.slice(0, 10)) {
        userParties[account.id] = await allocateParty(ledgerUrl, adminToken, `User-${account.id}`);
        console.log(`   ✅ ${account.fullName}: ${userParties[account.id]}`);
    }

    // 3. Create parties for AI agents
    console.log('\n🤖 Creating agent parties...');
    const agentParties: Record<string, string> = {};
    for (const agent of agentsData.agents) {
        agentParties[agent.id] = await allocateParty(ledgerUrl, adminToken, `Agent-${agent.id}`);
        console.log(`   ✅ ${agent.name}: ${agentParties[agent.id]}`);
    }

    // 4. Summary
    console.log('\n✅ Canton DevNet seeded successfully!');
    console.log(`   Infrastructure parties: ${Object.keys(partnerParties).length + 1}`);
    console.log(`   User parties: ${Object.keys(userParties).length}`);
    console.log(`   Agent parties: ${Object.keys(agentParties).length}`);
    console.log('\n📋 Party Registry:');
    console.log(JSON.stringify({
        orchestrator: orchestratorParty,
        partners: partnerParties,
        users: userParties,
        agents: agentParties,
    }, null, 2));
}

seedCanton().catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
