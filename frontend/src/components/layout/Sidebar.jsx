import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BookOpen,
  Container,
  ExternalLink,
  Github,
  Home,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { ENV } from '../../services/env';
import { cn } from '../../utils/formatters';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/health', label: 'Health', icon: Activity },
  { to: '/metrics', label: 'Metrics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const EXTERNAL_ITEMS = [
  { href: `${ENV.apiBaseUrl}/api-docs`, label: 'API Docs', icon: BookOpen },
  { href: ENV.githubUrl, label: 'GitHub Repo', icon: Github },
];

export default function Sidebar({ open, onClose, collapsed = false, onToggleCollapse }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Primary navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200/80 bg-white transition-all duration-200 lg:static lg:translate-x-0 dark:border-slate-800/80 dark:bg-slate-950',
          collapsed ? 'lg:w-[76px] w-64' : 'w-64',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-4 dark:border-slate-800/80">
          <NavLink
            to="/"
            onClick={onClose}
            className={cn('flex items-center gap-2.5 overflow-hidden', collapsed && 'lg:mx-auto')}
            title={ENV.appName}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-700 text-white shadow-sm shadow-brand-600/30">
              <Container className="h-5 w-5" />
            </div>
            <div className={cn('min-w-0 transition-opacity', collapsed && 'lg:hidden')}>
              <p className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                {ENV.appName}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                CI/CD Platform
              </p>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          <p
            className={cn(
              'px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400',
              collapsed && 'lg:hidden',
            )}
          >
            Platform
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
                  collapsed && 'lg:justify-center lg:px-0',
                  isActive
                    ? 'bg-brand-50 text-brand-700 shadow-sm shadow-brand-500/5 dark:bg-brand-500/15 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-600 dark:bg-brand-400"
                    />
                  )}
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105',
                      isActive && 'text-brand-600 dark:text-brand-400',
                    )}
                  />
                  <span className={cn('truncate', collapsed && 'lg:hidden')}>{label}</span>
                </>
              )}
            </NavLink>
          ))}

          <p
            className={cn(
              'px-3 pb-1.5 pt-5 text-[10px] font-semibold uppercase tracking-widest text-slate-400',
              collapsed && 'lg:hidden',
            )}
          >
            Resources
          </p>
          {EXTERNAL_ITEMS.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              title={collapsed ? label : undefined}
              className={cn(
                'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white',
                collapsed && 'lg:justify-center lg:px-0',
              )}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                <span className={cn('truncate', collapsed && 'lg:hidden')}>{label}</span>
              </span>
              <ExternalLink
                className={cn('h-3.5 w-3.5 opacity-60', collapsed && 'lg:hidden')}
              />
            </a>
          ))}
        </nav>

        <div className="border-t border-slate-200/80 p-3 dark:border-slate-800/80">
          {!collapsed && (
            <div className="mb-2 hidden rounded-lg border border-slate-200/70 bg-slate-50/80 px-3 py-2 text-xs lg:block dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  v{ENV.appVersion}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                Docker • Jenkins • Actions
              </p>
            </div>
          )}

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <>
                  <PanelLeftClose className="h-4 w-4" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
