/**
 * Custom hook for managing theme (light/dark mode)
 * Persists theme preference to localStorage
 */

import { useState, useEffect } from 'react';
import { ThemeMode } from '../types';
import { themeStorage } from '../services/storage';

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = themeStorage.get();
    setTheme(savedTheme);
    setMounted(true);
    // Apply theme to document
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  /**
   * Toggle between light and dark theme
   */
  const toggleTheme = () => {
    const newTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    themeStorage.save(newTheme);
    
    // Apply theme to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  /**
   * Set theme directly
   */
  const setThemeMode = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    themeStorage.save(newTheme);
    
    // Apply theme to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return {
    theme,
    toggleTheme,
    setThemeMode,
    mounted,
  };
};

