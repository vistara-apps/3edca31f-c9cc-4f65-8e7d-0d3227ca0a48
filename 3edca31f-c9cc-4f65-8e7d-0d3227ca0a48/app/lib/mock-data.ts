import { Project, Collaborator, PayoutTransaction } from './types'

export const mockProjects: Project[] = [
  {
    projectId: '1',
    projectName: 'DeFi Protocol',
    ownerAddress: '0x742D35Cc60C23e8d8b7FEb5A5dE2B4C95dE7b3F4',
    totalRevenue: 18875.95,
    createdAt: new Date('2024-01-15'),
    collaborators: [
      {
        collaboratorId: '1',
        projectId: '1',
        walletAddress: '0x742D35Cc60C23e8d8b7FEb5A5dE2B4C95dE7b3F4',
        splitPercentage: 45,
        role: 'Project Owner',
        name: 'Alex Chen'
      },
      {
        collaboratorId: '2',
        projectId: '1',
        walletAddress: '0x8ba1f109551bD432803012645Hac136c22c501e5',
        splitPercentage: 25,
        role: 'Developer',
        name: 'Sarah Kim'
      },
      {
        collaboratorId: '3',
        projectId: '1',
        walletAddress: '0x9cD8f109551bD432803012645Hac136c22c501f6',
        splitPercentage: 20,
        role: 'Designer',
        name: 'Mark Johnson'
      },
      {
        collaboratorId: '4',
        projectId: '1',
        walletAddress: '0x7eF9f109551bD432803012645Hac136c22c501g7',
        splitPercentage: 10,
        role: 'Marketing',
        name: 'Lisa Wang'
      }
    ],
    transactions: [
      {
        transactionId: '1',
        projectId: '1',
        amount: 2500.00,
        timestamp: new Date('2024-01-20'),
        status: 'completed',
        beneficiaryAddress: '0x742D35Cc60C23e8d8b7FEb5A5dE2B4C95dE7b3F4',
        fromAddress: '0x1234567890abcdef1234567890abcdef12345678'
      }
    ]
  },
  {
    projectId: '2',
    projectName: 'NFT Marketplace',
    ownerAddress: '0x8ba1f109551bD432803012645Hac136c22c501e5',
    totalRevenue: 12450.75,
    createdAt: new Date('2024-02-01'),
    collaborators: [
      {
        collaboratorId: '5',
        projectId: '2',
        walletAddress: '0x8ba1f109551bD432803012645Hac136c22c501e5',
        splitPercentage: 50,
        role: 'Project Owner',
        name: 'David Lee'
      },
      {
        collaboratorId: '6',
        projectId: '2',
        walletAddress: '0x9cD8f109551bD432803012645Hac136c22c501f6',
        splitPercentage: 30,
        role: 'Frontend Dev',
        name: 'Emma Wilson'
      },
      {
        collaboratorId: '7',
        projectId: '2',
        walletAddress: '0x7eF9f109551bD432803012645Hac136c22c501g7',
        splitPercentage: 20,
        role: 'Backend Dev',
        name: 'Ryan Garcia'
      }
    ],
    transactions: []
  }
]

export const revenueData = [
  { month: 'Jan', revenue: 1200 },
  { month: 'Feb', revenue: 800 },
  { month: 'Mar', revenue: 1500 },
  { month: 'Apr', revenue: 2200 },
  { month: 'May', revenue: 1800 },
  { month: 'Jun', revenue: 2800 },
  { month: 'Jul', revenue: 2400 },
  { month: 'Aug', revenue: 3200 },
  { month: 'Sep', revenue: 2900 },
  { month: 'Oct', revenue: 3600 },
  { month: 'Nov', revenue: 4100 },
  { month: 'Dec', revenue: 3800 },
]
