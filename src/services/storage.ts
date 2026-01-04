/**
 * LocalStorage service for persisting habit data
 * Handles all CRUD operations for habits and achievements
 */

import { Habit, Achievement } from '../types';

const HABITS_KEY = 'smart-habit-builder-habits';
const ACHIEVEMENTS_KEY = 'smart-habit-builder-achievements';
const THEME_KEY = 'smart-habit-builder-theme';

/**
 * Habit Storage Operations
 */
export const habitStorage = {
  /**
   * Get all habits from localStorage
   */
  getAll: (): Habit[] => {
    try {
      const data = localStorage.getItem(HABITS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading habits from storage:', error);
      return [];
    }
  },

  /**
   * Save habits to localStorage
   */
  save: (habits: Habit[]): void => {
    try {
      localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    } catch (error) {
      console.error('Error saving habits to storage:', error);
    }
  },

  /**
   * Add a new habit
   */
  add: (habit: Habit): void => {
    const habits = habitStorage.getAll();
    habits.push(habit);
    habitStorage.save(habits);
  },

  /**
   * Update an existing habit
   */
  update: (id: string, updatedHabit: Partial<Habit>): void => {
    const habits = habitStorage.getAll();
    const index = habits.findIndex(h => h.id === id);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updatedHabit };
      habitStorage.save(habits);
    }
  },

  /**
   * Delete a habit by ID
   */
  delete: (id: string): void => {
    const habits = habitStorage.getAll();
    const filtered = habits.filter(h => h.id !== id);
    habitStorage.save(filtered);
  },

  /**
   * Clear all habits
   */
  clear: (): void => {
    localStorage.removeItem(HABITS_KEY);
  },
};

/**
 * Achievement Storage Operations
 */
export const achievementStorage = {
  /**
   * Get all achievements from localStorage
   */
  getAll: (): Achievement[] => {
    try {
      const data = localStorage.getItem(ACHIEVEMENTS_KEY);
      if (data) {
        return JSON.parse(data);
      }
      // Initialize with default achievements if none exist
      return achievementStorage.getDefaultAchievements();
    } catch (error) {
      console.error('Error reading achievements from storage:', error);
      return achievementStorage.getDefaultAchievements();
    }
  },

  /**
   * Get default achievements
   */
  getDefaultAchievements: (): Achievement[] => {
    return [
      {
        id: 'first-habit',
        name: 'Getting Started',
        description: 'Create your first habit',
        icon: '🎯',
        unlockedAt: null,
        requirement: 'Create 1 habit',
      },
      {
        id: 'streak-7',
        name: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        icon: '🔥',
        unlockedAt: null,
        requirement: '7-day streak',
      },
      {
        id: 'streak-30',
        name: 'Monthly Master',
        description: 'Maintain a 30-day streak',
        icon: '⭐',
        unlockedAt: null,
        requirement: '30-day streak',
      },
      {
        id: 'streak-100',
        name: 'Century Club',
        description: 'Reach a 100-day streak',
        icon: '💯',
        unlockedAt: null,
        requirement: '100-day streak',
      },
      {
        id: 'complete-10',
        name: 'Consistency King',
        description: 'Complete 10 habits',
        icon: '👑',
        unlockedAt: null,
        requirement: 'Complete 10 habits',
      },
      {
        id: 'complete-100',
        name: 'Habit Hero',
        description: 'Complete 100 habits',
        icon: '🏆',
        unlockedAt: null,
        requirement: 'Complete 100 habits',
      },
    ];
  },

  /**
   * Save achievements to localStorage
   */
  save: (achievements: Achievement[]): void => {
    try {
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
    } catch (error) {
      console.error('Error saving achievements to storage:', error);
    }
  },

  /**
   * Unlock an achievement
   */
  unlock: (id: string): void => {
    const achievements = achievementStorage.getAll();
    const index = achievements.findIndex(a => a.id === id);
    if (index !== -1 && !achievements[index].unlockedAt) {
      achievements[index].unlockedAt = Date.now();
      achievementStorage.save(achievements);
    }
  },
};

/**
 * Theme Storage Operations
 */
export const themeStorage = {
  /**
   * Get theme from localStorage
   */
  get: (): 'light' | 'dark' => {
    try {
      const theme = localStorage.getItem(THEME_KEY);
      return (theme === 'dark' || theme === 'light') ? theme : 'light';
    } catch (error) {
      console.error('Error reading theme from storage:', error);
      return 'light';
    }
  },

  /**
   * Save theme to localStorage
   */
  save: (theme: 'light' | 'dark'): void => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error('Error saving theme to storage:', error);
    }
  },
};

