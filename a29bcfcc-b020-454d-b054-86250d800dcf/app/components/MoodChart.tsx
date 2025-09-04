'use client';

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { MoodData } from '../types';

interface MoodChartProps {
  data: MoodData[];
}

export default function MoodChart({ data }: MoodChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-dark p-3 rounded-lg border border-white/20">
          <p className="text-white text-sm font-medium">{label}</p>
          <p className="text-purple-300 text-sm">
            Mood: {payload[0].value}/5
          </p>
          <p className="text-pink-300 text-sm">
            Habits: {payload[1]?.value || 0}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-4 rounded-lg">
      <h3 className="text-white font-semibold mb-4">Mood & Habits Trend</h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
            />
            <YAxis 
              domain={[1, 5]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="mood"
              stroke="#8B5CF6"
              strokeWidth={2}
              dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#8B5CF6' }}
            />
            <Line
              type="monotone"
              dataKey="habits"
              stroke="#EC4899"
              strokeWidth={2}
              dot={{ fill: '#EC4899', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#EC4899' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center space-x-6 mt-2 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
          <span className="text-white/80">Mood</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
          <span className="text-white/80">Habits</span>
        </div>
      </div>
    </div>
  );
}
