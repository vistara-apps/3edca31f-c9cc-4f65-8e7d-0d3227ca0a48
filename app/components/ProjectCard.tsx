'use client';

import { Project } from '../types';
import { getTotalDistributed, getPendingDistribution } from '../lib/mock-data';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const totalDistributed = getTotalDistributed(project);
  const pendingDistribution = getPendingDistribution(project);

  return (
    <div 
      className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer animate-fade-in"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-display text-gray-900 mb-1">{project.projectName}</h3>
          <p className="text-sm text-gray-600">
            {project.collaborators.length} collaborator{project.collaborators.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Total Revenue</p>
          <p className="text-lg font-semibold text-accent">{project.totalRevenue.toFixed(2)} ETH</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Distributed</p>
          <p className="font-medium text-green-600">{totalDistributed.toFixed(2)} ETH</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Pending</p>
          <p className="font-medium text-orange-600">{pendingDistribution.toFixed(2)} ETH</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">
          Created {project.createdAt.toLocaleDateString()}
        </p>
        <div className="flex space-x-2">
          {pendingDistribution > 0 && (
            <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
              Pending Payout
            </span>
          )}
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
            Active
          </span>
        </div>
      </div>
    </div>
  );
}
