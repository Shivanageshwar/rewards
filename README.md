# Claim Rewards Hub

A Web3 dApp for claiming ETH rewards using EIP-712 signature-based authentication.

## Overview

Claim Rewards Hub is a decentralized application that allows users to securely claim their ETH rewards. The application uses EIP-712 typed data signatures for secure, gasless reward claims.

## Features

- **Wallet Connection**: Connect your Ethereum wallet (MetaMask, etc.)
- **EIP-712 Signatures**: Secure, gasless transaction signing
- **Nonce Protection**: Prevents double-claiming with unique nonces
- **Deadline Enforcement**: Signatures expire after a specified time
- **Transaction Tracking**: Real-time transaction status updates

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Web3**: wagmi + viem
- **Testing**: Vitest

## Getting Started

### Prerequisites

- Node.js 18+
- npm or bun
- An Ethereum wallet (MetaMask recommended)

### Installation

```
bash
# Install dependencies
npm install

# Or with bun
bun install
```

### Development

```
bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```
bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Flow

1. User connects wallet → address used as `user` in claim
2. Mock backend provides (amount, nonce, deadline, signature)
3. Frontend calls `contract.claim(request, signature)`
4. Contract verifies signature, nonce, deadline, and msg.sender

### Security

- Signature is provided by backend (never generated in frontend)
- Contract verifies msg.sender == request.user
- Nonce prevents double-claiming
- Deadline prevents stale signature usage

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/            # shadcn/ui components
│   ├── ClaimCard.tsx  # Main claim component
│   └── WalletConnect.tsx
├── pages/
│   └── Index.tsx      # Main page
├── lib/
│   ├── wagmi-config.ts    # Wagmi configuration
│   ├── claim-abi.ts       # Contract ABI
│   └── mock-claim-data.ts # Mock data
└── hooks/             # Custom React hooks
```

## Configuration

### Contract Address

Update the contract address in `src/lib/claim-abi.ts`:

```
typescript
export const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS";
```

### Network

The app is configured for Sepolia testnet by default. Update the network configuration in `src/lib/wagmi-config.ts` for mainnet or other networks.

## License

MIT
