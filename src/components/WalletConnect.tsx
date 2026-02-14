import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { Button } from "@/components/ui/button";

/**
 * Wallet connection component.
 * Uses wagmi's injected connector (MetaMask, etc.)
 * The connected address is used as `user` in the claim request,
 * and the contract verifies msg.sender == user.
 */
export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <code className="mono text-sm text-secondary-foreground">
            {address.slice(0, 6)}...{address.slice(-4)}
          </code>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => disconnect()}
          className="text-muted-foreground hover:text-foreground"
        >
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={() => connect({ connector: injected() })}
      disabled={isPending}
      className="bg-primary text-primary-foreground hover:bg-primary/90"
    >
      {isPending ? "Connecting..." : "Connect Wallet"}
    </Button>
  );
}
