import { ENV } from '../../services/env';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 px-4 py-4 text-xs text-slate-500 sm:px-6 dark:border-slate-800/80 dark:text-slate-400">
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {ENV.appName} • Enterprise CI/CD Platform
        </p>
        <p className="font-mono text-[11px]">React 19 • Vite • Tailwind • Express • Prometheus</p>
      </div>
    </footer>
  );
}
