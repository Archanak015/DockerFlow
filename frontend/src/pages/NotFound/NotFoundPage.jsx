import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import Button from '../../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-4 font-mono text-sm font-semibold text-brand-600 dark:text-brand-400">404</p>
      <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h2>
      <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        The route you requested does not exist or may have been moved.
      </p>
      <Link to="/dashboard" className="mt-6">
        <Button>
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}
