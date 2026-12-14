#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# rollback.sh - Automated Rollback to Previous Known-Good Image Tag
# Usage: ./scripts/rollback.sh [IMAGE_TAG]
# ==============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOG_DIR="${ROOT_DIR}/logs"
LOG_FILE="${LOG_DIR}/rollback-$(date +%Y%m%d).log"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

mkdir -p "${LOG_DIR}"

log() {
  local level="$1"; shift
  local color="$NC"
  case "$level" in
    INFO)  color="$GREEN" ;;
    WARN)  color="$YELLOW" ;;
    ERROR) color="$RED" ;;
  esac
  printf "%b[%s] [%s] %s%b\n" "$color" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" "$NC" | tee -a "${LOG_FILE}"
}

TARGET_TAG="${1:-}"
if [[ -z "${TARGET_TAG}" && -f "${ROOT_DIR}/.previous_tag" ]]; then
  TARGET_TAG="$(cat "${ROOT_DIR}/.previous_tag" | tr -d '[:space:]')"
fi

if [[ -z "${TARGET_TAG}" ]]; then
  log ERROR "No rollback tag specified and .previous_tag file not found."
  exit 1
fi

cd "${ROOT_DIR}"
export IMAGE_TAG="${TARGET_TAG}"

log WARN "Initiating rollback to image tag: ${TARGET_TAG}"
docker compose -f docker-compose.yml up -d --no-deps app

if "${SCRIPT_DIR}/healthcheck.sh" "http://127.0.0.1:${NGINX_PORT:-80}/health" 10 5; then
  echo "${TARGET_TAG}" > "${ROOT_DIR}/.last_successful_tag"
  log INFO "Rollback to ${TARGET_TAG} succeeded and service is healthy."
else
  log ERROR "Rollback health check failed for tag ${TARGET_TAG}. Manual intervention required!"
  exit 1
fi
