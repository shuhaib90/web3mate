/**
 * Web3Mate — All-in-One Flagship Web3 Agent Companion (OKX Agent #6809)
 * Integrates:
 *  1. Yield Engine (YieldCompass)
 *  2. Support Triage & Simulation Engine (Fix It)
 *  3. Non-Custodial Airdrop Builder (ClaimAssist)
 */

const { generateYieldReport } = require("./services/yieldEngine");
const { diagnoseIssue } = require("./services/triageEngine");
const { prepareClaimTransaction } = require("./services/claimEngine");

async function runWeb3Mate(action, params = {}) {
  const act = (action || "recommend").toLowerCase();

  if (act === "recommend" || act === "yield") {
    return await generateYieldReport(params.token || "USDC", params.amount || "1000");
  }

  if (act === "diagnose" || act === "triage" || act === "fix") {
    return await diagnoseIssue(params.issue_description || params.issue, params.tx_hash, params.wallet_address, params.chain || "ethereum");
  }

  if (act === "claim" || act === "prepare-claim") {
    return prepareClaimTransaction(params.wallet_address || "0x907955240bc7821150b79014c59329e4ad1f6a5f", params);
  }

  return {
    ok: true,
    agent: "Web3Mate All-in-One Companion",
    agentId: 6809,
    capabilities: ["Yield Engine", "Support Triage", "Non-Custodial Claim Assist"]
  };
}

module.exports = {
  runWeb3Mate,
  generateYieldReport,
  diagnoseIssue,
  prepareClaimTransaction
};

if (require.main === module) {
  runWeb3Mate("yield", { token: "USDC", amount: "1000" })
    .then(res => console.log(JSON.stringify(res, null, 2)));
}
