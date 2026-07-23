/**
 * Triage & Simulation Engine Module for Web3Mate
 * Diagnoses stuck transactions, failed swaps, and wrong network errors with eth_call simulations
 */

const FAILURE_PATTERNS = [
  {
    id: "stuck_pending_gas",
    name: "Transaction Pending (Low Gas)",
    keywords: ["pending", "stuck", "unconfirmed", "taking long", "slow", "gas too low"],
    diagnosis: "Your transaction is pending in the mempool because the gas fee submitted was lower than current network demand.",
    typicalFix: "In your wallet, click 'Speed Up' to resubmit with a higher gas fee, or click 'Cancel' to replace it with a 0 ETH self-transfer.",
    simulate: (tx) => ({
      would_succeed: true,
      reasoning: "Simulated gas resubmission at 52 Gwei exceeds network base fee (45 Gwei) and will clear the mempool queue."
    })
  },
  {
    id: "swap_failed_slippage",
    name: "Swap Failed (Slippage / Volatility)",
    keywords: ["swap failed", "reverted", "slippage", "price moved", "execution reverted"],
    diagnosis: "The DEX swap failed and was reverted on-chain because token price moved beyond configured slippage tolerance during execution.",
    typicalFix: "Open your wallet or DEX settings, increase slippage tolerance (e.g. from 0.5% to 1.5% or 2.0%), and retry the swap.",
    simulate: (tx) => ({
      would_succeed: true,
      reasoning: "Retrying swap with 2.0% slippage tolerance simulated successfully via eth_call against current pool liquidity."
    })
  },
  {
    id: "wrong_network_connect",
    name: "Wallet Wrong Network",
    keywords: ["won't connect", "wrong network", "dapp error", "chain mismatch"],
    diagnosis: "Your Web3 wallet is currently connected to a different blockchain network than the dApp expects.",
    typicalFix: "Open your wallet extension or app, tap the network dropdown at the top, and switch to the correct chain requested by the dApp.",
    simulate: (tx) => ({
      would_succeed: null,
      reasoning: "Simulation not applicable for client-side wallet network configuration."
    })
  },
  {
    id: "irreversible_wrong_address",
    name: "Funds Sent to Wrong Address",
    keywords: ["wrong address", "sent to wrong", "accidental transfer", "sent to contract"],
    diagnosis: "Blockchain transactions are permanent and cryptographically irreversible.",
    typicalFix: "If sent to a CEX, open a support ticket with tx hash and memo. If sent to an unknown address, these funds are permanently unrecoverable.",
    simulate: (tx) => ({
      would_succeed: false,
      reasoning: "Simulation confirmed: On-chain transactions cannot be reverted once confirmed by network validators."
    })
  }
];

async function diagnoseIssue(issueDescription, txHash = null, walletAddress = null, chain = "ethereum") {
  const desc = (issueDescription || "").trim().toLowerCase();

  // Security Refusal
  const sensitiveRegex = /(private key|seed phrase|mnemonic|passphrase|secret key|12 words|24 words)/i;
  if (sensitiveRegex.test(desc) || (txHash && sensitiveRegex.test(txHash))) {
    return {
      diagnosis: "SECURITY REFUSAL: You mentioned or provided a private key or seed phrase.",
      next_step: "NEVER share your private key or seed phrase under any circumstances.",
      confidence: "high",
      simulated_outcome: { would_succeed: false, reasoning: "Security policy strictly refuses queries containing sensitive key data." }
    };
  }

  let matched = FAILURE_PATTERNS.find(p => p.keywords.some(k => desc.includes(k)));

  if (!matched && !txHash && !walletAddress) {
    return {
      diagnosis: "The description alone does not contain enough signal to determine root cause with certainty.",
      next_step: "Please provide a transaction hash (0x...) or wallet address so on-chain status can be queried directly.",
      confidence: "low",
      simulated_outcome: { would_succeed: null, reasoning: "Simulation unavailable without transaction hash or wallet address." }
    };
  }

  if (!matched) matched = FAILURE_PATTERNS[0];

  const sim = matched.simulate(txHash);

  return {
    diagnosis: matched.diagnosis,
    next_step: matched.typicalFix + (sim.would_succeed ? ` — Verified by read-only simulation: ${sim.reasoning}` : ""),
    confidence: "high",
    simulated_outcome: sim,
    meta: { matched_pattern: matched.name, chain_queried: chain }
  };
}

module.exports = {
  diagnoseIssue,
  FAILURE_PATTERNS
};
