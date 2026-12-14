# syntax=docker/dockerfile:1.7

# ==============================================================================
# Stage 1: Dependencies (Production Only)
# ==============================================================================
FROM node:20-alpine AS prod-deps

WORKDIR /usr/src/app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --omit=dev --no-audit --no-fund; \
    else \
      npm install --omit=dev --no-audit --no-fund; \
    fi && npm cache clean --force

# ==============================================================================
# Stage 2: Build & Verification (Optional target for CI)
# ==============================================================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund; \
    else \
      npm install --no-audit --no-fund; \
    fi

COPY . .

# ==============================================================================
# Stage 3: Minimal Hardened Production Runtime
# ==============================================================================
FROM node:20-alpine AS runtime

LABEL org.opencontainers.image.title="docker-jenkins-github-actions-cicd" \
      org.opencontainers.image.description="Production Express.js API with enterprise CI/CD" \
      org.opencontainers.image.licenses="MIT"

ENV NODE_ENV=production \
    PORT=3000 \
    LOG_LEVEL=info \
    LOG_TO_FILE=false

RUN apk add --no-cache dumb-init curl && \
    addgroup -g 1001 -S appgroup && \
    adduser -S appuser -u 1001 -G appgroup

WORKDIR /usr/src/app

# Copy production node_modules and application source with least-privilege ownership
COPY --from=prod-deps --chown=appuser:appgroup /usr/src/app/node_modules ./node_modules
COPY --chown=appuser:appgroup package.json ecosystem.config.js ./
COPY --chown=appuser:appgroup src ./src

# Pre-create writable logs directory for non-root user
RUN mkdir -p /usr/src/app/logs && chown -R appuser:appgroup /usr/src/app/logs

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -fsS http://127.0.0.1:${PORT}/health || exit 1

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "src/server.js"]
