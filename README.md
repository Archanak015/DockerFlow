# Docker + Jenkins + GitHub Actions CI/CD Pipeline

[![CI Pipeline](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=github-actions&logoColor=white)](.github/workflows/ci.yml)
[![Jenkins](https://img.shields.io/badge/CD-Jenkins%20Pipeline-D24939?logo=jenkins&logoColor=white)](jenkins/Jenkinsfile)
[![Docker](https://img.shields.io/badge/Docker-Multi--Stage%20Alpine-2496ED?logo=docker&logoColor=white)](app/Dockerfile)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.0.0-339933?logo=node.js&logoColor=white)](app/package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A **production-grade, enterprise-standard CI/CD Pipeline** showcasing automated testing, security scanning, multi-stage containerization, declarative Jenkins orchestration, GitHub Actions CI/CD, Nginx reverse proxying, structured logging, Bash operations scripts, and Prometheus + Grafana observability.

---

## Key Features

- **Express.js REST API (MVC Architecture)**: Full CRUD `/users` API, `/health` liveness/readiness probe, `/metrics` Prometheus endpoint, and OpenAPI 3.0.3 Swagger UI (`/api-docs`).
- **Quality Gates**: ESLint 9 flat config, Jest unit/integration/API tests enforcing **80%+ global coverage**, and `npm audit`.
- **Hardened Docker Setup**: 3-stage Alpine `Dockerfile` with non-root user (`appuser`), `dumb-init`, production-only dependencies, and container healthchecks.
- **Dual CI/CD Automation**:
  - **GitHub Actions**: Automated lint, tests, coverage summary & artifact upload, Docker Buildx, Trivy vulnerability scan, GHCR push, and SSH CD deployment.
  - **Jenkins**: Declarative pipeline with parallel quality gates, Docker build/push, Compose deploy, health check, smoke test, and automated rollback on failure.
- **Nginx Reverse Proxy**: Gzip compression, rate limiting, HTTP security headers, JSON access logs, and load-balancing-ready upstream configuration.
- **Observability Stack**: Prometheus scraping & alerting rules + auto-provisioned Grafana dashboard.
- **Operational Scripts**: Executable Bash scripts for deployment, rollback, backup, restore, cleanup, and health checks.
- **Production Readiness**: Graceful shutdown (`SIGTERM`/`SIGINT`), PM2 cluster ecosystem config, structured Winston JSON logging, and request ID tracing.

---

## Architecture Diagram

```mermaid
flowchart LR
  Dev["Developer"] --> GH["GitHub Repository"]
  GH --> GHA["GitHub Actions CI/CD"]
  GHA --> REG["Docker Registry (GHCR)"]
  REG --> J["Jenkins Pipeline"]
  J --> DC["Docker Compose"]
  DC --> NX["Nginx Reverse Proxy"]
  NX --> APP["Node.js / Express API"]
  APP --> PROM["Prometheus"]
  PROM --> GRAF["Grafana Dashboard"]
```

## CI/CD Workflow Diagram

```mermaid
flowchart TD
  A["Git Commit & Push"] --> B["GitHub Actions CI"]
  B --> C["Install Dependencies (npm ci)"]
  C --> D["ESLint Code Quality"]
  D --> E["Jest Unit & API Tests + Coverage"]
  E --> F["Upload Coverage Artifacts"]
  F --> G["Build Multi-Stage Docker Image"]
  G --> H["Trivy Security Scan"]
  H --> I["Push Image to GHCR"]
  I --> J["Jenkins Declarative Pipeline"]
  J --> K["Pull Image & Docker Compose Deploy"]
  K --> L["Nginx Reverse Proxy Reload"]
  L --> M{"Health Check & Smoke Test"}
  M -- "Pass" --> N["Production Live + Prometheus/Grafana"]
  M -- "Fail" --> O["Automated Rollback (rollback.sh)"]
```

---

## Folder Structure

```text
docker-jenkins-github-actions-cicd/
├── app/
│   ├── src/
│   │   ├── config/          # env, Winston logger, Prometheus registry
│   │   ├── controllers/     # health & user controllers
│   │   ├── middleware/      # asyncHandler, validation, logging, metrics, errors
│   │   ├── models/          # Zod schemas
│   │   ├── routes/          # Express routers
│   │   ├── services/        # UserService business logic
│   │   ├── utils/           # ApiError & response helpers
│   │   ├── docs/            # OpenAPI 3.0.3 Swagger spec
│   │   ├── app.js           # Express application wiring
│   │   └── server.js        # HTTP server & graceful shutdown
│   ├── tests/               # Jest unit, integration, API & metrics tests
│   ├── ecosystem.config.js  # PM2 cluster configuration
│   ├── eslint.config.js     # ESLint 9 flat config
│   ├── jest.config.js       # Jest coverage config (80%+ thresholds)
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.example
├── nginx/
│   └── nginx.conf
├── jenkins/
│   ├── Jenkinsfile
│   └── plugins.txt
├── monitoring/
│   ├── prometheus.yml
│   ├── alert.rules.yml
│   └── grafana/
│       ├── dashboards/
│       └── provisioning/
├── scripts/
│   ├── deploy.sh
│   ├── rollback.sh
│   ├── backup.sh
│   ├── restore.sh
│   ├── cleanup.sh
│   └── healthcheck.sh
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
├── docs/
│   ├── architecture.md
│   ├── deployment.md
│   ├── monitoring.md
│   ├── rollback.md
│   └── screenshots/
├── docker-compose.yml
├── docker-compose.prod.yml
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── .gitignore
└── .env.example
```

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Application** | Node.js 20, Express.js, Zod, Winston, Swagger UI, PM2 |
| **Quality & Testing** | ESLint 9, Jest, Supertest, npm audit, Trivy |
| **Containers & Proxy** | Docker, Docker Compose, Nginx |
| **CI/CD** | GitHub Actions, Jenkins Declarative Pipeline, GHCR |
| **Observability** | Prometheus, Grafana, `prom-client` |
| **Automation & OS** | Ubuntu Linux, Bash |

---

## Quick Start

### 1. Run Locally (Node.js)

```bash
cd app
cp .env.example .env
npm ci
npm run dev
```

Run lint and tests with coverage:

```bash
npm run lint
npm run test:coverage
```

### 2. Run Full Stack (Docker Compose)

```bash
cp .env.example .env
# Update GRAFANA_ADMIN_PASSWORD in .env
docker compose up -d --build
```

Verify health:

```bash
docker compose ps
curl http://localhost/health
```

### Service Endpoints

| Service | URL |
| :--- | :--- |
| API via Nginx | `http://localhost/` |
| Health Probe | `http://localhost/health` |
| Swagger UI | `http://localhost/api-docs` |
| Prometheus Metrics | `http://localhost/metrics` |
| Jenkins | `http://localhost:8080` |
| Prometheus UI | `http://localhost:9090` |
| Grafana Dashboard | `http://localhost:3001` (`admin` / configured password) |

---

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Service metadata & endpoint directory |
| `GET` | `/health` | Liveness & readiness probe (`200` / `503` during shutdown) |
| `GET` | `/metrics` | Prometheus scrape endpoint |
| `GET` | `/users` | List all users |
| `GET` | `/users/:id` | Retrieve a single user by ID |
| `POST` | `/users` | Create a new user (validated with Zod) |
| `PUT` | `/users/:id` | Update an existing user |
| `DELETE` | `/users/:id` | Delete a user by ID |

---

## Jenkins Setup

1. Open Jenkins at `http://localhost:8080` and install the plugins listed in [jenkins/plugins.txt](jenkins/plugins.txt).
2. Add Docker registry credentials with ID `docker-registry-creds` (`Username with password`).
3. Create a **Pipeline** (or **Multibranch Pipeline**) job pointing to this repository with Script Path `jenkins/Jenkinsfile`.
4. Trigger **Build Now** (parameters include `DOCKER_REGISTRY`, `IMAGE_NAME`, `DEPLOY_ENV`, `SKIP_TESTS`, `AUTO_ROLLBACK`).

---

## GitHub Actions Setup

- **CI (`.github/workflows/ci.yml`)**: Runs on push/PR to `main` and `develop`. Executes ESLint, Jest coverage report + artifact upload, Docker Buildx build, Trivy scan, and pushes images to GHCR on push events.
- **CD (`.github/workflows/cd.yml`)**: Runs on `main`, `v*.*.*` release tags, or manual `workflow_dispatch`. Add `DEPLOY_HOST`, `DEPLOY_USER`, and `DEPLOY_SSH_KEY` repository secrets to enable automated remote SSH deployments.

---

## Operations & Documentation

- [Architecture Guide](docs/architecture.md)
- [Deployment Guide](docs/deployment.md)
- [Monitoring & Alerting Guide](docs/monitoring.md)
- [Rollback Runbook](docs/rollback.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

### Bash Automation Scripts

```bash
chmod +x scripts/*.sh
./scripts/deploy.sh production
./scripts/healthcheck.sh http://127.0.0.1/health 10 5
./scripts/rollback.sh <previous-tag>
./scripts/backup.sh ./backups
./scripts/restore.sh ./backups/backup-<timestamp>
./scripts/cleanup.sh 14
```

---

## Screenshots

> Add captured screenshots to `docs/screenshots/` to showcase your live deployment.

- GitHub Repository: `docs/screenshots/github-repo.png`
- GitHub Actions Success: `docs/screenshots/github-actions-success.png`
- Jenkins Dashboard: `docs/screenshots/jenkins-dashboard.png`
- Docker Containers: `docs/screenshots/docker-containers.png`
- Nginx Reverse Proxy: `docs/screenshots/nginx-proxy.png`
- Swagger UI: `docs/screenshots/swagger-ui.png`
- Prometheus Targets: `docs/screenshots/prometheus-targets.png`
- Grafana Dashboard: `docs/screenshots/grafana-dashboard.png`
- Terminal Deployment: `docs/screenshots/terminal-deploy.png`
- Running Application: `docs/screenshots/running-app.png`

---

## Troubleshooting

- **Port already in use**: Override `NGINX_PORT`, `JENKINS_PORT`, `PROMETHEUS_PORT`, or `GRAFANA_PORT` in `.env`.
- **Docker permission denied in Jenkins**: Ensure the host Docker socket permissions allow access or run the Jenkins agent inside the `docker` group.
- **502 Bad Gateway from Nginx**: Check `docker compose logs app` and verify `/health` passes inside the network.

## Future Improvements

- Replace in-memory `UserService` store with PostgreSQL + Prisma/Sequelize and database migrations.
- Add Kubernetes Helm charts and ArgoCD GitOps manifests.
- Integrate Slack/Microsoft Teams webhook notifications in Jenkins `post` blocks.
- Add TLS termination with Certbot / Let's Encrypt in Nginx.

## License

Licensed under the [MIT License](LICENSE).
