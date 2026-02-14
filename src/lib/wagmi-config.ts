import { http, createConfig } from 'wagmi';
import { sepolia } from 'wagmi/chains';

/**
 * Wagmi configuration for wallet connection.
 * Uses Sepolia testnet for demo purposes.
 * In production, add WalletConnect projectId and more connectors.
 */
export const config = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
});
