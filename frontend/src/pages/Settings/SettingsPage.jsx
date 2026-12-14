import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ENV } from '../../services/env';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-3xl space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Configure appearance and inspect runtime build information
        </p>
      </div>

      <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Appearance</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Switch between Light Mode and Dark Mode. Your preference is saved in Local Storage.
          </p>
        </div>
        <Button variant="secondary" onClick={toggleTheme}>
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {isDark ? 'Switch to Light' : 'Switch to Dark'}
        </Button>
      </Card>

      <Card className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          Application & Build Information
        </h3>
        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Application Name</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">{ENV.appName}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Version</dt>
            <dd className="mt-1 font-mono font-medium text-slate-900 dark:text-white">
              v{ENV.appVersion}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
            <dt className="text-xs text-slate-500 dark:text-slate-400">API Base URL</dt>
            <dd className="mt-1 font-mono text-xs text-slate-900 dark:text-white">
              {ENV.apiBaseUrl}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Build Mode</dt>
            <dd className="mt-1">
              <Badge tone={ENV.mode === 'production' ? 'success' : 'info'}>{ENV.mode}</Badge>
            </dd>
          </div>
        </dl>
      </Card>
    </motion.div>
  );
}
