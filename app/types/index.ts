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

export interface User {
  userId: string;
  walletAddress: string;
  username: string;
  projects: Project[];
}

export interface CreateProjectData {
  projectName: string;
  collaborators: Omit<Collaborator, 'collaboratorId' | 'projectId'>[];
}

export interface PayoutRequest {
  projectId: string;
  amount: number;
}
