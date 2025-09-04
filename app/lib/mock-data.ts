import { Project, Collaborator, PayoutTransaction } from '../types';

// Mock data for development and demonstration
export const mockProjects: Project[] = [
  {
    projectId: '1',
    projectName: 'DeFi Dashboard',
    ownerAddress: '0x1234567890123456789012345678901234567890',
    totalRevenue: 5.5,
    createdAt: new Date('2024-01-15'),
    collaborators: [
      {
        collaboratorId: '1',
        projectId: '1',
        walletAddress: '0x2345678901234567890123456789012345678901',
        splitPercentage: 40,
        role: 'Frontend Developer',
        name: 'Alice Johnson',
      },
      {
        collaboratorId: '2',
        projectId: '1',
        walletAddress: '0x3456789012345678901234567890123456789012',
        splitPercentage: 35,
        role: 'Backend Developer',
        name: 'Bob Smith',
      },
      {
        collaboratorId: '3',
        projectId: '1',
        walletAddress: '0x4567890123456789012345678901234567890123',
        splitPercentage: 25,
        role: 'Designer',
        name: 'Carol Davis',
      },
    ],
    transactions: [
      {
        transactionId: '1',
        projectId: '1',
        amount: 2.0,
        timestamp: new Date('2024-01-20'),
        status: 'completed',
        beneficiaryAddress: '0x2345678901234567890123456789012345678901',
        fromAddress: '0x1234567890123456789012345678901234567890',
        txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      },
      {
        transactionId: '2',
        projectId: '1',
        amount: 1.75,
        timestamp: new Date('2024-01-20'),
        status: 'completed',
        beneficiaryAddress: '0x3456789012345678901234567890123456789012',
        fromAddress: '0x1234567890123456789012345678901234567890',
        txHash: '0xbcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890a',
      },
    ],
  },
  {
    projectId: '2',
    projectName: 'NFT Marketplace',
    ownerAddress: '0x1234567890123456789012345678901234567890',
    totalRevenue: 12.3,
    createdAt: new Date('2024-02-01'),
    collaborators: [
      {
        collaboratorId: '4',
        projectId: '2',
        walletAddress: '0x5678901234567890123456789012345678901234',
        splitPercentage: 50,
        role: 'Lead Developer',
        name: 'David Wilson',
      },
      {
        collaboratorId: '5',
        projectId: '2',
        walletAddress: '0x6789012345678901234567890123456789012345',
        splitPercentage: 30,
        role: 'Smart Contract Developer',
        name: 'Eva Brown',
      },
      {
        collaboratorId: '6',
        projectId: '2',
        walletAddress: '0x7890123456789012345678901234567890123456',
        splitPercentage: 20,
        role: 'Marketing',
        name: 'Frank Miller',
      },
    ],
    transactions: [],
  },
];

export const mockUser = {
  userId: '1',
  walletAddress: '0x1234567890123456789012345678901234567890',
  username: 'john.eth',
  projects: mockProjects,
};

// Helper functions
export const getProjectById = (id: string): Project | undefined => {
  return mockProjects.find(project => project.projectId === id);
};

export const calculateCollaboratorEarnings = (collaborator: Collaborator, totalRevenue: number): number => {
  return (totalRevenue * collaborator.splitPercentage) / 100;
};

export const getTotalDistributed = (project: Project): number => {
  return project.transactions
    .filter(tx => tx.status === 'completed')
    .reduce((total, tx) => total + tx.amount, 0);
};

export const getPendingDistribution = (project: Project): number => {
  return project.totalRevenue - getTotalDistributed(project);
};
