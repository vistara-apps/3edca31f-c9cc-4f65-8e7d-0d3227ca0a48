'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/app/components/layout/Sidebar';
import { Header } from '@/app/components/layout/Header';
import { FundSplitterForm } from '@/app/components/FundSplitterForm';
import { SplitRule } from '@/app/lib/types';
import { generateId } from '@/app/lib/utils';

export default function NewProjectPage() {
  const router = useRouter();

  const handleSubmit = (projectName: string, splitRules: SplitRule[]) => {
    // In a real app, this would call an API
    console.log('Creating project:', { projectName, splitRules });
    
    // Simulate project creation
    const newProject = {
      projectId: generateId(),
      projectName,
      ownerAddress: '0x742D35Cc60C23e8d8b7FEb5A5dE2B4C95dE7b3F4', // Mock user address
      totalRevenue: 0,
      createdAt: new Date(),
      collaborators: splitRules.map(rule => ({
        collaboratorId: generateId(),
        projectId: generateId(),
        walletAddress: rule.address,
        splitPercentage: rule.percentage,
        role: rule.role,
        name: rule.name
      })),
      transactions: []
    };
    
    // Redirect to projects page
    router.push('/projects');
  };

  const handleCancel = () => {
    router.push('/projects');
  };

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar />
      
      <div className="flex-1">
        <Header title="Create New Project" subtitle="Set up revenue splitting for your project" />
        
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            <FundSplitterForm
              variant="newProject"
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
