# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `1.x` | Yes |
| `< 1.0` | No |

## Security Controls Built Into This Repository

- **Non-root containers**: Application image runs as `appuser` (UID `1001`).
- **Multi-stage Docker builds**: Production image ships only runtime dependencies (`--omit=dev`).
- **Read-only filesystem & `no-new-privileges`**: Configured in `docker-compose.prod.yml`.
- **HTTP security headers**: Enforced by both `helmet` in Express and Nginx reverse proxy.
- **Rate limiting**: Configured at both Nginx (`limit_req_zone`) and Express (`express-rate-limit`).
- **Secrets management**: `.env` files are git-ignored; Jenkins credentials and GitHub Secrets store sensitive values.
- **Supply chain & vulnerability scanning**: `npm audit` and Trivy container scanning in CI pipelines.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.
Instead, report vulnerabilities privately to the repository maintainer with:

1. A clear description of the issue and affected component.
2. Steps to reproduce or proof-of-concept.
3. Potential impact assessment.

You can expect an initial acknowledgment within 48 hours and a remediation plan once triaged.
