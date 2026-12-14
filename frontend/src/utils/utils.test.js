import { parsePrometheusMetrics } from './prometheusParser';
import { formatUptime, formatTimestamp, cn } from './formatters';

describe('prometheusParser', () => {
  test('parses Prometheus exposition text into structured metrics', () => {
    const sample = `
# HELP http_requests_total Total requests
http_requests_total{method="GET",route="/health",status_code="200"} 12
http_requests_total{method="GET",route="/users",status_code="200"} 8
http_requests_total{method="GET",route="/missing",status_code="404"} 2
http_requests_in_flight 3
app_users_total 5
node_app_process_cpu_seconds_total 1.25
node_app_process_resident_memory_bytes 52428800
node_app_nodejs_eventloop_lag_seconds 0.004
http_request_duration_seconds_sum 0.44
http_request_duration_seconds_count 22
    `;

    const result = parsePrometheusMetrics(sample);
    expect(result.totalRequests).toBe(22);
    expect(result.activeRequests).toBe(3);
    expect(result.userCount).toBe(5);
    expect(result.cpuSeconds).toBe(1.25);
    expect(result.memoryMB).toBe(50);
    expect(result.eventLoopLagMs).toBe(4);
    expect(result.avgResponseTimeMs).toBe(20);
    expect(result.statusBreakdown).toEqual([
      { status: 'HTTP 200', count: 20 },
      { status: 'HTTP 404', count: 2 },
    ]);
  });

  test('handles empty input gracefully', () => {
    const result = parsePrometheusMetrics('');
    expect(result.totalRequests).toBe(0);
    expect(result.avgResponseTimeMs).toBe(0);
    expect(result.statusBreakdown).toEqual([]);
  });
});

describe('formatters', () => {
  test('formats uptime across seconds, minutes, hours, and days', () => {
    expect(formatUptime(45)).toBe('45s');
    expect(formatUptime(125)).toBe('2m 5s');
    expect(formatUptime(3665)).toBe('1h 1m 5s');
    expect(formatUptime(90061)).toBe('1d 1h 1m');
  });

  test('formats valid and invalid timestamps safely', () => {
    expect(formatTimestamp('')).toBe('—');
    expect(formatTimestamp('not-a-date')).toBe('—');
    expect(formatTimestamp('2026-01-10T09:00:00.000Z')).not.toBe('—');
  });

  test('cn combines truthy class names', () => {
    expect(cn('a', false, null, 'b', undefined, 'c')).toBe('a b c');
  });
});
