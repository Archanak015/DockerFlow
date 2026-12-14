import { memo } from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { cn } from '../../utils/formatters';

const ICON_TONES = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  sky: 'bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400',
};

const StatCard = memo(function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'brand',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay }}
    >
      <Card className="hover:shadow-md dark:hover:border-slate-700">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <p className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {value}
            </p>
            {subtitle && (
              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
          {Icon && (
            <div className={cn('rounded-xl p-2.5 shrink-0', ICON_TONES[tone])}>
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
});

export default StatCard;
