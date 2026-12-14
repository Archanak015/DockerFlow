import { cn } from '../../utils/formatters';

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow dark:border-slate-800 dark:bg-slate-900/90',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
