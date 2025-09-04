'use client';

import { motion } from 'framer-motion';

interface ScoreDisplayProps {
  score: number;
  variant?: 'compact' | 'detailed';
  trend?: number; // Change from previous period
}

export default function ScoreDisplay({ score, variant = 'detailed', trend }: ScoreDisplayProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };
  
  const getScoreMessage = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-2">
        <div className="relative w-8 h-8">
          <svg className="w-8 h-8 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-white/20"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-purple-400"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-white">{score}</span>
          </div>
        </div>
        <span className="text-sm text-white/80">{getScoreMessage(score)}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            className="text-white/10"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            className="text-white"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 2, ease: "easeOut" }}
            filter="drop-shadow(0 0 8px rgba(255,255,255,0.5))"
          />
        </svg>
        
        {/* Score number in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", bounce: 0.5 }}
            className="text-center"
          >
            <div className="text-3xl font-bold text-white">{score}</div>
            <div className="text-xs text-white/60">RESILIENCE</div>
          </motion.div>
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-xl -z-10"></div>
      </div>
      
      {/* Score message and trend */}
      <div className="text-center space-y-1">
        <div className={`text-lg font-semibold ${getScoreColor(score)}`}>
          {getScoreMessage(score)}
        </div>
        {trend !== undefined && (
          <div className="flex items-center justify-center space-x-1">
            <span className={`text-sm ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend >= 0 ? '↗' : '↘'} {Math.abs(trend)}
            </span>
            <span className="text-xs text-white/60">from last week</span>
          </div>
        )}
      </div>
    </div>
  );
}
