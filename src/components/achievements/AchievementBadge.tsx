/**
 * Achievement Badge component for displaying achievements
 */

import React from 'react';
import { Achievement } from '../../types';
import { Card } from '../ui/Card';
import { Lock, Trophy } from 'lucide-react';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  const isUnlocked = achievement.unlockedAt !== null;

  return (
    <Card
      className={`
        text-center transition-all duration-200
        ${isUnlocked 
          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-300 dark:border-yellow-700' 
          : 'opacity-60 bg-gray-50 dark:bg-gray-800'
        }
      `}
    >
      <div className="flex flex-col items-center">
        <div
          className={`
            text-4xl mb-2 transition-transform duration-200
            ${isUnlocked ? 'scale-110' : 'grayscale'}
          `}
        >
          {achievement.icon}
        </div>
        {isUnlocked ? (
          <Trophy className="text-yellow-500 mb-2" size={20} />
        ) : (
          <Lock className="text-gray-400 mb-2" size={20} />
        )}
        <h3
          className={`
            font-semibold mb-1
            ${isUnlocked 
              ? 'text-gray-900 dark:text-white' 
              : 'text-gray-500 dark:text-gray-400'
            }
          `}
        >
          {achievement.name}
        </h3>
        <p
          className={`
            text-sm mb-2
            ${isUnlocked 
              ? 'text-gray-600 dark:text-gray-300' 
              : 'text-gray-400 dark:text-gray-500'
            }
          `}
        >
          {achievement.description}
        </p>
        {!isUnlocked && (
          <p className="text-xs text-gray-400 dark:text-gray-500 italic">
            {achievement.requirement}
          </p>
        )}
        {isUnlocked && achievement.unlockedAt && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </Card>
  );
};

