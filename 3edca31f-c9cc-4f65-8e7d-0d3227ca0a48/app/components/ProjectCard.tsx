'use client';

import { Project } from '@/app/lib/types';
import { formatCurrency } from '@/app/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Users, DollarSign, Calendar, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  variant?: 'default';
}

export function ProjectCard({ project, variant = 'default' }: ProjectCardProps) {
  const totalCollaborators = project.collaborators.length;
  const ownerCollaborator = project.collaborators.find(
    c => c.walletAddress === project.ownerAddress
  );

  return (
    <Card className="hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/20">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold text-white">
          {project.projectName}
        </CardTitle>
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-2xl font-bold text-white">
              {formatCurrency(project.totalRevenue)}
            </span>
          </div>
          <Badge variant="success" className="text-xs">
            Active
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">
              {totalCollaborators} collaborators
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">
              {project.createdAt.toLocaleDateString()}
            </span>
          </div>
        </div>
        
        {ownerCollaborator && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-700">
            <span className="text-sm text-gray-300">Your share:</span>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">
                {formatCurrency((project.totalRevenue * ownerCollaborator.splitPercentage) / 100)}
              </div>
              <div className="text-sm text-gray-400">
                {ownerCollaborator.splitPercentage}%
              </div>
            </div>
          </div>
        )}
        
        <div className="flex space-x-2 pt-2">
          <Link href={`/projects/${project.projectId}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
          <Button variant="gradient" size="sm" className="flex-1">
            Split Funds
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
