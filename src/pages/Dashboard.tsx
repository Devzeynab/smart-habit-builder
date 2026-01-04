/**
 * Dashboard Page - Main habit tracking interface
 */

import React, { useState } from 'react';
import { useHabits } from '../hooks/useHabits';
import { Habit } from '../types';
import { HabitList } from '../components/habits/HabitList';
import { HabitForm } from '../components/habits/HabitForm';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Plus, Target, Flame, CheckCircle } from 'lucide-react';
import { calculateHabitStats } from '../services/statistics';

export const Dashboard: React.FC = () => {
  const {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    isHabitCompletedToday,
    loading,
  } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle form submission (add or update)
   */
  const handleSubmit = async (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => {
    setIsSubmitting(true);
    try {
      if (editingHabit) {
        await updateHabit(editingHabit.id, habitData);
      } else {
        await addHabit(habitData);
      }
      setIsModalOpen(false);
      setEditingHabit(undefined);
    } catch (error) {
      console.error('Failed to save habit:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle edit button click
   */
  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  /**
   * Handle delete button click
   */
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      try {
        await deleteHabit(id);
      } catch (error) {
        console.error('Failed to delete habit:', error);
      }
    }
  };

  /**
   * Open modal for adding new habit
   */
  const handleAddClick = () => {
    setEditingHabit(undefined);
    setIsModalOpen(true);
  };

  /**
   * Close modal and reset state
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingHabit(undefined);
  };

  // Calculate statistics
  const completedToday = habits.filter(h => isHabitCompletedToday(h)).length;
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
  
  const allStats = habits.map(h => calculateHabitStats(h));
  const maxStreak = allStats.length > 0 
    ? Math.max(...allStats.map(s => s.currentStreak))
    : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Habits</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your daily progress and build consistency
          </p>
        </div>
        <Button variant="primary" onClick={handleAddClick}>
          <Plus size={20} className="mr-2" />
          New Habit
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed Today</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {completedToday} / {totalHabits}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {completionRate}%
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Target className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {maxStreak} days
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <Flame className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Habit List */}
      <HabitList
        habits={habits}
        isHabitCompleted={isHabitCompletedToday}
        onToggle={toggleHabitCompletion}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={loading}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingHabit ? 'Edit Habit' : 'Create New Habit'}
        size="md"
      >
        <HabitForm
          habit={editingHabit}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={isSubmitting}
        />
      </Modal>
    </div>
  );
};

