/**
 * Custom hook for managing achievements
 * Checks and unlocks achievements based on habit progress
 */

import { useState, useEffect, useCallback } from 'react';
import { Achievement, Habit } from '../types';
import { achievementStorage } from '../services/storage';
import { calculateHabitStats, calculateCurrentStreak } from '../services/statistics';

export const useAchievements = (habits: Habit[]) => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  // Load achievements from localStorage on mount
  useEffect(() => {
    try {
      const loadedAchievements = achievementStorage.getAll();
      setAchievements(loadedAchievements);
    } catch (err) {
      console.error('Failed to load achievements:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Check and unlock achievements based on current progress
   */
  const checkAchievements = useCallback(() => {
    const updatedAchievements = [...achievements];
    let hasChanges = false;

    // Check "Getting Started" - Create first habit
    if (habits.length >= 1) {
      const achievement = updatedAchievements.find(a => a.id === 'first-habit');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('first-habit');
        hasChanges = true;
      }
    }

    // Check streak achievements
    const maxStreak = habits.reduce((max, habit) => {
      const streak = calculateCurrentStreak(habit);
      return Math.max(max, streak);
    }, 0);

    if (maxStreak >= 7) {
      const achievement = updatedAchievements.find(a => a.id === 'streak-7');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('streak-7');
        hasChanges = true;
      }
    }

    if (maxStreak >= 30) {
      const achievement = updatedAchievements.find(a => a.id === 'streak-30');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('streak-30');
        hasChanges = true;
      }
    }

    if (maxStreak >= 100) {
      const achievement = updatedAchievements.find(a => a.id === 'streak-100');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('streak-100');
        hasChanges = true;
      }
    }

    // Check completion achievements
    const totalCompletions = habits.reduce((sum, habit) => {
      return sum + habit.completedDates.length;
    }, 0);

    if (totalCompletions >= 10) {
      const achievement = updatedAchievements.find(a => a.id === 'complete-10');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('complete-10');
        hasChanges = true;
      }
    }

    if (totalCompletions >= 100) {
      const achievement = updatedAchievements.find(a => a.id === 'complete-100');
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = Date.now();
        achievementStorage.unlock('complete-100');
        hasChanges = true;
      }
    }

    if (hasChanges) {
      setAchievements(updatedAchievements);
    }
  }, [habits, achievements]);

  // Check achievements whenever habits change
  useEffect(() => {
    if (!loading && habits.length > 0) {
      checkAchievements();
    }
  }, [habits, loading, checkAchievements]);

  return {
    achievements,
    loading,
    checkAchievements,
  };
};

