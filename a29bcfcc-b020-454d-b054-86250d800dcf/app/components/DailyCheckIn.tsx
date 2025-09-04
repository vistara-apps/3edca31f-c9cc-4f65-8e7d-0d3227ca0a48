'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import CheckInButton from './CheckInButton';
import { Calendar } from 'lucide-react';

interface DailyCheckInProps {
  onSubmit: (mood: number, habit: string) => void;
  isLoading?: boolean;
}

export default function DailyCheckIn({ onSubmit, isLoading }: DailyCheckInProps) {
  const [mood, setMood] = useState<number | undefined>();
  const [habit, setHabit] = useState<string | undefined>();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    if (mood && habit) {
      onSubmit(mood, habit);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setMood(undefined);
        setHabit(undefined);
      }, 2000);
    }
  };

  const canSubmit = mood && habit && !isLoading;

  if (showSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-6 rounded-lg text-center space-y-4"
      >
        <div className="text-4xl">✨</div>
        <h2 className="text-xl font-bold text-white">Check-in Complete!</h2>
        <p className="text-white/80">Your resilience score has been updated.</p>
      </motion.div>
    );
  }

  return (
    <div className="glass-card p-6 rounded-lg space-y-6">
      <div className="flex items-center space-x-3">
        <Calendar className="w-6 h-6 text-purple-400" />
        <h2 className="text-xl font-bold text-white">Daily Check-in</h2>
      </div>
      
      <CheckInButton
        variant="mood"
        onSelect={(value) => setMood(value as number)}
        selectedValue={mood}
      />
      
      <CheckInButton
        variant="habit"
        onSelect={(value) => setHabit(value as string)}
        selectedValue={habit}
      />
      
      <motion.button
        onClick={handleSubmit}
        disabled={!canSubmit}
        whileHover={canSubmit ? { scale: 1.02 } : {}}
        whileTap={canSubmit ? { scale: 0.98 } : {}}
        className={`w-full btn-primary py-3 ${
          !canSubmit ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            <span>Saving...</span>
          </div>
        ) : (
          'Save Check-in'
        )}
      </motion.button>
    </div>
  );
}
