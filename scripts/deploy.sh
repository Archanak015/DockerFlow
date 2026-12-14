#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# deploy.sh - Automated Docker Compose Deployment Script
# Usage: ./scripts/deploy.sh [staging|production]
# ==============================================================================

ENVIRONMENT="${1:-production}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOG_DIR="${ROOT_DIR}/logs"
LOG_FILE="${LOG_DIR}/deploy-$(date +%Y%m%d).log"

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

if [[ "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" && "$ENVIRONMENT" != "development" ]]; then
  log ERROR "Invalid environment '${ENVIRONMENT}'. Expected: development | staging | production."
  exit 1
fi

command -v docker >/dev/null 2>&1 || { log ERROR "Docker CLI is not installed."; exit 1; }
cd "${ROOT_DIR}"

COMPOSE_FILES=(-f docker-compose.yml)
if [[ "$ENVIRONMENT" == "production" && -f docker-compose.prod.yml ]]; then
  COMPOSE_FILES+=(-f docker-compose.prod.yml)
fi

log INFO "Starting deployment for environment: ${ENVIRONMENT}"

# Save current running image tag for rollback safety
if docker compose "${COMPOSE_FILES[@]}" ps -q app >/dev/null 2>&1; then
  CURRENT_TAG="${IMAGE_TAG:-latest}"
  if [[ -f "${ROOT_DIR}/.last_successful_tag" ]]; then
    cp "${ROOT_DIR}/.last_successful_tag" "${ROOT_DIR}/.previous_tag"
  fi
  echo "${CURRENT_TAG}" > "${ROOT_DIR}/.pending_tag"
fi

log INFO "Pulling updated container images..."
docker compose "${COMPOSE_FILES[@]}" pull --ignore-buildable || log WARN "Some images could not be pulled; falling back to local cache/build."

log INFO "Bringing up services with zero-downtime recreation..."
docker compose "${COMPOSE_FILES[@]}" up -d --remove-orphans

log INFO "Running post-deployment health verification..."
if "${SCRIPT_DIR}/healthcheck.sh" "http://127.0.0.1:${NGINX_PORT:-80}/health" 12 5; then
  if [[ -f "${ROOT_DIR}/.pending_tag" ]]; then
    mv "${ROOT_DIR}/.pending_tag" "${ROOT_DIR}/.last_successful_tag"
  fi
  log INFO "Deployment completed successfully for ${ENVIRONMENT}!"
else
  log ERROR "Health check failed after deployment!"
  exit 1
fi
