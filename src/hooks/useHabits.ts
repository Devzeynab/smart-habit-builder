/**
 * Custom hook for managing habits
 * Provides CRUD operations and state management for habits
 */

import { useState, useEffect, useCallback } from 'react';
import { Habit } from '../types';
import { habitStorage } from '../services/storage';
import { getTodayDate } from '../services/statistics';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load habits from localStorage on mount
  useEffect(() => {
    try {
      const loadedHabits = habitStorage.getAll();
      // Sort by creation date (newest first)
      loadedHabits.sort((a, b) => b.createdAt - a.createdAt);
      setHabits(loadedHabits);
      setError(null);
    } catch (err) {
      setError('Failed to load habits');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Add a new habit
   */
  const addHabit = useCallback((habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => {
    try {
      const newHabit: Habit = {
        ...habit,
        id: `habit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: Date.now(),
        completedDates: [],
      };
      habitStorage.add(newHabit);
      setHabits(prev => [newHabit, ...prev].sort((a, b) => b.createdAt - a.createdAt));
      setError(null);
      return newHabit;
    } catch (err) {
      setError('Failed to add habit');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Update an existing habit
   */
  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    try {
      habitStorage.update(id, updates);
      setHabits(prev =>
        prev
          .map(h => (h.id === id ? { ...h, ...updates } : h))
          .sort((a, b) => b.createdAt - a.createdAt)
      );
      setError(null);
    } catch (err) {
      setError('Failed to update habit');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Delete a habit
   */
  const deleteHabit = useCallback((id: string) => {
    try {
      habitStorage.delete(id);
      setHabits(prev => prev.filter(h => h.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete habit');
      console.error(err);
      throw err;
    }
  }, []);

  /**
   * Toggle habit completion for today
   */
  const toggleHabitCompletion = useCallback((id: string) => {
    try {
      const habit = habits.find(h => h.id === id);
      if (!habit) return;

      const today = getTodayDate();
      const isCompleted = habit.completedDates.includes(today);

      let updatedDates: string[];
      if (isCompleted) {
        // Remove today's completion
        updatedDates = habit.completedDates.filter(d => d !== today);
      } else {
        // Add today's completion
        updatedDates = [...habit.completedDates, today];
      }

      updateHabit(id, { completedDates: updatedDates });
      setError(null);
    } catch (err) {
      setError('Failed to toggle habit completion');
      console.error(err);
      throw err;
    }
  }, [habits, updateHabit]);

  /**
   * Check if a habit is completed today
   */
  const isHabitCompletedToday = useCallback((habit: Habit): boolean => {
    const today = getTodayDate();
    return habit.completedDates.includes(today);
  }, []);

  return {
    habits,
    loading,
    error,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    isHabitCompletedToday,
  };
};

