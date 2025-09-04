export interface User {
  userId: string;
  walletAddress: string;
  username: string;
}

export interface Project {
  projectId: string;
  projectName: string;
  ownerAddress: string;
  totalRevenue: number;
  createdAt: Date;
  collaborators: Collaborator[];
  transactions: PayoutTransaction[];
}

export interface Collaborator {
  collaboratorId: string;
  projectId: string;
  walletAddress: string;
  splitPercentage: number;
  role: string;
  name: string;
}

export interface PayoutTransaction {
  transactionId: string;
  projectId: string;
  amount: number;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  beneficiaryAddress: string;
  fromAddress: string;
  txHash?: string;
}

export interface SplitRule {
  address: string;
  percentage: number;
  name: string;
  role: string;
}
