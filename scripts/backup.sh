#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# backup.sh - Backup Docker Named Volumes & Runtime Configuration
# Usage: ./scripts/backup.sh [BACKUP_DIR]
# ==============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
BACKUP_ROOT="${1:-${ROOT_DIR}/backups}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BACKUP_DIR="${BACKUP_ROOT}/backup-${TIMESTAMP}"

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

log() {
  local level="$1"; shift
  local color="$GREEN"
  [[ "$level" == "ERROR" ]] && color="$RED"
  printf "%b[%s] [%s] %s%b\n" "$color" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" "$NC"
}

command -v docker >/dev/null 2>&1 || { log ERROR "Docker CLI is not installed."; exit 1; }
mkdir -p "${BACKUP_DIR}"

log INFO "Creating backup archive in ${BACKUP_DIR}"

# Backup key configs
tar -czf "${BACKUP_DIR}/configs.tar.gz" -C "${ROOT_DIR}" \
  docker-compose.yml docker-compose.prod.yml nginx monitoring 2>/dev/null || true

# Backup named Docker volumes
VOLUMES=("jenkins_home" "prometheus_data" "grafana_data" "app_logs")
for vol in "${VOLUMES[@]}"; do
  FULL_VOL="$(docker volume ls -q --filter "name=${vol}" | head -n 1 || true)"
  if [[ -n "${FULL_VOL}" ]]; then
    log INFO "Backing up volume: ${FULL_VOL}"
    docker run --rm \
      -v "${FULL_VOL}:/source:ro" \
      -v "${BACKUP_DIR}:/backup" \
      alpine:3.20 tar -czf "/backup/${vol}.tar.gz" -C /source .
  fi
done

log INFO "Backup completed: ${BACKUP_DIR}"
