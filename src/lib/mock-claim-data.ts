/**
 * Mock off-chain claim data.
 * In production, this would be fetched from a backend API
 * that generates EIP-712 typed signatures using an authorized signer key.
 *
 * Security model mapping:
 * - `user`: must match msg.sender (contract enforces this)
 * - `amount`: the ETH reward in wei (verified via signature)
 * - `nonce`: prevents replay attacks (contract tracks used nonces)
 * - `deadline`: unix timestamp after which the claim expires
 * - `signature`: EIP-712 typed structured signature from authorized signer
 */

export interface ClaimData {
  user: string;
  amount: string; // in wei
  nonce: string;
  deadline: string; // unix timestamp
  signature: string;
}

/**
 * Simulates fetching claim data from backend.
 * The signature was pre-computed off-chain by the authorized signer.
 */
export function getMockClaimData(userAddress: string): ClaimData {
  // 30 minutes from now
  const deadline = Math.floor(Date.now() / 1000) + 1800;

  return {
    user: userAddress,
    amount: "500000000000000000", // 0.5 ETH
    nonce: "1",
    deadline: deadline.toString(),
    // Mock signature - in production this comes from the backend signer
    signature:
      "0x" + "ab".repeat(32) + "cd".repeat(32) + "1b",
  };
}

/**
 * Format wei to ETH for display
 */
export function formatEth(wei: string): string {
  const eth = Number(wei) / 1e18;
  return eth.toFixed(4);
}
