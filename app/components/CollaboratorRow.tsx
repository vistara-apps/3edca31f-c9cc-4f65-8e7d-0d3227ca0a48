'use client';

import { Collaborator } from '../types';
import { calculateCollaboratorEarnings } from '../lib/mock-data';

interface CollaboratorRowProps {
  collaborator: Collaborator;
  totalRevenue: number;
  variant?: 'default' | 'withInput' | 'readOnly';
  onPercentageChange?: (collaboratorId: string, percentage: number) => void;
  onRemove?: (collaboratorId: string) => void;
}

export function CollaboratorRow({ 
  collaborator, 
  totalRevenue, 
  variant = 'default',
  onPercentageChange,
  onRemove 
}: CollaboratorRowProps) {
  const earnings = calculateCollaboratorEarnings(collaborator, totalRevenue);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg animate-slide-up">
      <div className="flex-1">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
            {collaborator.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="font-medium text-gray-900">{collaborator.name}</h4>
            <p className="text-sm text-gray-600">{collaborator.role}</p>
            <p className="text-xs text-gray-500">{formatAddress(collaborator.walletAddress)}</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm text-gray-600">Split</p>
          {variant === 'withInput' ? (
            <div className="flex items-center space-x-1">
              <input
                type="number"
                min="0"
                max="100"
                value={collaborator.splitPercentage}
                onChange={(e) => onPercentageChange?.(collaborator.collaboratorId, Number(e.target.value))}
                className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <span className="text-sm text-gray-600">%</span>
            </div>
          ) : (
            <p className="font-medium text-primary">{collaborator.splitPercentage}%</p>
          )}
        </div>
        
        <div className="text-right">
          <p className="text-sm text-gray-600">Earnings</p>
          <p className="font-medium text-accent">{earnings.toFixed(3)} ETH</p>
        </div>
        
        {variant === 'withInput' && onRemove && (
          <button
            onClick={() => onRemove(collaborator.collaboratorId)}
            className="text-red-600 hover:text-red-800 p-1"
            title="Remove collaborator"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
