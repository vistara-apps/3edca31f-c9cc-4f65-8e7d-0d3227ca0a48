import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database operations
export const db = {
  // User operations
  async createUser(user: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .insert([user])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUser(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateResilienceScore(userId: string, score: number) {
    const { data, error } = await supabase
      .from('users')
      .update({ resilienceScore: score, updatedAt: new Date() })
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Check-in operations
  async createCheckIn(checkIn: Omit<CheckIn, 'checkInId'>) {
    const { data, error } = await supabase
      .from('checkins')
      .insert([checkIn])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserCheckIns(userId: string, limit: number = 30) {
    const { data, error } = await supabase
      .from('checkins')
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // Activity operations
  async getActivities() {
    const { data, error } = await supabase
      .from('activities')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data;
  },

  async getUserCompletedActivities(userId: string) {
    const { data, error } = await supabase
      .from('completed_activities')
      .select(`
        *,
        activities (*)
      `)
      .eq('userId', userId);
    
    if (error) throw error;
    return data;
  },

  async completeActivity(userId: string, activityId: string) {
    const { data, error } = await supabase
      .from('completed_activities')
      .insert([{ userId, activityId, completedAt: new Date() }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

import type { User, CheckIn, Activity, CompletedActivity } from '../types';
