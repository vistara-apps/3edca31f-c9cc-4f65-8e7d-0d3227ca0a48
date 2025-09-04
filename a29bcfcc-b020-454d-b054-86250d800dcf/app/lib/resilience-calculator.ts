import { CheckIn, CompletedActivity } from '../types';
import { subDays, isAfter, format } from 'date-fns';

export function calculateResilienceScore(
  checkIns: CheckIn[],
  completedActivities: CompletedActivity[]
): number {
  const now = new Date();
  const thirtyDaysAgo = subDays(now, 30);
  
  // Filter recent check-ins and activities
  const recentCheckIns = checkIns.filter(checkIn => 
    isAfter(new Date(checkIn.timestamp), thirtyDaysAgo)
  );
  
  const recentActivities = completedActivities.filter(activity => 
    isAfter(new Date(activity.completedAt), thirtyDaysAgo)
  );
  
  // Base score components
  let consistencyScore = 0;
  let moodScore = 0;
  let activityScore = 0;
  
  // Consistency Score (40% weight): Based on daily check-in frequency
  const uniqueDays = new Set(
    recentCheckIns.map(checkIn => format(new Date(checkIn.timestamp), 'yyyy-MM-dd'))
  );
  consistencyScore = Math.min((uniqueDays.size / 30) * 40, 40);
  
  // Mood Score (35% weight): Based on average mood and trend
  if (recentCheckIns.length > 0) {
    const averageMood = recentCheckIns.reduce((sum, checkIn) => sum + checkIn.mood, 0) / recentCheckIns.length;
    moodScore = (averageMood / 5) * 35;
    
    // Mood trend bonus (recent week vs previous weeks)
    const oneWeekAgo = subDays(now, 7);
    const recentWeekMoods = recentCheckIns
      .filter(checkIn => isAfter(new Date(checkIn.timestamp), oneWeekAgo))
      .map(checkIn => checkIn.mood);
    
    const olderMoods = recentCheckIns
      .filter(checkIn => !isAfter(new Date(checkIn.timestamp), oneWeekAgo))
      .map(checkIn => checkIn.mood);
    
    if (recentWeekMoods.length > 0 && olderMoods.length > 0) {
      const recentAverage = recentWeekMoods.reduce((a, b) => a + b, 0) / recentWeekMoods.length;
      const olderAverage = olderMoods.reduce((a, b) => a + b, 0) / olderMoods.length;
      
      if (recentAverage > olderAverage) {
        moodScore += 5; // Trend bonus
      }
    }
  }
  
  // Activity Score (25% weight): Based on completed activities
  activityScore = Math.min((recentActivities.length / 10) * 25, 25);
  
  const totalScore = Math.round(consistencyScore + moodScore + activityScore);
  return Math.max(0, Math.min(100, totalScore)); // Ensure score is between 0-100
}

export function generateInsights(
  checkIns: CheckIn[],
  completedActivities: CompletedActivity[],
  currentScore: number
): {
  type: 'positive' | 'cautionary' | 'neutral';
  title: string;
  description: string;
  actionable: string;
}[] {
  const insights = [];
  const now = new Date();
  const sevenDaysAgo = subDays(now, 7);
  const fourteenDaysAgo = subDays(now, 14);
  
  // Recent check-ins analysis
  const recentCheckIns = checkIns.filter(checkIn => 
    isAfter(new Date(checkIn.timestamp), sevenDaysAgo)
  );
  
  const previousWeekCheckIns = checkIns.filter(checkIn => {
    const checkInDate = new Date(checkIn.timestamp);
    return isAfter(checkInDate, fourteenDaysAgo) && !isAfter(checkInDate, sevenDaysAgo);
  });
  
  // Consistency insights
  if (recentCheckIns.length >= 5) {
    insights.push({
      type: 'positive',
      title: 'Great Consistency!',
      description: `You've checked in ${recentCheckIns.length} times this week.`,
      actionable: 'Keep up this momentum by setting a daily reminder.'
    });
  } else if (recentCheckIns.length < 3) {
    insights.push({
      type: 'cautionary',
      title: 'Check-in More Often',
      description: `Only ${recentCheckIns.length} check-ins this week.`,
      actionable: 'Try checking in at the same time each day to build the habit.'
    });
  }
  
  // Mood trends
  if (recentCheckIns.length > 0 && previousWeekCheckIns.length > 0) {
    const recentAvgMood = recentCheckIns.reduce((sum, c) => sum + c.mood, 0) / recentCheckIns.length;
    const prevAvgMood = previousWeekCheckIns.reduce((sum, c) => sum + c.mood, 0) / previousWeekCheckIns.length;
    
    if (recentAvgMood > prevAvgMood + 0.5) {
      insights.push({
        type: 'positive',
        title: 'Mood is Improving!',
        description: `Your average mood increased from ${prevAvgMood.toFixed(1)} to ${recentAvgMood.toFixed(1)}.`,
        actionable: 'Reflect on what positive changes you\'ve made recently.'
      });
    } else if (recentAvgMood < prevAvgMood - 0.5) {
      insights.push({
        type: 'cautionary',
        title: 'Mood Dip Detected',
        description: `Your mood has decreased from ${prevAvgMood.toFixed(1)} to ${recentAvgMood.toFixed(1)}.`,
        actionable: 'Consider trying a breathing exercise or reaching out to someone you trust.'
      });
    }
  }
  
  // Activity engagement
  const recentActivities = completedActivities.filter(activity => 
    isAfter(new Date(activity.completedAt), sevenDaysAgo)
  );
  
  if (recentActivities.length === 0) {
    insights.push({
      type: 'neutral',
      title: 'Try a Resilience Activity',
      description: 'You haven\'t completed any activities this week.',
      actionable: 'Start with a 2-minute breathing exercise to boost your score.'
    });
  } else if (recentActivities.length >= 3) {
    insights.push({
      type: 'positive',
      title: 'Activity Champion!',
      description: `You completed ${recentActivities.length} resilience activities this week.`,
      actionable: 'Share your progress with friends to inspire them too!'
    });
  }
  
  return insights.slice(0, 3); // Return max 3 insights
}
