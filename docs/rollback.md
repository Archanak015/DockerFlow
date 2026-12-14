# Rollback Runbook

## When to Roll Back

Trigger a rollback if any of the following occur after deployment:
- `/health` fails or returns `503` repeatedly.
- Smoke tests fail in Jenkins or GitHub Actions.
- Grafana/Prometheus triggers `ApiServiceDown` or `HighHttpErrorRate`.

## Automated Rollback

Jenkins automatically executes `./scripts/rollback.sh <PREVIOUS_TAG>` in its `post.failure` block when `AUTO_ROLLBACK=true`.

## Manual Rollback

```bash
# Roll back to the last recorded previous tag (.previous_tag)
./scripts/rollback.sh

# Or roll back to an explicit known-good tag
./scripts/rollback.sh v1.0.0
```

## Verification Steps

1. Confirm container health: `docker compose ps`
2. Probe health endpoint: `./scripts/healthcheck.sh http://127.0.0.1/health 10 5`
3. Inspect logs: `docker compose logs --tail=100 app nginx`
4. Verify metrics return to baseline in Grafana (`http://localhost:3001`).
