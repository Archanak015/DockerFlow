import { useCallback } from 'react';
import { Activity, Clock, Cpu, HardDrive, RefreshCw, Server, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { systemService } from '../../services/api';
import { usePolling } from '../../hooks/usePolling';
import { formatTimestamp, formatUptime } from '../../utils/formatters';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { SkeletonCard } from '../../components/ui/Loader';
import { ErrorBanner } from '../../components/common/FeedbackStates';

export default function HealthPage() {
  const fetchHealth = useCallback(() => systemService.getHealth(), []);
  const { data, loading, error, lastUpdated, refetch } = usePolling(fetchHealth, 10000);

  const isHealthy = data?.status === 'ok';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            System Health
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Auto-refreshes every 10 seconds from <code className="font-mono">GET /health</code>
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={refetch}>
          <RefreshCw className="h-3.5 w-3.5" />
          Check Now
        </Button>
      </div>

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        data && (
          <>
            <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span
                  className={`h-3.5 w-3.5 rounded-full ${isHealthy ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}
                />
                <div>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    API Status: {isHealthy ? 'Healthy' : data.status}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Last checked: {formatTimestamp(data.timestamp || lastUpdated)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge tone={data.checks?.liveness === 'ok' ? 'success' : 'danger'}>
                  Liveness: {data.checks?.liveness}
                </Badge>
                <Badge tone={data.checks?.readiness === 'ok' ? 'success' : 'warning'}>
                  Readiness: {data.checks?.readiness}
                </Badge>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Uptime', value: formatUptime(data.uptimeSeconds), icon: Clock },
                { label: 'Environment', value: data.environment, icon: Server },
                { label: 'Node Version', value: data.nodeVersion, icon: Terminal },
                {
                  label: 'Memory (RSS / Heap)',
                  value: `${data.memory?.rssMB ?? 0} MB / ${data.memory?.heapUsedMB ?? 0} MB`,
                  icon: HardDrive,
                },
                {
                  label: 'CPU (User / System)',
                  value: `${data.cpu?.userMs ?? 0} ms / ${data.cpu?.systemMs ?? 0} ms`,
                  icon: Cpu,
                },
                { label: 'Hostname / PID', value: `${data.hostname} (${data.pid})`, icon: Activity },
              ].map(({ label, value, icon: Icon }) => (
                <Card key={label}>
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <Icon className="h-4 w-4 text-brand-500" />
                    {label}
                  </div>
                  <p className="mt-2 font-mono text-lg font-semibold text-slate-900 dark:text-white">
                    {value}
                  </p>
                </Card>
              ))}
            </div>
          </>
        )
      )}
    </motion.div>
  );
}
