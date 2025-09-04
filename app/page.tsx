'use client';

import { useState } from 'react';
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet';
import { Identity, Name, Avatar } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';
import { ProjectCard } from './components/ProjectCard';
import { FundSplitterForm } from './components/FundSplitterForm';
import { TransactionHistory } from './components/TransactionHistory';
import { CollaboratorRow } from './components/CollaboratorRow';
import { mockProjects, getProjectById, getPendingDistribution } from './lib/mock-data';
import { CreateProjectData, Project } from './types';

type View = 'dashboard' | 'create-project' | 'project-detail';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState(mockProjects);

  const handleCreateProject = (data: CreateProjectData) => {
    const newProject: Project = {
      projectId: Date.now().toString(),
      projectName: data.projectName,
      ownerAddress: address || '',
      totalRevenue: 0,
      createdAt: new Date(),
      collaborators: data.collaborators.map((c, index) => ({
        ...c,
        collaboratorId: `${Date.now()}-${index}`,
        projectId: Date.now().toString(),
      })),
      transactions: [],
    };
    
    setProjects([...projects, newProject]);
    setCurrentView('dashboard');
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('project-detail');
  };

  const handlePayout = async (projectId: string) => {
    // Mock payout functionality
    alert('Payout functionality would be implemented with Turnkey API integration');
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Splitr</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            Effortlessly split revenue with your collaborators using automated payouts on Base.
          </p>
          <ConnectWallet>
            <Avatar className="h-6 w-6" />
            <Name />
          </ConnectWallet>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Splitr</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Wallet>
                <ConnectWallet>
                  <Avatar className="h-6 w-6" />
                  <Name />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                currentView === 'dashboard'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentView('create-project')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                currentView === 'create-project'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Create Project
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'dashboard' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Projects</h2>
                <p className="text-gray-600">Manage and track your collaborative projects</p>
              </div>
              <button
                onClick={() => setCurrentView('create-project')}
                className="btn-primary"
              >
                Create New Project
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
                <p className="text-gray-600 mb-4">Create your first project to start splitting revenue with collaborators.</p>
                <button
                  onClick={() => setCurrentView('create-project')}
                  className="btn-primary"
                >
                  Create Your First Project
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.projectId}
                    project={project}
                    onClick={() => handleProjectClick(project)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {currentView === 'create-project' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Create New Project</h2>
              <p className="text-gray-600">Set up revenue splitting for your collaborative project</p>
            </div>
            <FundSplitterForm
              variant="newProject"
              onSubmit={handleCreateProject}
              onCancel={() => setCurrentView('dashboard')}
            />
          </div>
        )}

        {currentView === 'project-detail' && selectedProject && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedProject.projectName}</h2>
                  <p className="text-gray-600">Project details and revenue distribution</p>
                </div>
              </div>
              
              {getPendingDistribution(selectedProject) > 0 && (
                <button
                  onClick={() => handlePayout(selectedProject.projectId)}
                  className="btn-primary"
                >
                  Process Payout ({getPendingDistribution(selectedProject).toFixed(2)} ETH)
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="card mb-6">
                  <h3 className="text-display text-gray-900 mb-4">Project Overview</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Total Revenue</p>
                      <p className="text-xl font-semibold text-accent">{selectedProject.totalRevenue.toFixed(2)} ETH</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Collaborators</p>
                      <p className="text-xl font-semibold text-primary">{selectedProject.collaborators.length}</p>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-display text-gray-900 mb-4">Collaborators</h3>
                  <div className="space-y-3">
                    {selectedProject.collaborators.map((collaborator) => (
                      <CollaboratorRow
                        key={collaborator.collaboratorId}
                        collaborator={collaborator}
                        totalRevenue={selectedProject.totalRevenue}
                        variant="readOnly"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <TransactionHistory transactions={selectedProject.transactions} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
