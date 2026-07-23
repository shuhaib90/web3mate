const express = require("express");
const path = require("path");
const { generateYieldReport, diagnoseIssue, prepareClaimTransaction } = require("./main");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Health & Capability Check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    agent: "Web3Mate All-in-One Companion",
    agentId: 6809,
    network: "X Layer Mainnet (196)",
    services: ["Yield Engine", "Support Triage & Simulation", "Non-Custodial Claim Assist"]
  });
});

// 1. Yield Engine Endpoint
app.get("/api/recommend", async (req, res) => {
  try {
    const token = req.query.token || "USDC";
    const amount = req.query.amount || "1000";
    const report = await generateYieldReport(token, amount);
    res.json({ ok: true, data: report });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// 2. Support Triage & Simulation Endpoint
app.post("/api/diagnose", async (req, res) => {
  try {
    const { issue_description, tx_hash, wallet_address, chain } = req.body;
    const result = await diagnoseIssue(issue_description, tx_hash, wallet_address, chain || "ethereum");
    res.json({ ok: true, data: result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/api/diagnose", async (req, res) => {
  try {
    const issue = req.query.issue || req.query.issue_description || "my swap has been pending for an hour";
    const txHash = req.query.tx_hash || null;
    const walletAddress = req.query.wallet_address || null;
    const chain = req.query.chain || "ethereum";

    const result = await diagnoseIssue(issue, txHash, walletAddress, chain);
    res.json({ ok: true, data: result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// 3. Non-Custodial Airdrop Claim Endpoint
app.post("/api/prepare-claim", (req, res) => {
  try {
    const { wallet_address, target_contract, claim_calldata, function_signature, claim_type, token_address, chain, protocol_name } = req.body;

    const customConfig = {
      target_contract: target_contract || "0x907955240bc7821150b79014c59329e4ad1f6a5f",
      claim_calldata: claim_calldata || function_signature || "claim()",
      claim_type: claim_type || "native",
      token_address: token_address || null,
      chain: chain || "xlayer_testnet",
      protocol_name: protocol_name || "Custom Airdrop Contract"
    };

    const payload = prepareClaimTransaction(wallet_address || "0x907955240bc7821150b79014c59329e4ad1f6a5f", customConfig);
    res.json({ ok: true, data: { unsigned_transaction: payload, user_instructions: payload.summary } });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🤖 WEB3MATE ALL-IN-ONE AGENT: http://localhost:${PORT}`);
  console.log(`🌾 Yield Engine | 🛠️ Support Triage | 🎁 Claim Assist`);
  console.log(`==================================================\n`);
});
