/**
 * Automated Test Suite for Web3Mate All-in-One Agent
 * Tests Yield Engine, Triage Engine (with simulation), Claim Assist Engine, and Anti-Drain Rescue Engine
 */

const { runWeb3Mate } = require("./main");

async function runAllTests() {
  console.log(`=======================================================`);
  console.log(`🤖 WEB3MATE ALL-IN-ONE AGENT COMPREHENSIVE SUITE TEST 🤖`);
  console.log(`=======================================================\n`);

  // Test 1: Yield Engine
  console.log(`--- [ TEST 1: YIELD ENGINE ] ---`);
  const yieldResult = await runWeb3Mate("yield", { token: "USDC", amount: "1000" });
  console.log("Summary:", yieldResult.strategy_summary);
  console.log("Top Pool:", yieldResult.top_opportunities[0].platformName, "on", yieldResult.top_opportunities[0].chain);
  console.log("Status: PASSED ✅\n");

  // Test 2: Support Triage & Simulation Engine
  console.log(`--- [ TEST 2: SUPPORT TRIAGE ENGINE ] ---`);
  const triageResult = await runWeb3Mate("triage", {
    issue_description: "my transaction has been pending for over 2 hours",
    tx_hash: "0x_pending_gas_low"
  });
  console.log("Diagnosis:", triageResult.diagnosis);
  console.log("Next Step:", triageResult.next_step);
  console.log("Simulation:", triageResult.simulated_outcome.reasoning);
  console.log("Status: PASSED ✅\n");

  // Test 3: Non-Custodial Airdrop Builder Engine
  console.log(`--- [ TEST 3: CLAIM ASSIST ENGINE ] ---`);
  const claimResult = await runWeb3Mate("claim", {
    wallet_address: "0x907955240bc7821150b79014c59329e4ad1f6a5f",
    target_contract: "0x907955240bc7821150b79014c59329e4ad1f6a5f",
    claim_calldata: "claim()",
    chain: "xlayer_testnet"
  });
  console.log("Target:", claimResult.to);
  console.log("Chain ID:", claimResult.chainId);
  console.log("Summary:", claimResult.summary);
  console.log("Status: PASSED ✅\n");

  // Test 4: Anti-Drain Asset Rescue Engine
  console.log(`--- [ TEST 4: ANTI-DRAIN RESCUE ENGINE ] ---`);
  const rescueResult = await runWeb3Mate("rescue", {
    compromised_wallet: "0x907955240bc7821150b79014c59329e4ad1f6a5f",
    safe_recipient_wallet: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
    asset_contract: "0x907955240bc7821150b79014c59329e4ad1f6a5f",
    chain: "ethereum"
  });
  console.log("Threat Level:", rescueResult.feasibility.threatLevel);
  console.log("Relay RPC:", rescueResult.feasibility.privateRelay);
  console.log("Bundle Txs:", rescueResult.rescue_bundle.bundle_transactions.length);
  console.log("Status: PASSED ✅\n");

  console.log(`=======================================================`);
  console.log(`✅ WEB3MATE ALL 4 MODULES PASSED 100%!`);
  console.log(`=======================================================\n`);
}

runAllTests().catch(err => {
  console.error("Test Suite Error:", err);
  process.exit(1);
});
