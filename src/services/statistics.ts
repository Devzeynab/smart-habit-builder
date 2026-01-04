/**
 * Statistics calculation service
 * Computes streaks, completion rates, and progress data
 */

import { Habit, HabitStats, ProgressData, HabitFrequency } from '../types';

/**
 * Get today's date as ISO string (YYYY-MM-DD)
 */
export const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Get yesterday's date as ISO string
 */
export const getYesterdayDate = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
};

/**
 * Check if a date is today
 */
export const isToday = (date: string): boolean => {
  return date === getTodayDate();
};

/**
 * Check if a date is yesterday
 */
export const isYesterday = (date: string): boolean => {
  return date === getYesterdayDate();
};

/**
 * Calculate current streak for a habit
 * Streak is consecutive days/weeks of completion
 */
export const calculateCurrentStreak = (habit: Habit): number => {
  if (habit.completedDates.length === 0) return 0;

  const sortedDates = [...habit.completedDates].sort().reverse();
  let streak = 0;
  const today = getTodayDate();
  const yesterday = getYesterdayDate();

  // Check if completed today or yesterday (allows for same-day completion)
  let expectedDate = today;
  if (!sortedDates.includes(today) && sortedDates.includes(yesterday)) {
    expectedDate = yesterday;
  } else if (sortedDates.includes(today)) {
    expectedDate = today;
  } else {
    // If not completed today or yesterday, streak is broken
    return 0;
  }

  // Count consecutive days/weeks
  for (let i = 0; i < sortedDates.length; i++) {
    const date = new Date(sortedDates[i]);
    const expected = new Date(expectedDate);
    
    if (habit.frequency === 'daily') {
      expected.setDate(expected.getDate() - i);
    } else {
      // Weekly: check if within the same week
      expected.setDate(expected.getDate() - (i * 7));
    }

    const dateStr = date.toISOString().split('T')[0];
    const expectedStr = expected.toISOString().split('T')[0];

    if (dateStr === expectedStr || 
        (habit.frequency === 'weekly' && 
         getWeekNumber(date) === getWeekNumber(expected))) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Get week number for a date (ISO week)
 */
const getWeekNumber = (date: Date): number => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
};

/**
 * Calculate longest streak for a habit
 */
export const calculateLongestStreak = (habit: Habit): number => {
  if (habit.completedDates.length === 0) return 0;

  const sortedDates = [...habit.completedDates]
    .map(d => new Date(d))
    .sort((a, b) => a.getTime() - b.getTime());

  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = sortedDates[i - 1];
    const currDate = sortedDates[i];
    const daysDiff = Math.floor(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (habit.frequency === 'daily') {
      if (daysDiff === 1) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    } else {
      // Weekly: within 7 days
      if (daysDiff <= 7) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }
  }

  return longestStreak;
};

/**
 * Calculate habit statistics
 */
export const calculateHabitStats = (habit: Habit): HabitStats => {
  const currentStreak = calculateCurrentStreak(habit);
  const longestStreak = calculateLongestStreak(habit);
  const totalCompletions = habit.completedDates.length;
  
  // Calculate completion rate (last 30 days for daily, last 4 weeks for weekly)
  const daysToCheck = habit.frequency === 'daily' ? 30 : 28;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - daysToCheck);
  
  let completedInPeriod = 0;
  let totalInPeriod = 0;
  
  for (let i = 0; i < daysToCheck; i++) {
    const checkDate = new Date(startDate);
    checkDate.setDate(checkDate.getDate() + i);
    const dateStr = checkDate.toISOString().split('T')[0];
    
    if (habit.frequency === 'daily') {
      totalInPeriod++;
      if (habit.completedDates.includes(dateStr)) {
        completedInPeriod++;
      }
    } else {
      // Weekly: count once per week
      if (i % 7 === 0) {
        totalInPeriod++;
        // Check if completed in this week
        const weekStart = new Date(checkDate);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        
        const completedInWeek = habit.completedDates.some(d => {
          const date = new Date(d);
          return date >= weekStart && date <= weekEnd;
        });
        if (completedInWeek) completedInPeriod++;
      }
    }
  }
  
  const completionRate = totalInPeriod > 0 
    ? (completedInPeriod / totalInPeriod) * 100 
    : 0;

  const sortedDates = [...habit.completedDates].sort().reverse();
  const lastCompletedDate = sortedDates.length > 0 ? sortedDates[0] : null;

  return {
    habitId: habit.id,
    currentStreak,
    longestStreak,
    totalCompletions,
    completionRate: Math.round(completionRate),
    lastCompletedDate,
  };
};

/**
 * Get progress data for a date range
 */
export const getProgressData = (
  habits: Habit[],
  startDate: Date,
  endDate: Date
): ProgressData[] => {
  const progress: ProgressData[] = [];
  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const completed = habits.filter(habit =>
      habit.completedDates.includes(dateStr)
    ).length;
    const total = habits.length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    progress.push({
      date: dateStr,
      completed,
      total,
      percentage: Math.round(percentage),
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return progress;
};

/**
 * Get weekly progress data
 */
export const getWeeklyProgress = (habits: Habit[]): ProgressData[] => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 6); // Last 7 days
  return getProgressData(habits, startDate, endDate);
};

/**
 * Get monthly progress data
 */
export const getMonthlyProgress = (habits: Habit[]): ProgressData[] => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 29); // Last 30 days
  return getProgressData(habits, startDate, endDate);
};

