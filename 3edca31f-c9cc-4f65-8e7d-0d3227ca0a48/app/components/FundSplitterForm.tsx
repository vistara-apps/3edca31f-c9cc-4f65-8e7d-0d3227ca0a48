'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { SplitRule } from '@/app/lib/types';
import { validateAddress, generateId } from '@/app/lib/utils';
import { Plus, X, DollarSign } from 'lucide-react';

interface FundSplitterFormProps {
  variant?: 'newProject' | 'editSplit';
  initialRules?: SplitRule[];
  onSubmit?: (projectName: string, rules: SplitRule[]) => void;
  onCancel?: () => void;
}

export function FundSplitterForm({
  variant = 'newProject',
  initialRules = [],
  onSubmit,
  onCancel
}: FundSplitterFormProps) {
  const [projectName, setProjectName] = useState('');
  const [splitRules, setSplitRules] = useState<SplitRule[]>(
    initialRules.length > 0 ? initialRules : [
      { address: '', percentage: 0, name: '', role: '' }
    ]
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addSplitRule = () => {
    setSplitRules([
      ...splitRules,
      { address: '', percentage: 0, name: '', role: '' }
    ]);
  };

  const removeSplitRule = (index: number) => {
    if (splitRules.length > 1) {
      setSplitRules(splitRules.filter((_, i) => i !== index));
    }
  };

  const updateSplitRule = (index: number, field: keyof SplitRule, value: string | number) => {
    const updated = splitRules.map((rule, i) =>
      i === index ? { ...rule, [field]: value } : rule
    );
    setSplitRules(updated);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (variant === 'newProject' && !projectName.trim()) {
      newErrors.projectName = 'Project name is required';
    }

    let totalPercentage = 0;
    splitRules.forEach((rule, index) => {
      if (!rule.address.trim()) {
        newErrors[`address_${index}`] = 'Address is required';
      } else if (!validateAddress(rule.address)) {
        newErrors[`address_${index}`] = 'Invalid wallet address';
      }

      if (!rule.name.trim()) {
        newErrors[`name_${index}`] = 'Name is required';
      }

      if (!rule.role.trim()) {
        newErrors[`role_${index}`] = 'Role is required';
      }

      if (rule.percentage <= 0) {
        newErrors[`percentage_${index}`] = 'Percentage must be greater than 0';
      }

      totalPercentage += rule.percentage;
    });

    if (totalPercentage !== 100) {
      newErrors.totalPercentage = `Total percentage must equal 100% (currently ${totalPercentage}%)`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit?.(projectName, splitRules);
    }
  };

  const totalPercentage = splitRules.reduce((sum, rule) => sum + rule.percentage, 0);

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <DollarSign className="w-5 h-5" />
          <span>
            {variant === 'newProject' ? 'Create New Project' : 'Edit Split Rules'}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {variant === 'newProject' && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">
              Project Name
            </label>
            <Input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter project name"
              className={errors.projectName ? 'border-red-500' : ''}
            />
            {errors.projectName && (
              <p className="text-sm text-red-400">{errors.projectName}</p>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Split Rules</h3>
            <div className="flex items-center space-x-2">
              <Badge 
                variant={totalPercentage === 100 ? 'success' : 'warning'}
                className="text-xs"
              >
                Total: {totalPercentage}%
              </Badge>
              <Button onClick={addSplitRule} size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>

          {errors.totalPercentage && (
            <p className="text-sm text-red-400">{errors.totalPercentage}</p>
          )}

          <div className="space-y-4">
            {splitRules.map((rule, index) => (
              <div
                key={index}
                className="p-4 border border-gray-700 rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-300">
                    Collaborator {index + 1}
                  </span>
                  {splitRules.length > 1 && (
                    <Button
                      onClick={() => removeSplitRule(index)}
                      size="sm"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Input
                      placeholder="Name"
                      value={rule.name}
                      onChange={(e) => updateSplitRule(index, 'name', e.target.value)}
                      className={errors[`name_${index}`] ? 'border-red-500' : ''}
                    />
                    {errors[`name_${index}`] && (
                      <p className="text-xs text-red-400 mt-1">
                        {errors[`name_${index}`]}
                      </p>
                    )}
                  </div>

                  <div>
                    <Input
                      placeholder="Role"
                      value={rule.role}
                      onChange={(e) => updateSplitRule(index, 'role', e.target.value)}
                      className={errors[`role_${index}`] ? 'border-red-500' : ''}
                    />
                    {errors[`role_${index}`] && (
                      <p className="text-xs text-red-400 mt-1">
                        {errors[`role_${index}`]}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Input
                    placeholder="0x... wallet address"
                    value={rule.address}
                    onChange={(e) => updateSplitRule(index, 'address', e.target.value)}
                    className={errors[`address_${index}`] ? 'border-red-500' : ''}
                  />
                  {errors[`address_${index}`] && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors[`address_${index}`]}
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    placeholder="0"
                    value={rule.percentage || ''}
                    onChange={(e) => updateSplitRule(index, 'percentage', Number(e.target.value))}
                    className={`w-24 ${errors[`percentage_${index}`] ? 'border-red-500' : ''}`}
                    min="0"
                    max="100"
                  />
                  <span className="text-gray-400">%</span>
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-200"
                      style={{ width: `${Math.min(rule.percentage, 100)}%` }}
                    />
                  </div>
                </div>
                {errors[`percentage_${index}`] && (
                  <p className="text-xs text-red-400">
                    {errors[`percentage_${index}`]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-4">
          {onCancel && (
            <Button onClick={onCancel} variant="outline">
              Cancel
            </Button>
          )}
          <Button onClick={handleSubmit} variant="gradient">
            {variant === 'newProject' ? 'Create Project' : 'Save Changes'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
