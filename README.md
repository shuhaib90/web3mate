# 🤖 Web3Mate — All-in-One Flagship Web3 Agent Companion

> **OKX.AI Agent Identity `#6809` on X Layer Mainnet**  
> *The ultimate unified Web3 agent companion: Yield Engine + Web3 Support Triage Agent (with eth_call simulations) + Non-Custodial Airdrop Builder.*

---

## 🌟 3 Core Capabilities in 1 Unified Agent

1. 🌾 **DeFi Yield Engine (YieldCompass)**:
   * Multi-chain gas-optimized APY calculator (deducting L1 gas overhead).
   * Smart money whale accumulation signals.
   * Automated token security rug audits.

2. 🛠️ **Web3 Support Triage Agent (Fix It)**:
   * Diagnoses stuck transactions, failed DEX swaps, wrong network errors, and unrecoverable sends.
   * **Section 4b Read-Only Simulation Engine**: Verifies fixes via `eth_call` and gas price analysis before recommending them to the user.
   * Strict security refusals for private keys / seed phrases.

3. 🎁 **Non-Custodial Airdrop Builder (ClaimAssist)**:
   * Atomic 97% / 3% fee split contract (`ClaimAssist.sol`) on X Layer.
   * Generates unsigned transaction payloads `{ to, data, value: "0", chainId: 1952 }` for owner wallet signing in OKX Wallet.

---

## 💻 Local Testing & Setup

```bash
# Install dependencies
npm install

# Run automated unified test suite
npm test

# Start unified web server & UI
npm start
```
Open [http://localhost:3000](http://localhost:3000) to access the Web3Mate 3D Web Terminal.
