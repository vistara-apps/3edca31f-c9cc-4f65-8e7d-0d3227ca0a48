# Splitr - Revenue Splitting Base Mini App

Effortlessly split revenue with your collaborators using automated payouts on Base.

## Features

- **Automated Payouts**: Automatically distribute earned revenue to designated creator wallets based on pre-defined split percentages
- **Customizable Split Rules**: Set up flexible revenue sharing percentages for different collaborators or roles within a project
- **Creator Management**: Centralized dashboard to manage creator profiles, wallet addresses, and associated projects
- **Project Lifecycle Tracking**: Monitor revenue generation and distribution per project with full transparency

## Tech Stack

- **Next.js 15+** with App Router
- **OnchainKit** for Base chain integration
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **Wagmi** for wallet connections
- **Viem** for Ethereum interactions

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Add your OnchainKit API key to `.env.local`

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key for Base chain interactions
- `NEXT_PUBLIC_CHAIN_ID`: Chain ID for Base (8453)

## Project Structure

```
app/
├── components/          # Reusable UI components
│   ├── ProjectCard.tsx
│   ├── CollaboratorRow.tsx
│   ├── FundSplitterForm.tsx
│   └── TransactionHistory.tsx
├── lib/                 # Utility functions and mock data
├── types/               # TypeScript type definitions
├── globals.css          # Global styles
├── layout.tsx           # Root layout
├── page.tsx             # Main page component
└── providers.tsx        # Web3 providers setup
```

## Usage

1. **Connect Wallet**: Connect your Base-compatible wallet
2. **Create Project**: Set up a new project with collaborators and split percentages
3. **Add Collaborators**: Define team members, their roles, and revenue split percentages
4. **Process Payouts**: Automatically distribute revenue based on predefined splits
5. **Track History**: Monitor all transactions and revenue distribution

## API Integration Ready

The app is designed to integrate with:
- **Turnkey API**: For wallet management and secure transactions
- **Stripe API**: For fiat on/off-ramps
- **Base Blockchain API**: For transaction monitoring
- **Privy API**: For user authentication

## License

MIT License
