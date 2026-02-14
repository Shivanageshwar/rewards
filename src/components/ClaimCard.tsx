import { useState, useMemo } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { getMockClaimData, formatEth, type ClaimData } from "@/lib/mock-claim-data";
import { CLAIM_ABI, CONTRACT_ADDRESS } from "@/lib/claim-abi";
import { Button } from "@/components/ui/button";

/**
 * Main claim card component.
 *
 * Flow:
 * 1. Fetches mock claim data (simulates backend API)
 * 2. Displays claimable amount and deadline
 * 3. On "Claim", calls contract.claim(request, signature)
 * 4. Shows tx hash and confirmation status
 *
 * Security notes:
 * - Signature is provided by backend (never generated in frontend)
 * - Contract verifies msg.sender == request.user
 * - Nonce prevents double-claiming
 * - Deadline prevents stale signature usage
 */
export function ClaimCard() {
  const { address, isConnected } = useAccount();
  const [claimError, setClaimError] = useState<string | null>(null);

  // Simulate fetching claim data from backend
  const claimData: ClaimData | null = useMemo(() => {
    if (!address) return null;
    return getMockClaimData(address);
  }, [address]);

  // Contract write hook
  const {
    writeContract,
    data: txHash,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  // Wait for transaction confirmation
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash: txHash });

  const handleClaim = () => {
    if (!claimData || !address) return;
    setClaimError(null);

    try {
      /**
       * Calls the smart contract's claim() function.
       * The tuple (user, amount, nonce, deadline) + signature
       * are passed exactly as the contract expects.
       */
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: CLAIM_ABI,
        functionName: "claim",
        args: [
          {
            user: claimData.user as `0x${string}`,
            amount: BigInt(claimData.amount),
            nonce: BigInt(claimData.nonce),
            deadline: BigInt(claimData.deadline),
          },
          claimData.signature as `0x${string}`,
        ],
        chain: undefined as any,
        account: address,
      });
    } catch (err: any) {
      setClaimError(err?.message || "Transaction failed");
    }
  };

  if (!isConnected || !claimData) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center glow-sm">
        <div className="mb-2 text-lg text-muted-foreground">
          Connect your wallet to view your claim
        </div>
        <p className="text-sm text-muted-foreground/60">
          EIP-712 signature-based reward claim
        </p>
      </div>
    );
  }

  const deadlineDate = new Date(Number(claimData.deadline) * 1000);
  const isExpired = deadlineDate < new Date();
  const error = writeError?.message || claimError;

  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 glow-sm">
      {/* Header */}
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Reward Claim
      </h2>

      {/* Claim details */}
      <div className="space-y-4 mb-6">
        {/* Wallet */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Wallet</span>
          <code className="mono text-sm text-foreground">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </code>
        </div>

        {/* Amount */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Claimable</span>
          <span className="text-2xl font-bold text-gradient">
            {formatEth(claimData.amount)} ETH
          </span>
        </div>

        {/* Deadline */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Deadline</span>
          <span
            className={`text-sm ${isExpired ? "text-destructive" : "text-foreground"}`}
          >
            {deadlineDate.toLocaleString()}
          </span>
        </div>

        {/* Nonce - shows replay protection */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Nonce</span>
          <code className="mono text-sm text-muted-foreground">
            #{claimData.nonce}
          </code>
        </div>
      </div>

      {/* Separator */}
      <div className="h-px bg-border mb-6" />

      {/* Action */}
      {isConfirmed ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">Claim Successful!</span>
          </div>
          {txHash && (
            <div className="rounded-lg bg-muted p-3">
              <span className="text-xs text-muted-foreground">Tx Hash</span>
              <code className="mono block mt-1 text-xs text-foreground break-all">
                {txHash}
              </code>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <Button
            onClick={handleClaim}
            disabled={isWritePending || isConfirming || isExpired}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium h-12 text-base"
          >
            {isWritePending
              ? "Confirm in Wallet..."
              : isConfirming
                ? "Confirming..."
                : isExpired
                  ? "Claim Expired"
                  : "Claim Reward"}
          </Button>

          {/* Pending tx hash */}
          {txHash && isConfirming && (
            <div className="rounded-lg bg-muted p-3">
              <span className="text-xs text-muted-foreground">Pending Tx</span>
              <code className="mono block mt-1 text-xs text-foreground break-all">
                {txHash}
              </code>
            </div>
          )}

          {/* Error display */}
          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
              <p className="text-sm text-destructive">
                {error.length > 120 ? error.slice(0, 120) + "..." : error}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Security info */}
      <p className="mt-6 text-xs text-muted-foreground/50 text-center">
        Verified via EIP-712 signature · Nonce #{claimData.nonce} · One-time claim
      </p>
    </div>
  );
}
