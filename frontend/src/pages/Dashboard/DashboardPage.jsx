import { useCallback } from 'react';
import {
  Activity,
  Clock,
  Cpu,
  HardDrive,
  RefreshCw,
  Server,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { systemService, userService } from '../../services/api';
import { parsePrometheusMetrics } from '../../utils/prometheusParser';
import { formatTimestamp, formatUptime } from '../../utils/formatters';
import { usePolling } from '../../hooks/usePolling';
import StatCard from '../../components/cards/StatCard';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { SkeletonCard } from '../../components/ui/Loader';
import { ErrorBanner } from '../../components/common/FeedbackStates';

export default function DashboardPage() {
  const fetchOverview = useCallback(async () => {
    const [health, usersRes, metricsRaw] = await Promise.all([
      systemService.getHealth(),
      userService.getAll(),
      systemService.getMetricsText(),
    ]);
    return {
      health,
      usersCount: usersRes.data?.length ?? 0,
      metrics: parsePrometheusMetrics(metricsRaw),
    };
  }, []);

  const { data, loading, error, lastUpdated, refetch } = usePolling(fetchOverview, 10000);

  const isHealthy = data?.health?.status === 'ok';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Dashboard
            </h2>
            <Badge tone={isHealthy || loading ? 'success' : 'danger'}>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
              {loading ? 'Connecting' : isHealthy ? 'All Systems Operational' : 'Degraded'}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Live overview of backend health, traffic, and system resources
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Updated {formatTimestamp(lastUpdated)}
            </span>
          )}
          <Button variant="secondary" size="sm" onClick={refetch}>
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        data && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="API Status"
                value={isHealthy ? 'Online' : 'Degraded'}
                subtitle={`Env: ${data.health.environment}`}
                trend={isHealthy ? 'Live' : 'Alert'}
                progress={isHealthy ? 100 : 35}
                icon={Server}
                tone={isHealthy ? 'emerald' : 'rose'}
                delay={0}
              />
              <StatCard
                title="Total Users"
                value={data.usersCount}
                subtitle="Active records in store"
                trend="CRUD"
                icon={Users}
                tone="brand"
                delay={0.04}
              />
              <StatCard
                title="CPU Time"
                value={`${data.health.cpu?.userMs ?? 0} ms`}
                subtitle={`System: ${data.health.cpu?.systemMs ?? 0} ms`}
                trend="Node"
                icon={Cpu}
                tone="sky"
                delay={0.08}
              />
              <StatCard
                title="Memory (RSS)"
                value={`${data.health.memory?.rssMB ?? 0} MB`}
                subtitle={`Heap used: ${data.health.memory?.heapUsedMB ?? 0} MB`}
                progress={Math.min(100, ((data.health.memory?.rssMB ?? 0) / 512) * 100)}
                icon={HardDrive}
                tone="amber"
                delay={0.12}
              />
              <StatCard
                title="Uptime"
                value={formatUptime(data.health.uptimeSeconds)}
                subtitle={`PID: ${data.health.pid}`}
                icon={Clock}
                tone="emerald"
                delay={0.16}
              />
              <StatCard
                title="Active Requests"
                value={data.metrics.activeRequests}
                subtitle={`Total served: ${data.metrics.totalRequests}`}
                trend="Live"
                icon={Zap}
                tone="brand"
                delay={0.2}
              />
              <StatCard
                title="Avg Latency"
                value={`${data.metrics.avgResponseTimeMs} ms`}
                subtitle={`Event loop lag: ${data.metrics.eventLoopLagMs} ms`}
                progress={Math.min(100, Math.max(8, (data.metrics.avgResponseTimeMs / 250) * 100))}
                icon={Activity}
                tone="sky"
                delay={0.24}
              />
              <StatCard
                title="API Version"
                value={`v${data.health.version}`}
                subtitle={`Node ${data.health.nodeVersion}`}
                icon={Server}
                tone="emerald"
                delay={0.28}
              />
            </div>

            <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Liveness & Readiness Checks
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Service automatically refreshes every 10 seconds from{' '}
                  <code className="font-mono">GET /health</code> and{' '}
                  <code className="font-mono">GET /metrics</code>.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge tone={data.health.checks?.liveness === 'ok' ? 'success' : 'danger'}>
                  Liveness: {data.health.checks?.liveness}
                </Badge>
                <Badge tone={data.health.checks?.readiness === 'ok' ? 'success' : 'warning'}>
                  Readiness: {data.health.checks?.readiness}
                </Badge>
              </div>
            </Card>
          </>
        )
      )}
    </motion.div>
  );
}
