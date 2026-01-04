/**
 * Habit Form component for adding/editing habits
 */

import React, { useState, useEffect } from 'react';
import { Habit, HabitFrequency } from '../../types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface HabitFormProps {
  habit?: Habit;
  onSubmit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const FREQUENCY_OPTIONS: { value: HabitFrequency; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
];

// Color options for habits
const COLOR_OPTIONS = [
  { value: '', label: 'Default' },
  { value: '#3B82F6', label: 'Blue' },
  { value: '#10B981', label: 'Green' },
  { value: '#F59E0B', label: 'Orange' },
  { value: '#EF4444', label: 'Red' },
  { value: '#8B5CF6', label: 'Purple' },
  { value: '#EC4899', label: 'Pink' },
  { value: '#06B6D4', label: 'Cyan' },
];

export const HabitForm: React.FC<HabitFormProps> = ({
  habit,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    frequency: 'daily' as HabitFrequency,
    color: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Populate form if editing
  useEffect(() => {
    if (habit) {
      setFormData({
        name: habit.name,
        frequency: habit.frequency,
        color: habit.color || '',
      });
    }
  }, [habit]);

  /**
   * Validate form data
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Habit name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Habit name must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      frequency: formData.frequency,
      color: formData.color || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Habit Name"
        type="text"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
        placeholder="e.g., Exercise, Read, Meditate"
        required
      />

      <Select
        label="Frequency"
        value={formData.frequency}
        onChange={e =>
          setFormData({ ...formData, frequency: e.target.value as HabitFrequency })
        }
        options={FREQUENCY_OPTIONS}
        error={errors.frequency}
        required
      />

      <Select
        label="Color (Optional)"
        value={formData.color}
        onChange={e => setFormData({ ...formData, color: e.target.value })}
        options={COLOR_OPTIONS}
        helperText="Choose a color to visually distinguish this habit"
      />

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          className="flex-1"
        >
          {habit ? 'Update Habit' : 'Create Habit'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

