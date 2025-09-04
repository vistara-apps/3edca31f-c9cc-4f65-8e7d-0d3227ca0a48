'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';
import ScoreDisplay from './components/ScoreDisplay';
import DailyCheckIn from './components/DailyCheckIn';
import ActivityCard from './components/ActivityCard';
import InsightNotification from './components/InsightNotification';
import MoodChart from './components/MoodChart';
import { Activity, CheckIn, MoodData, InsightData } from './types';
import { calculateResilienceScore, generateInsights } from './lib/resilience-calculator';
import { format, subDays, eachDayOfInterval } from 'date-fns';

// Mock data - in production this would come from Supabase
const mockActivities: Activity[] = [
  {
    activityId: '1',
    name: '2-Minute Breathing',
    description: 'A simple breathing exercise to center yourself and reduce stress.',
    type: 'breathing',
    unlockPrice: 0,
    duration: 2,
    difficulty: 'easy'
  },
  {
    activityId: '2',
    name: 'Gratitude Journal',
    description: 'Write down three things you\'re grateful for today.',
    type: 'gratitude',
    unlockPrice: 50,
    duration: 5,
    difficulty: 'easy'
  },
  {
    activityId: '3',
    name: 'Mindful Walking',
    description: 'Take a slow, intentional walk focusing on your senses.',
    type: 'movement',
    unlockPrice: 100,
    duration: 10,
    difficulty: 'medium'
  },
  {
    activityId: '4',
    name: 'Body Scan Meditation',
    description: 'Progressive relaxation technique for deep stress relief.',
    type: 'mindfulness',
    unlockPrice: 100,
    duration: 15,
    difficulty: 'hard'
  }
];

// Generate mock mood data for the last 7 days
const generateMockMoodData = (): MoodData[] => {
  const days = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date()
  });
  
  return days.map(day => ({
    date: format(day, 'MMM dd'),
    mood: Math.floor(Math.random() * 3) + 3, // 3-5 range
    habits: Math.floor(Math.random() * 3) + 1 // 1-3 range
  }));
};

const mockCheckIns: CheckIn[] = [
  {
    checkInId: '1',
    userId: 'user1',
    mood: 4,
    habit: 'Meditated',
    timestamp: new Date()
  },
  {
    checkInId: '2',
    userId: 'user1',
    mood: 3,
    habit: 'Drank water',
    timestamp: subDays(new Date(), 1)
  }
];

export default function HomePage() {
  const { address, isConnected } = useAccount();
  const [currentScore, setCurrentScore] = useState(72);
  const [checkIns, setCheckIns] = useState<CheckIn[]>(mockCheckIns);
  const [completedActivities, setCompletedActivities] = useState<string[]>(['1']);
  const [insights, setInsights] = useState<InsightData[]>([]);
  const [moodData, setMoodData] = useState<MoodData[]>([]);
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  useEffect(() => {
    setMoodData(generateMockMoodData());
    
    // Generate insights based on mock data
    const generatedInsights = generateInsights(checkIns, [], currentScore);
    setInsights(generatedInsights);
  }, [checkIns, currentScore]);

  const handleCheckIn = async (mood: number, habit: string) => {
    setIsCheckingIn(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newCheckIn: CheckIn = {
      checkInId: Date.now().toString(),
      userId: 'user1',
      mood,
      habit,
      timestamp: new Date()
    };
    
    const updatedCheckIns = [newCheckIn, ...checkIns];
    setCheckIns(updatedCheckIns);
    
    // Recalculate score
    const newScore = calculateResilienceScore(updatedCheckIns, []);
    setCurrentScore(newScore);
    
    setIsCheckingIn(false);
  };

  const handleActivityUnlock = (activityId: string) => {
    // In production, this would handle payment via OnchainKit
    console.log('Unlocking activity:', activityId);
    alert('Payment integration coming soon!');
  };

  const handleActivityStart = (activityId: string) => {
    // Mark activity as completed
    setCompletedActivities([...completedActivities, activityId]);
    
    // Boost score slightly
    setCurrentScore(prev => Math.min(100, prev + 2));
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 max-w-md"
        >
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gradient">
              Resilience Rituals
            </h1>
            <p className="text-white/80 text-lg">
              Build lasting emotional resilience, one day at a time.
            </p>
          </div>
          
          <div className="glass-card p-8 rounded-lg space-y-4">
            <div className="text-6xl mb-4">🧘‍♀️</div>
            <p className="text-white/80 mb-6">
              Connect your wallet to start tracking your emotional wellness journey.
            </p>
            <ConnectWallet />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-gradient"
          >
            Resilience Rituals
          </motion.h1>
          <ConnectWallet />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Check-in */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <DailyCheckIn onSubmit={handleCheckIn} isLoading={isCheckingIn} />
            </motion.div>

            {/* Insights */}
            {insights.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-3"
              >
                <h2 className="text-xl font-semibold text-white">Your Insights</h2>
                {insights.map((insight, index) => (
                  <InsightNotification key={index} insight={insight} />
                ))}
              </motion.div>
            )}

            {/* Activities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <h2 className="text-xl font-semibold text-white">Resilience Activities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockActivities.map((activity) => (
                  <ActivityCard
                    key={activity.activityId}
                    activity={activity}
                    variant={
                      completedActivities.includes(activity.activityId)
                        ? 'completed'
                        : activity.unlockPrice === 0
                        ? 'unlocked'
                        : 'locked'
                    }
                    onUnlock={() => handleActivityUnlock(activity.activityId)}
                    onStart={() => handleActivityStart(activity.activityId)}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resilience Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 rounded-lg text-center"
            >
              <ScoreDisplay score={currentScore} trend={5} />
            </motion.div>

            {/* Mood Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <MoodChart data={moodData} />
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 rounded-lg space-y-4"
            >
              <h3 className="text-white font-semibold">Your Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Check-ins this week</span>
                  <span className="text-white font-semibold">{checkIns.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Activities completed</span>
                  <span className="text-white font-semibold">{completedActivities.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Current streak</span>
                  <span className="text-white font-semibold">3 days 🔥</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
