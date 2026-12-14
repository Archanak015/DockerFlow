#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# healthcheck.sh - HTTP Health Probe with Retries & Exponential Backoff Cap
# Usage: ./scripts/healthcheck.sh [URL] [MAX_RETRIES] [SLEEP_SECONDS]
# ==============================================================================

URL="${1:-http://127.0.0.1/health}"
MAX_RETRIES="${2:-10}"
SLEEP_SECONDS="${3:-5}"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log() {
  local level="$1"; shift
  local color="$NC"
  case "$level" in
    INFO)  color="$GREEN" ;;
    WARN)  color="$YELLOW" ;;
    ERROR) color="$RED" ;;
  esac
  printf "%b[%s] [%s] %s%b\n" "$color" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" "$NC"
}

for ((i = 1; i <= MAX_RETRIES; i++)); do
  HTTP_CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "${URL}" || echo "000")"
  if [[ "${HTTP_CODE}" == "200" ]]; then
    log INFO "Health check PASSED (${URL} -> HTTP ${HTTP_CODE}) on attempt ${i}/${MAX_RETRIES}."
    exit 0
  fi
  log WARN "Attempt ${i}/${MAX_RETRIES} failed (${URL} -> HTTP ${HTTP_CODE}). Retrying in ${SLEEP_SECONDS}s..."
  sleep "${SLEEP_SECONDS}"
done

log ERROR "Health check FAILED after ${MAX_RETRIES} attempts for ${URL}."
exit 1
