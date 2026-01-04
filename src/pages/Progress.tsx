/**
 * Progress Page - Visualize habit completion over time
 */

import React, { useState, useMemo } from 'react';
import { useHabits } from '../hooks/useHabits';
import { useAchievements } from '../hooks/useAchievements';
import { getWeeklyProgress, getMonthlyProgress } from '../services/statistics';
import { calculateHabitStats } from '../services/statistics';
import { Card } from '../components/ui/Card';
import { AchievementBadge } from '../components/achievements/AchievementBadge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Trophy } from 'lucide-react';

export const Progress: React.FC = () => {
  const { habits, loading } = useHabits();
  const { achievements } = useAchievements(habits);
  const [viewMode, setViewMode] = useState<'weekly' | 'monthly'>('weekly');

  // Get progress data based on view mode
  const progressData = useMemo(() => {
    return viewMode === 'weekly' 
      ? getWeeklyProgress(habits)
      : getMonthlyProgress(habits);
  }, [habits, viewMode]);

  // Calculate habit statistics
  const habitStats = useMemo(() => {
    return habits.map(habit => ({
      name: habit.name,
      ...calculateHabitStats(habit),
    }));
  }, [habits]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Prepare chart data
  const chartData = progressData.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    completed: item.completed,
    total: item.total,
    percentage: item.percentage,
  }));

  const barChartData = habitStats.map(stat => ({
    name: stat.name.length > 10 ? stat.name.substring(0, 10) + '...' : stat.name,
    streak: stat.currentStreak,
    completion: stat.completionRate,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Progress</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your habit completion over time
        </p>
      </div>

      {/* View Mode Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setViewMode('weekly')}
          className={`
            px-4 py-2 rounded-lg font-medium transition-colors
            ${viewMode === 'weekly'
              ? 'bg-blue-600 text-white dark:bg-blue-500'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }
          `}
        >
          Weekly
        </button>
        <button
          onClick={() => setViewMode('monthly')}
          className={`
            px-4 py-2 rounded-lg font-medium transition-colors
            ${viewMode === 'monthly'
              ? 'bg-blue-600 text-white dark:bg-blue-500'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }
          `}
        >
          Monthly
        </button>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Over Time */}
        <Card title={`${viewMode === 'weekly' ? 'Weekly' : 'Monthly'} Completion`}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="#3B82F6"
                strokeWidth={2}
                name="Completed"
                dot={{ fill: '#3B82F6', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#94a3b8"
                strokeWidth={2}
                name="Total Habits"
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Habit Streaks */}
        <Card title="Current Streaks">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="name"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="streak" fill="#F59E0B" name="Current Streak (days)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Achievements Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="text-yellow-500" size={24} />
          Achievements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map(achievement => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </div>
      </div>
    </div>
  );
};

