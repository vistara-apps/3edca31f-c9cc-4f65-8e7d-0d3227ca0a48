'use client';

import { useState } from 'react';
import { CreateProjectData, Collaborator } from '../types';
import { CollaboratorRow } from './CollaboratorRow';

interface FundSplitterFormProps {
  variant?: 'newProject' | 'editSplit';
  initialData?: CreateProjectData;
  onSubmit: (data: CreateProjectData) => void;
  onCancel?: () => void;
}

export function FundSplitterForm({ 
  variant = 'newProject', 
  initialData,
  onSubmit,
  onCancel 
}: FundSplitterFormProps) {
  const [projectName, setProjectName] = useState(initialData?.projectName || '');
  const [collaborators, setCollaborators] = useState<Omit<Collaborator, 'collaboratorId' | 'projectId'>[]>(
    initialData?.collaborators || []
  );
  const [newCollaborator, setNewCollaborator] = useState({
    name: '',
    walletAddress: '',
    role: '',
    splitPercentage: 0,
  });

  const totalPercentage = collaborators.reduce((sum, c) => sum + c.splitPercentage, 0);

  const addCollaborator = () => {
    if (newCollaborator.name && newCollaborator.walletAddress && newCollaborator.splitPercentage > 0) {
      setCollaborators([...collaborators, { ...newCollaborator }]);
      setNewCollaborator({
        name: '',
        walletAddress: '',
        role: '',
        splitPercentage: 0,
      });
    }
  };

  const removeCollaborator = (index: number) => {
    setCollaborators(collaborators.filter((_, i) => i !== index));
  };

  const updateCollaboratorPercentage = (index: number, percentage: number) => {
    const updated = [...collaborators];
    updated[index].splitPercentage = percentage;
    setCollaborators(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalPercentage !== 100) {
      alert('Total percentage must equal 100%');
      return;
    }
    onSubmit({
      projectName,
      collaborators,
    });
  };

  return (
    <div className="card max-w-4xl mx-auto">
      <h2 className="text-display text-gray-900 mb-6">
        {variant === 'newProject' ? 'Create New Project' : 'Edit Split Configuration'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {variant === 'newProject' && (
          <div>
            <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              id="projectName"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="input"
              placeholder="Enter project name"
              required
            />
          </div>
        )}
        
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Add Collaborators</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <input
              type="text"
              placeholder="Name"
              value={newCollaborator.name}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, name: e.target.value })}
              className="input"
            />
            <input
              type="text"
              placeholder="Wallet Address"
              value={newCollaborator.walletAddress}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, walletAddress: e.target.value })}
              className="input"
            />
            <input
              type="text"
              placeholder="Role"
              value={newCollaborator.role}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, role: e.target.value })}
              className="input"
            />
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Split %"
                min="0"
                max="100"
                value={newCollaborator.splitPercentage || ''}
                onChange={(e) => setNewCollaborator({ ...newCollaborator, splitPercentage: Number(e.target.value) })}
                className="input flex-1"
              />
              <button
                type="button"
                onClick={addCollaborator}
                className="btn-primary px-3"
              >
                Add
              </button>
            </div>
          </div>
        </div>
        
        {collaborators.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Collaborators</h3>
              <div className={`text-sm font-medium ${totalPercentage === 100 ? 'text-green-600' : 'text-red-600'}`}>
                Total: {totalPercentage}%
              </div>
            </div>
            
            <div className="space-y-3">
              {collaborators.map((collaborator, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
                      {collaborator.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{collaborator.name}</h4>
                      <p className="text-sm text-gray-600">{collaborator.role}</p>
                      <p className="text-xs text-gray-500">
                        {collaborator.walletAddress.slice(0, 6)}...{collaborator.walletAddress.slice(-4)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={collaborator.splitPercentage}
                        onChange={(e) => updateCollaboratorPercentage(index, Number(e.target.value))}
                        className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <span className="text-sm text-gray-600">%</span>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => removeCollaborator(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Remove collaborator"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="flex justify-end space-x-4 pt-6 border-t">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={totalPercentage !== 100 || collaborators.length === 0}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {variant === 'newProject' ? 'Create Project' : 'Update Split'}
          </button>
        </div>
      </form>
    </div>
  );
}
