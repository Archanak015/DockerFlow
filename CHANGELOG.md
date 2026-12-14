# Changelog

All notable changes to this project will be documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-15

### Added
- Production-grade Express.js REST API (`GET /`, `GET /health`, full `/users` CRUD, `GET /metrics`).
- MVC architecture with Zod validation middleware, Winston structured logging, Helmet security headers, CORS, rate limiting, and graceful shutdown.
- OpenAPI 3.0.3 Swagger documentation served at `/api-docs` and `/api-docs.json`.
- Jest unit, integration, and API test suite enforcing 80%+ global coverage.
- ESLint 9 flat configuration.
- Multi-stage hardened Alpine `Dockerfile` (non-root user, `dumb-init`, healthcheck).
- `docker-compose.yml` and `docker-compose.prod.yml` orchestrating App, Nginx, Jenkins, Prometheus, and Grafana.
- Declarative `jenkins/Jenkinsfile` with parallel quality gates, Docker build/push, deploy, health check, smoke test, and automated rollback.
- GitHub Actions CI (`ci.yml`) and CD (`cd.yml`) workflows with Trivy scanning and coverage artifact uploads.
- Nginx reverse proxy with gzip, security headers, rate limiting, JSON logs, and load-balancing upstream.
- Prometheus scrape config, alert rules, and provisioned Grafana observability dashboard.
- Executable Bash automation scripts (`deploy.sh`, `rollback.sh`, `backup.sh`, `restore.sh`, `cleanup.sh`, `healthcheck.sh`).
- Enterprise repository governance files, templates, and architecture/operations documentation.
