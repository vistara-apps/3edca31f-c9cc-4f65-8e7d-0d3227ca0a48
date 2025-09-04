'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Sidebar } from '@/app/components/layout/Sidebar';
import { Header } from '@/app/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { CollaboratorRow } from '@/app/components/CollaboratorRow';
import { TransactionHistory } from '@/app/components/TransactionHistory';
import { mockProjects } from '@/app/lib/mock-data';
import { formatCurrency } from '@/app/lib/utils';
import { Project } from '@/app/lib/types';
import { DollarSign, Users, Calendar, TrendingUp, Send, Edit } from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from an API
    const foundProject = mockProjects.find(p => p.projectId === projectId);
    setProject(foundProject || null);
    setIsLoading(false);
  }, [projectId]);

  const handleSplitFunds = () => {
    // In a real app, this would trigger the actual fund splitting
    console.log('Splitting funds for project:', projectId);
    alert('Fund splitting initiated! This would trigger actual blockchain transactions.');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-950">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <div className="flex items-center justify-center h-96">
            <div className="text-gray-400">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen bg-gray-950">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <div className="flex items-center justify-center h-96">
            <div className="text-gray-400">Project not found</div>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(project.totalRevenue),
      icon: DollarSign,
      color: 'text-green-400'
    },
    {
      title: 'Collaborators',
      value: project.collaborators.length.toString(),
      icon: Users,
      color: 'text-blue-400'
    },
    {
      title: 'Created',
      value: project.createdAt.toLocaleDateString(),
      icon: Calendar,
      color: 'text-purple-400'
    },
    {
      title: 'Status',
      value: project.totalRevenue > 0 ? 'Active' : 'Draft',
      icon: TrendingUp,
      color: project.totalRevenue > 0 ? 'text-green-400' : 'text-yellow-400'
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar />
      
      <div className="flex-1">
        <Header 
          title={project.projectName} 
          subtitle="Project details and revenue management" 
        />
        
        <main className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.title} className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-300">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Collaborators */}
            <div className="lg:col-span-2">
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Collaborators & Split Rules</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="gradient" size="sm" onClick={handleSplitFunds}>
                      <Send className="w-4 h-4 mr-1" />
                      Split Funds
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                            Collaborator
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                            Role
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                            Split
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.collaborators.map((collaborator) => (
                          <CollaboratorRow
                            key={collaborator.collaboratorId}
                            collaborator={collaborator}
                            variant="readOnly"
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="mt-4 p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Total Split Percentage:</span>
                      <span className="font-semibold text-white">
                        {project.collaborators.reduce((sum, c) => sum + c.splitPercentage, 0)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Project Actions */}
            <div className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="gradient" className="w-full" onClick={handleSplitFunds}>
                    <Send className="w-4 h-4 mr-2" />
                    Split Current Revenue
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Split Rules
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Add Collaborator
                  </Button>
                </CardContent>
              </Card>

              {/* Revenue Breakdown */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-white">Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {project.collaborators.map((collaborator) => (
                    <div
                      key={collaborator.collaboratorId}
                      className="flex justify-between items-center py-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-white">
                          {collaborator.name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {collaborator.splitPercentage}%
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-white">
                          {formatCurrency((project.totalRevenue * collaborator.splitPercentage) / 100)}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Transaction History */}
          <TransactionHistory transactions={project.transactions} />
        </main>
      </div>
    </div>
  );
}
