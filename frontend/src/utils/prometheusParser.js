/**
 * Parses Prometheus text exposition output from GET /metrics into structured
 * dashboard-friendly numbers and chart series.
 */
export function parsePrometheusMetrics(rawText = '') {
  const lines = rawText.split('\n');
  let totalRequests = 0;
  let activeRequests = 0;
  let userCount = 0;
  let cpuSeconds = 0;
  let residentMemoryBytes = 0;
  let eventLoopLagSeconds = 0;
  let durationSum = 0;
  let durationCount = 0;
  const statusMap = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const match = trimmed.match(/^([a-zA-Z_:][a-zA-Z0-9_:]*)(?:\{([^}]*)\})?\s+([0-9eE.+-]+)$/);
    if (!match) {
      continue;
    }

    const [, name, labelsRaw = '', valueRaw] = match;
    const value = Number.parseFloat(valueRaw);
    if (Number.isNaN(value)) {
      continue;
    }

    if (name === 'http_requests_total') {
      totalRequests += value;
      const statusMatch = labelsRaw.match(/status_code="([^"]+)"/);
      const code = statusMatch ? statusMatch[1] : 'unknown';
      statusMap[code] = (statusMap[code] || 0) + value;
    } else if (name === 'http_requests_in_flight') {
      activeRequests = value;
    } else if (name === 'app_users_total') {
      userCount = value;
    } else if (name === 'node_app_process_cpu_seconds_total') {
      cpuSeconds = value;
    } else if (name === 'node_app_process_resident_memory_bytes') {
      residentMemoryBytes = value;
    } else if (name === 'node_app_nodejs_eventloop_lag_seconds') {
      eventLoopLagSeconds = value;
    } else if (name === 'http_request_duration_seconds_sum') {
      durationSum += value;
    } else if (name === 'http_request_duration_seconds_count') {
      durationCount += value;
    }
  }

  const avgResponseTimeMs =
    durationCount > 0 ? Number(((durationSum / durationCount) * 1000).toFixed(2)) : 0;

  const statusBreakdown = Object.entries(statusMap)
    .map(([status, count]) => ({ status: `HTTP ${status}`, count }))
    .sort((a, b) => a.status.localeCompare(b.status));

  return {
    totalRequests,
    activeRequests,
    userCount,
    cpuSeconds: Number(cpuSeconds.toFixed(2)),
    memoryMB: Number((residentMemoryBytes / 1024 / 1024).toFixed(2)),
    eventLoopLagMs: Number((eventLoopLagSeconds * 1000).toFixed(2)),
    avgResponseTimeMs,
    statusBreakdown,
  };
}
