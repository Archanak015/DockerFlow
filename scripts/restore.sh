#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# restore.sh - Restore Docker Named Volumes from a Backup Directory
# Usage: ./scripts/restore.sh <BACKUP_DIR>
# ==============================================================================

BACKUP_DIR="${1:-}"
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

if [[ -z "${BACKUP_DIR}" || ! -d "${BACKUP_DIR}" ]]; then
  log ERROR "Usage: $0 <path-to-backup-directory>"
  exit 1
fi

command -v docker >/dev/null 2>&1 || { log ERROR "Docker CLI is not installed."; exit 1; }

log WARN "Restoring Docker volumes from ${BACKUP_DIR}"

for archive in "${BACKUP_DIR}"/*.tar.gz; do
  [[ -e "${archive}" ]] || continue
  BASE="$(basename "${archive}" .tar.gz)"
  if [[ "${BASE}" == "configs" ]]; then
    log INFO "Skipping configs.tar.gz (restore manually after review)."
    continue
  fi

  FULL_VOL="$(docker volume ls -q --filter "name=${BASE}" | head -n 1 || true)"
  if [[ -z "${FULL_VOL}" ]]; then
    log WARN "Volume matching '${BASE}' not found; skipping."
    continue
  fi

  log INFO "Restoring ${archive} -> volume ${FULL_VOL}"
  docker run --rm \
    -v "${FULL_VOL}:/target" \
    -v "${BACKUP_DIR}:/backup:ro" \
    alpine:3.20 sh -c "rm -rf /target/* && tar -xzf /backup/$(basename "${archive}") -C /target"
done

log INFO "Restore process completed."
