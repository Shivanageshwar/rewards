/**
 * ABI for the reward claim smart contract.
 *
 * The claim function accepts:
 * - A ClaimRequest tuple: (address user, uint256 amount, uint256 nonce, uint256 deadline)
 * - A bytes signature: EIP-712 typed signature from authorized signer
 *
 * Contract verification steps:
 * 1. Recovers signer from EIP-712 hash + signature
 * 2. Checks signer is authorized (whitelisted)
 * 3. Checks nonce hasn't been used (prevents replay)
 * 4. Checks block.timestamp <= deadline (prevents stale claims)
 * 5. Checks msg.sender == user (prevents front-running)
 * 6. Transfers `amount` ETH to user
 */
export const CLAIM_ABI = [
  {
    name: "claim",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      {
        name: "request",
        type: "tuple",
        components: [
          { name: "user", type: "address" },
          { name: "amount", type: "uint256" },
          { name: "nonce", type: "uint256" },
          { name: "deadline", type: "uint256" },
        ],
      },
      { name: "signature", type: "bytes" },
    ],
    outputs: [],
  },
] as const;

// Demo contract address (replace with actual deployment)
export const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000" as `0x${string}`;
