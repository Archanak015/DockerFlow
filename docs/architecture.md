# Architecture Guide

## System Overview

This project implements a decoupled, observable, container-native CI/CD platform around a Node.js + Express REST API.

```mermaid
flowchart LR
  Dev["Developer"] --> GH["GitHub Repository"]
  GH --> GHA["GitHub Actions CI/CD"]
  GHA --> REG["Container Registry (GHCR)"]
  REG --> J["Jenkins Pipeline"]
  J --> DC["Docker Compose"]
  DC --> NX["Nginx Reverse Proxy"]
  NX --> APP["Node.js / Express API"]
  APP --> PROM["Prometheus"]
  PROM --> GRAF["Grafana Dashboard"]
```

## Key Architectural Decisions

1. **MVC + Service Layer**: Clear separation between HTTP routing (`routes/`), request handling (`controllers/`), validation (`models/` + `middleware/validate.js`), and business logic (`services/`).
2. **Defense in Depth**: Security controls at both edge (Nginx rate limiting, security headers, server token suppression) and application (`helmet`, `cors`, `express-rate-limit`, Zod input validation, non-root runtime).
3. **Graceful Lifecycle**: `dumb-init` forwards `SIGTERM`/`SIGINT` cleanly so `server.js` switches `/health` to `503 draining` and closes active connections before exiting.
4. **Immutable Artifacts**: Docker images are built once using a multi-stage Alpine Dockerfile and tagged with both build/commit identifiers and `latest`.
5. **Observability First**: Native Prometheus metrics (`prom-client`), structured JSON logs (`winston` + Nginx JSON access logs), alert rules, and provisioned Grafana dashboards.
