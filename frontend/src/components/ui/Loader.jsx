import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/formatters';

export function Spinner({ className }) {
  return <Loader2 className={cn('h-5 w-5 animate-spin text-brand-600', className)} />;
}

export function PageLoader({ label = 'Loading...' }) {
  return (
    <div
      className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-sm text-slate-500 dark:text-slate-400"
      role="status"
    >
      <Spinner className="h-7 w-7" />
      <span>{label}</span>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-7 w-20 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-3 w-32 rounded bg-slate-100 dark:bg-slate-800/60" />
    </div>
  );
}
