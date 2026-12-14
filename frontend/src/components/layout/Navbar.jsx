import { Menu, Moon, Sun, WifiOff } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ENV } from '../../services/env';
import Badge from '../ui/Badge';

export default function Navbar({ onMenuClick, isOnline }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <h1 className="text-sm font-semibold text-slate-900 dark:text-white">
            {ENV.appName} Console
          </h1>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Production CI/CD Observability & Management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {!isOnline && (
          <Badge tone="danger">
            <WifiOff className="h-3 w-3" />
            Offline
          </Badge>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-indigo-700 text-xs font-semibold text-white"
          title="DevOps Engineer"
          aria-label="User profile"
        >
          DE
        </div>
      </div>
    </header>
  );
}
