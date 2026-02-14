import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config } from "@/lib/wagmi-config";
import { WalletConnect } from "@/components/WalletConnect";
import { ClaimCard } from "@/components/ClaimCard";

const queryClient = new QueryClient();

/**
 * Main page for the signature-based reward claim dApp.
 *
 * Architecture:
 * - WagmiProvider: manages wallet connection state
 * - WalletConnect: handles injected wallet (MetaMask) connection
 * - ClaimCard: displays claim data and executes contract call
 *
 * The flow mirrors the smart contract's security model:
 * 1. User connects wallet → address used as `user` in claim
 * 2. Mock backend provides (amount, nonce, deadline, signature)
 * 3. Frontend calls contract.claim(request, signature)
 * 4. Contract verifies signature, nonce, deadline, and msg.sender
 */
const Index = () => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="flex min-h-screen flex-col bg-background">
          {/* Header */}
          <header className="flex items-center justify-between border-b border-border px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-primary" />
              <span className="font-semibold text-foreground">ClaimReward</span>
            </div>
            <WalletConnect />
          </header>

          {/* Main */}
          <main className="flex flex-1 items-center justify-center p-6">
            <ClaimCard />
          </main>

          {/* Footer */}
          <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground/40">
            Demo · EIP-712 Signature Claim · Sepolia Testnet
          </footer>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default Index;
