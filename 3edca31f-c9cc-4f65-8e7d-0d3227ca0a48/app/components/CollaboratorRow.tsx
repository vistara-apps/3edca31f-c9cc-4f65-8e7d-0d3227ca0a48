'use client';

import { Collaborator } from '@/app/lib/types';
import { formatAddress } from '@/app/lib/utils';
import { Avatar } from '@coinbase/onchainkit/identity';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface CollaboratorRowProps {
  collaborator: Collaborator;
  variant?: 'withInput' | 'readOnly';
  onUpdate?: (collaborator: Partial<Collaborator>) => void;
  onRemove?: (collaboratorId: string) => void;
}

export function CollaboratorRow({
  collaborator,
  variant = 'readOnly',
  onUpdate,
  onRemove
}: CollaboratorRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: collaborator.name,
    role: collaborator.role,
    splitPercentage: collaborator.splitPercentage
  });

  const handleSave = () => {
    onUpdate?.(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: collaborator.name,
      role: collaborator.role,
      splitPercentage: collaborator.splitPercentage
    });
    setIsEditing(false);
  };

  return (
    <tr className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
      <td className="px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {collaborator.name.charAt(0)}
            </span>
          </div>
          <div>
            {isEditing && variant === 'withInput' ? (
              <Input
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="w-32 h-8 text-sm"
                placeholder="Name"
              />
            ) : (
              <div className="font-medium text-white">{collaborator.name}</div>
            )}
            <div className="text-sm text-gray-400">
              {formatAddress(collaborator.walletAddress)}
            </div>
          </div>
        </div>
      </td>
      
      <td className="px-4 py-3">
        {isEditing && variant === 'withInput' ? (
          <Input
            value={editData.role}
            onChange={(e) => setEditData({ ...editData, role: e.target.value })}
            className="w-32 h-8 text-sm"
            placeholder="Role"
          />
        ) : (
          <Badge variant="secondary" className="text-xs">
            {collaborator.role}
          </Badge>
        )}
      </td>
      
      <td className="px-4 py-3">
        {isEditing && variant === 'withInput' ? (
          <div className="flex items-center space-x-1">
            <Input
              type="number"
              value={editData.splitPercentage}
              onChange={(e) => setEditData({ ...editData, splitPercentage: Number(e.target.value) })}
              className="w-20 h-8 text-sm"
              min="0"
              max="100"
            />
            <span className="text-gray-400 text-sm">%</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <div className="text-white font-medium">{collaborator.splitPercentage}%</div>
            <div className="w-12 bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                style={{ width: `${Math.min(collaborator.splitPercentage, 100)}%` }}
              />
            </div>
          </div>
        )}
      </td>
      
      {variant === 'withInput' && (
        <td className="px-4 py-3">
          <div className="flex items-center space-x-2">
            {isEditing ? (
              <>
                <Button onClick={handleSave} size="sm" variant="default">
                  Save
                </Button>
                <Button onClick={handleCancel} size="sm" variant="outline">
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => setIsEditing(true)}
                  size="sm"
                  variant="ghost"
                  className="text-gray-400 hover:text-white"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => onRemove?.(collaborator.collaboratorId)}
                  size="sm"
                  variant="ghost"
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </td>
      )}
    </tr>
  );
}
