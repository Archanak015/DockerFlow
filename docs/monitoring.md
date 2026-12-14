# Monitoring & Alerting Guide

## Metrics Stack

- **Application Metrics**: Exposed at `http://app:3000/metrics` (and via Nginx at `/metrics`) using `prom-client`.
- **Prometheus**: Scrapes the API every 10s, evaluates `monitoring/alert.rules.yml` every 15s, retains data for 15 days.
- **Grafana**: Pre-provisioned with the Prometheus datasource and the **CI/CD API Observability Overview** dashboard under the `Production` folder.

## Key Metrics Collected

| Metric | Type | Purpose |
| :--- | :--- | :--- |
| `http_requests_total` | Counter | Request volume by method, route, and status code |
| `http_request_duration_seconds` | Histogram | P50 / P95 / P99 latency distribution |
| `http_requests_in_flight` | Gauge | Active concurrent HTTP requests |
| `app_users_total` | Gauge | Total users in the store |
| `node_app_process_cpu_seconds_total` | Counter | Node.js CPU consumption |
| `node_app_process_resident_memory_bytes` | Gauge | Node.js RSS memory usage |
| `node_app_nodejs_eventloop_lag_seconds` | Gauge | Event loop saturation |

## Alert Rules

Configured in `monitoring/alert.rules.yml`:

- `ApiServiceDown` (`critical`): API unreachable for > 1 minute.
- `HighHttpErrorRate` (`warning`): 5xx error ratio exceeds 5% over 5 minutes.
- `HighApiLatencyP95` (`warning`): P95 latency exceeds 1s for 5 minutes.
- `HighMemoryUsage` (`warning`): RSS memory exceeds 400MB for 5 minutes.
