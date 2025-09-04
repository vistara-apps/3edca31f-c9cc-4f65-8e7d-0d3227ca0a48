'use client';

import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Info, X } from 'lucide-react';
import { InsightData } from '../types';

interface InsightNotificationProps {
  insight: InsightData;
  onDismiss?: () => void;
}

export default function InsightNotification({ insight, onDismiss }: InsightNotificationProps) {
  const getIcon = () => {
    switch (insight.type) {
      case 'positive':
        return <TrendingUp className="w-5 h-5 text-green-400" />;
      case 'cautionary':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };
  
  const getBorderColor = () => {
    switch (insight.type) {
      case 'positive':
        return 'border-green-400/30';
      case 'cautionary':
        return 'border-yellow-400/30';
      default:
        return 'border-blue-400/30';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className={`glass-card p-4 rounded-lg border-l-4 ${getBorderColor()} relative`}
    >
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-2 right-2 p-1 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4 text-white/60" />
        </button>
      )}
      
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="space-y-2">
          <h4 className="font-semibold text-white">{insight.title}</h4>
          <p className="text-sm text-white/80">{insight.description}</p>
          <div className="text-xs text-white/60 italic">
            💡 {insight.actionable}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
