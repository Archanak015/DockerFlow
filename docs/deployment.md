# Deployment Guide

## Prerequisites

- Ubuntu 22.04 / 24.04 LTS (or Docker Desktop on Windows/macOS)
- Docker Engine 24+ and Docker Compose v2
- `curl`, `bash`, and `git`

## Local Deployment (Docker Compose)

```bash
cp .env.example .env
# Edit .env to set a strong GRAFANA_ADMIN_PASSWORD
docker compose up -d --build
```

Verify services:

```bash
docker compose ps
./scripts/healthcheck.sh http://127.0.0.1/health 10 5
```

## Production Deployment

```bash
chmod +x scripts/*.sh
DOCKER_REGISTRY=ghcr.io \
IMAGE_NAME=your-org/docker-jenkins-github-actions-cicd \
IMAGE_TAG=v1.0.0 \
./scripts/deploy.sh production
```

`docker-compose.prod.yml` enables:
- Multiple app replicas (`APP_REPLICAS`, default `2`)
- `start-first` update order with automatic failure rollback
- Read-only container filesystem with `/tmp` tmpfs
- CPU and memory resource limits

## PM2 Bare-Metal Alternative

For non-containerized Ubuntu deployments:

```bash
cd app
npm ci --omit=dev
npx pm2 start ecosystem.config.js --env production
npx pm2 save
```

## Backup & Restore

```bash
./scripts/backup.sh ./backups
./scripts/restore.sh ./backups/backup-<timestamp>
```
