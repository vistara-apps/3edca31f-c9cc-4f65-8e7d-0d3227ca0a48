'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ProjectCard } from './components/ProjectCard';
import { RevenueChart } from './components/RevenueChart';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Button } from './components/ui/Button';
import { mockProjects } from './lib/mock-data';
import { formatCurrency } from './lib/utils';
import { DollarSign, Users, TrendingUp, Clock, Plus, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [projects, setProjects] = useState(mockProjects);
  
  // Calculate dashboard stats
  const totalRevenue = projects.reduce((sum, p) => sum + p.totalRevenue, 0);
  const totalCollaborators = projects.reduce((sum, p) => sum + p.collaborators.length, 0);
  const activeProjects = projects.filter(p => p.totalRevenue > 0).length;
  
  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-400'
    },
    {
      title: 'Active Projects',
      value: activeProjects.toString(),
      change: '+2 this month',
      icon: TrendingUp,
      color: 'text-blue-400'
    },
    {
      title: 'Collaborators',
      value: totalCollaborators.toString(),
      change: '+5 this month',
      icon: Users,
      color: 'text-purple-400'
    },
    {
      title: 'Pending Payouts',
      value: '3',
      change: 'Due this week',
      icon: Clock,
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar />
      
      <div className="flex-1">
        <Header />
        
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
                  <p className="text-xs text-gray-400 flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>

            {/* Project Owner Card */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-white">Project Owner</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-xl font-semibold">AC</span>
                  </div>
                  <div className="font-medium text-white">Alex Chen</div>
                  <div className="text-sm text-gray-400">Founder • Developer</div>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-300">Revenue</span>
                    <span className="font-semibold text-white">$18,875.96</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Projects</span>
                      <span className="text-xs text-gray-300">{projects.length} active</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Validators</span>
                      <span className="text-xs text-gray-300">25.8%</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Passive Revenue</span>
                      <span className="text-xs text-gray-300">$1,245</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Profitability</span>
                      <span className="text-xs text-gray-300">85.5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Projects Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Your Projects</h2>
                <p className="text-gray-400">Manage and track your revenue splits</p>
              </div>
              <Link href="/projects/new">
                <Button variant="gradient">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.projectId} project={project} />
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Split completed</div>
                      <div className="text-sm text-gray-400">DeFi Protocol • $2,500 distributed</div>
                    </div>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">New collaborator added</div>
                      <div className="text-sm text-gray-400">NFT Marketplace • Emma Wilson</div>
                    </div>
                  </div>
                  <Badge variant="secondary">New</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <Plus className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Project created</div>
                      <div className="text-sm text-gray-400">Token Launchpad • 3 collaborators</div>
                    </div>
                  </div>
                  <Badge variant="outline">Draft</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
