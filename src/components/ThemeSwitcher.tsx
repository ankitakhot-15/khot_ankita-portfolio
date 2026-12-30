import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../utils/theme';

interface ThemeSwitcherProps {
  currentTheme: ThemeMode;
  onToggleTheme: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  currentTheme,
  onToggleTheme,
}) => {
  const isDark = currentTheme === 'dark';

  return (
    <button
      onClick={onToggleTheme}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-900 light-theme-switcher border border-slate-800 hover:border-teal-500/50 text-slate-200 hover:text-white transition-all flex items-center gap-2 text-xs font-mono shadow-sm group"
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
          <span className="hidden md:inline font-sans font-medium text-slate-300">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-indigo-500 group-hover:-rotate-12 transition-transform" />
          <span className="hidden md:inline font-sans font-medium text-slate-700">Dark</span>
        </>
      )}
    </button>
  );
};
