import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CheckCircle2, Menu, Moon, Search, Sun, WifiOff } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ENV } from '../../services/env';
import Badge from '../ui/Badge';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Pipeline healthy',
    desc: 'All Express API health checks passed.',
    time: 'Just now',
  },
  {
    id: 'n2',
    title: 'Prometheus scraping active',
    desc: 'Metrics endpoint /metrics reporting normally.',
    time: '2m ago',
  },
];

export default function Navbar({ onMenuClick, isOnline }) {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [unread, setUnread] = useState(true);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return;
    }
    if (trimmed.includes('health')) {
      navigate('/health');
    } else if (trimmed.includes('metric') || trimmed.includes('chart')) {
      navigate('/metrics');
    } else if (trimmed.includes('setting') || trimmed.includes('theme')) {
      navigate('/settings');
    } else if (trimmed.includes('home')) {
      navigate('/');
    } else if (trimmed.includes('dash')) {
      navigate('/dashboard');
    } else {
      navigate('/users');
    }
    setQuery('');
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" />
        </button>

        <form onSubmit={handleQuickSearch} className="relative hidden w-full max-w-xs md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to users, health, metrics..."
            aria-label="Quick navigation search"
            className="w-full rounded-lg border border-slate-200 bg-slate-50/80 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 transition-colors focus:border-brand-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-900"
          />
        </form>

        <div className="hidden items-center gap-2 xl:flex">
          <Badge tone={ENV.mode === 'production' ? 'success' : 'info'}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {ENV.mode}
          </Badge>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            v{ENV.appVersion}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {!isOnline && (
          <Badge tone="danger">
            <WifiOff className="h-3 w-3" />
            Offline
          </Badge>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setUnread(false);
            }}
            aria-label="Open notifications"
            className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Bell className="h-4 w-4" />
            {unread && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white dark:ring-slate-900"
              />
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Notifications
                  </p>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-[11px] font-medium text-brand-600 hover:underline dark:text-brand-400"
                  >
                    Close
                  </button>
                </div>
                <ul className="mt-2 space-y-2">
                  {INITIAL_NOTIFICATIONS.map((n) => (
                    <li
                      key={n.id}
                      className="flex items-start gap-2.5 rounded-lg p-2 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-800 dark:text-slate-100">
                          {n.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{n.desc}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{n.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-indigo-700 text-xs font-semibold text-white ring-2 ring-brand-500/20"
          title="DevOps Engineer"
          aria-label="User profile"
        >
          DE
        </div>
      </div>
    </header>
  );
}
