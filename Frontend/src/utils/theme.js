import { useSyncExternalStore } from 'react';

// Must match the inline script in index.html that applies the theme before first paint.
const STORAGE_KEY = 'codelab-theme';
const THEME_NAMES = { dark: 'codelab-dark', light: 'codelab-light' };
const listeners = new Set();

const readTheme = () => (document.documentElement.dataset.theme === THEME_NAMES.light ? 'light' : 'dark');

export const setTheme = (theme) => {
  document.documentElement.dataset.theme = THEME_NAMES[theme] || THEME_NAMES.dark;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Shared so the toggle, the navbar and the Monaco editor all switch together.
export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  return { theme, toggleTheme };
};
