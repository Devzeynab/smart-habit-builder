/**
 * Habit Item component for displaying individual habits
 */

import React from 'react';
import { Habit } from '../../types';
import { calculateHabitStats, calculateCurrentStreak } from '../../services/statistics';
import { Edit2, Trash2, Check, Flame } from 'lucide-react';
import { Button } from '../ui/Button';

interface HabitItemProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
}

export const HabitItem: React.FC<HabitItemProps> = ({
  habit,
  isCompleted,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const stats = calculateHabitStats(habit);
  const currentStreak = calculateCurrentStreak(habit);

  // Get color for habit (default to blue if none)
  const habitColor = habit.color || '#3B82F6';

  return (
    <div
      className={`
        p-4 rounded-lg border-2 transition-all duration-200
        ${isCompleted 
          ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700' 
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
        }
        hover:shadow-md
      `}
      style={habit.color ? { borderLeftColor: habitColor, borderLeftWidth: '4px' } : {}}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Main Content */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
              {habit.name}
            </h3>
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              {habit.frequency === 'daily' ? 'Daily' : 'Weekly'}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            {currentStreak > 0 && (
              <div className="flex items-center gap-1">
                <Flame className="text-orange-500" size={16} />
                <span className="font-medium text-orange-600 dark:text-orange-400">
                  {currentStreak} day{currentStreak !== 1 ? 's' : ''}
                </span>
              </div>
            )}
            <span>•</span>
            <span>Longest: {stats.longestStreak} days</span>
            <span>•</span>
            <span>{stats.completionRate}% completion</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Complete Button */}
          <Button
            variant={isCompleted ? 'primary' : 'outline'}
            size="sm"
            onClick={() => onToggle(habit.id)}
            className={isCompleted ? 'bg-green-600 hover:bg-green-700 border-green-600' : ''}
            title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {isCompleted ? (
              <>
                <Check size={16} className="mr-1" />
                Done
              </>
            ) : (
              'Complete'
            )}
          </Button>

          {/* Edit Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(habit)}
            className="p-2"
            title="Edit habit"
          >
            <Edit2 size={16} />
          </Button>

          {/* Delete Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(habit.id)}
            className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            title="Delete habit"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

