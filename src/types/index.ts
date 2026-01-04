/**
 * Type definitions for the Smart Habit Builder application
 */

// Habit frequency options
export type HabitFrequency = 'daily' | 'weekly';

// Habit entity structure
export interface Habit {
  id: string;
  name: string;
  frequency: HabitFrequency;
  createdAt: number; // timestamp
  completedDates: string[]; // Array of ISO date strings (YYYY-MM-DD)
  color?: string; // Optional color for visual distinction
}

// Completion record for a specific date
export interface CompletionRecord {
  date: string; // ISO date string (YYYY-MM-DD)
  completed: boolean;
}

// Statistics for a habit
export interface HabitStats {
  habitId: string;
  currentStreak: number; // Current consecutive days/weeks
  longestStreak: number; // Longest streak achieved
  totalCompletions: number;
  completionRate: number; // Percentage (0-100)
  lastCompletedDate: string | null; // ISO date string or null
}

// Weekly/Monthly progress data
export interface ProgressData {
  date: string; // ISO date string
  completed: number; // Number of habits completed on this date
  total: number; // Total number of habits
  percentage: number; // Completion percentage
}

// Achievement/Badge structure
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string; // Icon name or emoji
  unlockedAt: number | null; // timestamp when unlocked, null if locked
  requirement: string; // Description of what's needed to unlock
}

// Theme mode
export type ThemeMode = 'light' | 'dark';

