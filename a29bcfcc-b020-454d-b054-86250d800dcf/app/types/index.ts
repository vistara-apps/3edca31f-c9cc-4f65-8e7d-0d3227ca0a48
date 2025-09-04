export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  resilienceScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CheckIn {
  checkInId: string;
  userId: string;
  mood: number; // 1-5 scale
  habit: string;
  timestamp: Date;
}

export interface Activity {
  activityId: string;
  name: string;
  description: string;
  type: 'breathing' | 'gratitude' | 'mindfulness' | 'movement' | 'reflection';
  contentUrl?: string;
  unlockPrice: number; // in cents
  duration: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface CompletedActivity {
  completedActivityId: string;
  userId: string;
  activityId: string;
  completedAt: Date;
}

export interface MoodData {
  date: string;
  mood: number;
  habits: number;
}

export interface InsightData {
  type: 'positive' | 'cautionary' | 'neutral';
  title: string;
  description: string;
  actionable: string;
}
