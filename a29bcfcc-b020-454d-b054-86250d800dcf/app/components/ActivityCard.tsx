'use client';

import { motion } from 'framer-motion';
import { Clock, Lock, Play, CheckCircle } from 'lucide-react';
import { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
  variant: 'locked' | 'unlocked' | 'completed';
  onUnlock?: () => void;
  onStart?: () => void;
}

export default function ActivityCard({ activity, variant, onUnlock, onStart }: ActivityCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'breathing': return '🫁';
      case 'gratitude': return '🙏';
      case 'mindfulness': return '🧘';
      case 'movement': return '🏃';
      case 'reflection': return '💭';
      default: return '✨';
    }
  };
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`activity-card group ${variant === 'locked' ? 'opacity-75' : ''}`}
    >
      <div className="flex items-start space-x-3">
        <div className="text-2xl">{getTypeIcon(activity.type)}</div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white">{activity.name}</h3>
            {variant === 'completed' && (
              <CheckCircle className="w-5 h-5 text-green-400" />
            )}
            {variant === 'locked' && (
              <Lock className="w-4 h-4 text-white/60" />
            )}
          </div>
          
          <p className="text-sm text-white/80 line-clamp-2">{activity.description}</p>
          
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1 text-white/60">
              <Clock className="w-3 h-3" />
              <span>{activity.duration}m</span>
            </div>
            <div className={`capitalize ${getDifficultyColor(activity.difficulty)}`}>
              {activity.difficulty}
            </div>
            {activity.unlockPrice > 0 && variant === 'locked' && (
              <div className="text-white/60">
                ${(activity.unlockPrice / 100).toFixed(2)}
              </div>
            )}
          </div>
          
          <div className="flex justify-end pt-2">
            {variant === 'locked' && (
              <button
                onClick={onUnlock}
                className="btn-secondary text-sm px-3 py-1.5"
              >
                Unlock
              </button>
            )}
            {variant === 'unlocked' && (
              <button
                onClick={onStart}
                className="btn-primary text-sm px-3 py-1.5 flex items-center space-x-1"
              >
                <Play className="w-3 h-3" />
                <span>Start</span>
              </button>
            )}
            {variant === 'completed' && (
              <span className="text-sm text-green-400 font-medium">
                Completed
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
