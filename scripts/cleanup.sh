#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# cleanup.sh - Safe Cleanup of Unused Docker Artifacts & Old Logs
# Usage: ./scripts/cleanup.sh [RETENTION_DAYS]
# ==============================================================================

RETENTION_DAYS="${1:-14}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

log() {
  local level="$1"; shift
  local color="$GREEN"
  [[ "$level" == "ERROR" ]] && color="$RED"
  printf "%b[%s] [%s] %s%b\n" "$color" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" "$NC"
}

if ! [[ "${RETENTION_DAYS}" =~ ^[0-9]+$ ]]; then
  log ERROR "RETENTION_DAYS must be a non-negative integer."
  exit 1
fi

command -v docker >/dev/null 2>&1 || { log ERROR "Docker CLI is not installed."; exit 1; }

log INFO "Pruning dangling Docker images and stopped containers..."
docker container prune -f
docker image prune -f
docker builder prune -f --filter "until=168h"

if [[ -d "${ROOT_DIR}/logs" ]]; then
  log INFO "Removing local deployment logs older than ${RETENTION_DAYS} days..."
  find "${ROOT_DIR}/logs" -type f -name "*.log" -mtime "+${RETENTION_DAYS}" -delete
fi

log INFO "Cleanup completed successfully."
