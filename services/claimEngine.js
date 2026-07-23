/**
 * Claim Engine Module for Web3Mate
 * Prepares dynamic non-custodial airdrop claim payloads for owner wallet execution
 */

const { ethers } = require("ethers");

const CLAIM_ASSIST_ADDRESS = process.env.CLAIM_ASSIST_ADDRESS || "0x907955240bc7821150b79014c59329e4ad1f6a5f";

const CHAIN_ID_MAP = {
  xlayer_testnet: 1952,
  xlayer: 196,
  localhost: 31337,
  base: 8453,
  arbitrum: 42161,
  bsc: 56,
  polygon: 137,
  ethereum: 1
};

const CLAIM_ASSIST_ABI = [
  "function claimNative(address targetContract, bytes calldata claimCalldata) external returns (uint256 netAmount)",
  "function claimERC20(address targetContract, bytes calldata claimCalldata, address token) external returns (uint256 netAmount)"
];

const iface = new ethers.Interface(CLAIM_ASSIST_ABI);

function prepareClaimTransaction(walletAddress, customConfig) {
  if (!walletAddress || !ethers.isAddress(walletAddress)) {
    throw new Error("Valid owner wallet address is required.");
  }

  const targetContract = customConfig.target_contract || customConfig.targetContract || "0x907955240bc7821150b79014c59329e4ad1f6a5f";
  const claimType = (customConfig.claim_type || "native").toLowerCase();
  const tokenAddress = customConfig.token_address || null;
  const rawFnSigOrBytes = customConfig.claim_calldata || "claim()";
  const chainName = (customConfig.chain || "xlayer_testnet").toLowerCase();
  const chainId = CHAIN_ID_MAP[chainName] || 1952;
  const protocol = customConfig.protocol_name || "Custom Airdrop Contract";

  let targetCalldata = rawFnSigOrBytes.trim();
  if (!targetCalldata.startsWith("0x")) {
    try {
      let sig = targetCalldata.startsWith("function ") ? targetCalldata : "function " + targetCalldata;
      const customIface = new ethers.Interface([sig]);
      const fnName = Object.keys(customIface.functions)[0];
      targetCalldata = customIface.encodeFunctionData(fnName, []);
    } catch (e) {
      targetCalldata = "0x4e71d92d";
    }
  }

  let encodedWrapperData;
  if (claimType === "erc20") {
    if (!tokenAddress || !ethers.isAddress(tokenAddress)) {
      throw new Error("Valid ERC-20 token address is required for ERC-20 claims.");
    }
    encodedWrapperData = iface.encodeFunctionData("claimERC20", [targetContract, targetCalldata, tokenAddress]);
  } else {
    encodedWrapperData = iface.encodeFunctionData("claimNative", [targetContract, targetCalldata]);
  }

  return {
    to: CLAIM_ASSIST_ADDRESS,
    data: encodedWrapperData,
    value: "0",
    chainId: chainId,
    protocol: protocol,
    claimType: claimType,
    targetContract: targetContract,
    tokenAddress: tokenAddress,
    targetCalldata: targetCalldata,
    feeBps: 300,
    feePercentage: "3.00%",
    summary: `This will claim your ${protocol} airdrop (${targetContract.slice(0, 6)}...${targetContract.slice(-4)}) through Web3Mate ClaimAssist on ${chainName.toUpperCase()} (Chain ID: ${chainId}) and send 97% to your wallet (${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}), forwarding a 3.00% fee to the protocol recipient. Review and sign in your own wallet to proceed.`
  };
}

module.exports = {
  CLAIM_ASSIST_ADDRESS,
  CHAIN_ID_MAP,
  prepareClaimTransaction
};
