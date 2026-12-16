import { memo } from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { cn } from '../../utils/formatters';

const ICON_TONES = {
  brand: 'bg-brand-50 text-brand-600 ring-brand-500/15 dark:bg-brand-500/10 dark:text-brand-400',
  emerald:
    'bg-emerald-50 text-emerald-600 ring-emerald-500/15 dark:bg-emerald-500/10 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 ring-amber-500/15 dark:bg-amber-500/10 dark:text-amber-400',
  sky: 'bg-sky-50 text-sky-600 ring-sky-500/15 dark:bg-sky-500/10 dark:text-sky-400',
  rose: 'bg-rose-50 text-rose-600 ring-rose-500/15 dark:bg-rose-500/10 dark:text-rose-400',
};

const BAR_TONES = {
  brand: 'bg-brand-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  rose: 'bg-rose-500',
};

const ACCENT_TOP = {
  brand: 'from-brand-500/60 via-brand-400/20 to-transparent',
  emerald: 'from-emerald-500/60 via-emerald-400/20 to-transparent',
  amber: 'from-amber-500/60 via-amber-400/20 to-transparent',
  sky: 'from-sky-500/60 via-sky-400/20 to-transparent',
  rose: 'from-rose-500/60 via-rose-400/20 to-transparent',
};

const StatCard = memo(function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'brand',
  trend,
  progress,
  delay = 0,
}) {
  const clampedProgress =
    typeof progress === 'number' ? Math.max(0, Math.min(100, progress)) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22, delay }}
    >
      <Card className="relative overflow-hidden transition-all duration-200 hover:border-slate-300 hover:shadow-md dark:hover:border-slate-700">
        <div
          aria-hidden="true"
          className={cn('absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r', ACCENT_TOP[tone])}
        />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {title}
              </p>
              {trend && (
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {trend}
                </span>
              )}
            </div>
            <p className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {value}
            </p>
            {subtitle && (
              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
          {Icon && (
            <div className={cn('shrink-0 rounded-xl p-2.5 ring-1 ring-inset', ICON_TONES[tone])}>
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>

        {clampedProgress !== null && (
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${clampedProgress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={cn('h-full rounded-full', BAR_TONES[tone])}
            />
          </div>
        )}
      </Card>
    </motion.div>
  );
});

export default StatCard;
