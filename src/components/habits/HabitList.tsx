/**
 * Habit List component displaying all habits
 */

import React from 'react';
import { Habit } from '../../types';
import { HabitItem } from './HabitItem';
import { Card } from '../ui/Card';

interface HabitListProps {
  habits: Habit[];
  isHabitCompleted: (habit: Habit) => boolean;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export const HabitList: React.FC<HabitListProps> = ({
  habits,
  isHabitCompleted,
  onToggle,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </Card>
    );
  }

  if (habits.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
            No habits yet. Create your first habit to get started!
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Track your daily or weekly habits and build consistency.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          isCompleted={isHabitCompleted(habit)}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

