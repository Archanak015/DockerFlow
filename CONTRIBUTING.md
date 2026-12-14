# Contributing

Thank you for your interest in contributing to **docker-jenkins-github-actions-cicd**!

## Branching Strategy (Git Flow)

- `main`: Production-ready, protected branch. Requires passing CI checks and at least 1 approving review.
- `develop`: Integration branch for upcoming releases.
- `feature/<ticket-or-topic>`: New features and enhancements.
- `fix/<ticket-or-topic>`: Bug fixes.
- `hotfix/<ticket-or-topic>`: Urgent production fixes branched from `main`.

## Conventional Commits

Use [Conventional Commits](https://www.conventionalcommits.org/) for clean changelogs and semantic releases:

- `feat: add rate limiting middleware`
- `fix: handle duplicate email conflict in user update`
- `ci: add trivy vulnerability scan step`
- `docs: update rollback runbook`
- `test: cover graceful shutdown health probe`

## Development Workflow

1. Fork the repository and create a branch from `develop` (or `main`).
2. Install dependencies: `cd app && npm install`.
3. Run quality checks before opening a PR:
   ```bash
   npm run lint
   npm run test:coverage
   ```
4. Ensure coverage remains at or above **80%** across lines, statements, functions, and branches.
5. Open a Pull Request using the PR template and ensure all GitHub Actions checks pass.
