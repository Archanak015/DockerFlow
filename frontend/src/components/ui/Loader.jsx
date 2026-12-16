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
      aria-live="polite"
    >
      <Spinner className="h-7 w-7" />
      <span>{label}</span>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="skeleton-shimmer h-3 w-24 rounded-md" />
          <div className="skeleton-shimmer h-7 w-20 rounded-md" />
          <div className="skeleton-shimmer h-3 w-32 rounded-md" />
        </div>
        <div className="skeleton-shimmer h-10 w-10 rounded-xl" />
      </div>
      <div className="skeleton-shimmer mt-4 h-1.5 w-full rounded-full" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div aria-hidden="true" className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer h-8 w-8 rounded-full" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer h-3.5 w-32 rounded-md" />
              <div className="skeleton-shimmer h-3 w-44 rounded-md" />
            </div>
          </div>
          <div className="skeleton-shimmer hidden h-5 w-16 rounded-full sm:block" />
          <div className="skeleton-shimmer hidden h-3.5 w-28 rounded-md md:block" />
          <div className="flex gap-1.5">
            <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
            <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="skeleton-shimmer mb-4 h-4 w-40 rounded-md" />
      <div className="skeleton-shimmer h-64 w-full rounded-lg" />
    </div>
  );
}
