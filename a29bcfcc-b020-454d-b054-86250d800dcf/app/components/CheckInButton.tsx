'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface CheckInButtonProps {
  variant: 'mood' | 'habit';
  onSelect: (value: string | number) => void;
  selectedValue?: string | number;
}

const moodEmojis = [
  { value: 1, emoji: '😢', label: 'Terrible' },
  { value: 2, emoji: '😔', label: 'Bad' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '🤩', label: 'Amazing' },
];

const commonHabits = [
  'Drank water',
  'Exercised',
  'Meditated',
  'Got enough sleep',
  'Ate healthy',
  'Practiced gratitude',
  'Connected with others',
  'Spent time in nature',
  'Learned something new',
  'Helped someone',
];

export default function CheckInButton({ variant, onSelect, selectedValue }: CheckInButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (variant === 'mood') {
    return (
      <div className="space-y-3">
        <label className="text-white font-medium">How are you feeling today?</label>
        <div className="flex justify-between space-x-2">
          {moodEmojis.map((mood) => (
            <motion.button
              key={mood.value}
              onClick={() => onSelect(mood.value)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`mood-emoji ${selectedValue === mood.value ? 'bg-white/30 ring-2 ring-white' : ''}`}
            >
              <div className="text-center">
                <div className="text-xl mb-1">{mood.emoji}</div>
                <div className="text-xs text-white/80">{mood.label}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <label className="text-white font-medium">What positive habit did you complete?</label>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="glass-card w-full p-3 text-left text-white rounded-lg border border-white/20 flex justify-between items-center"
        >
          <span>{selectedValue || 'Select a habit...'}</span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            className="text-white/60"
          >
            ↓
          </motion.span>
        </button>
        
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-1 glass-dark rounded-lg border border-white/20 max-h-48 overflow-y-auto custom-scrollbar z-10"
          >
            {commonHabits.map((habit) => (
              <button
                key={habit}
                onClick={() => {
                  onSelect(habit);
                  setIsOpen(false);
                }}
                className="w-full p-3 text-left text-white hover:bg-white/10 transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                {habit}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
