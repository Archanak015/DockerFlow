import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { systemService } from '../../services/api';
import { parsePrometheusMetrics } from '../../utils/prometheusParser';
import { usePolling } from '../../hooks/usePolling';
import Button from '../../components/ui/Button';
import { SkeletonChart } from '../../components/ui/Loader';
import { ErrorBanner } from '../../components/common/FeedbackStates';
import {
  MultiLineChartCard,
  StatusBarChartCard,
  TimeSeriesChartCard,
} from '../../components/charts/MetricsCharts';

const MAX_POINTS = 15;

export default function MetricsPage() {
  const [history, setHistory] = useState([]);

  const fetchMetrics = useCallback(async () => {
    const raw = await systemService.getMetricsText();
    return parsePrometheusMetrics(raw);
  }, []);

  const { data, loading, error, refetch } = usePolling(fetchMetrics, 5000);

  useEffect(() => {
    if (!data) {
      return;
    }
    const label = new Date().toLocaleTimeString([], {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setHistory((prev) => [
      ...prev.slice(-(MAX_POINTS - 1)),
      {
        time: label,
        totalRequests: data.totalRequests,
        avgResponseTimeMs: data.avgResponseTimeMs,
        memoryMB: data.memoryMB,
        cpuSeconds: data.cpuSeconds,
        userCount: data.userCount,
      },
    ]);
  }, [data]);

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
            Prometheus Metrics
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Live charts parsed from <code className="font-mono">GET /metrics</code> every 5 seconds
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={refetch}>
          <RefreshCw className="h-3.5 w-3.5" />
          Sample Now
        </Button>
      </div>

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {loading && !data ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SkeletonChart />
          <SkeletonChart />
          <SkeletonChart />
          <SkeletonChart />
        </div>
      ) : (
        data && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <TimeSeriesChartCard
              title="Total HTTP Requests"
              data={history}
              dataKey="totalRequests"
              color="#6366f1"
            />
            <TimeSeriesChartCard
              title="Average Response Time (ms)"
              data={history}
              dataKey="avgResponseTimeMs"
              color="#f59e0b"
              unit="ms"
            />
            <MultiLineChartCard
              title="CPU Time (s) & Memory RSS (MB)"
              data={history}
              lines={[
                { dataKey: 'memoryMB', name: 'Memory (MB)', color: '#0ea5e9' },
                { dataKey: 'cpuSeconds', name: 'CPU (s)', color: '#ec4899' },
              ]}
            />
            <StatusBarChartCard
              title="HTTP Requests by Status Code"
              data={data.statusBreakdown.length ? data.statusBreakdown : [{ status: 'No data', count: 0 }]}
            />
            <div className="lg:col-span-2">
              <TimeSeriesChartCard
                title="Active User Count"
                data={history}
                dataKey="userCount"
                color="#10b981"
              />
            </div>
          </div>
        )
      )}
    </motion.div>
  );
}
