# INSY7314_POE_Part2 – Secure Payments Portal (Part 2)

This repository implements a secure international payments portal with a hardened backend (Express + Prisma + Postgres), a minimal SPA client (Vite + React), an nginx reverse proxy with TLS/HSTS, and CI security checks. It aligns with the Part 2 POE rubric: security controls, input validation, authentication/session management, infra-as-code, testing (unit/integration/E2E), and documentation.

What’s included
- Reverse proxy and TLS: nginx with mkcert dev certs, HSTS, modern ciphers, HTTPS redirect
- Security headers: CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- Input validation: strict allow-lists client and server; server adds IBAN mod-97 checksum
- Auth: JWT access token, HttpOnly Secure SameSite=Strict refresh cookie, IP/UA binding, short-lived access; per-username login rate limit
- Payments flow: customer submits payments; employee review queue with approve/reject and audit logs
- DDoS/abuse mitigations: rate limit, slow down, HPP, body size limit
- DB: Prisma schema with seed data; auto-sync schema via prisma db push in compose
- Tests: unit/security tests, integration, Playwright e2e
- CI: CircleCI pipeline building server/client, ZAP baseline scan, optional Sonar
- Threat model, security and validation documentation

Quick start (dev)
1) Generate dev TLS certs
   - npm run mkcert
2) Start the stack
   - npm run dev
   - nginx: https://localhost
   - client: proxied via nginx
   - api: https://localhost/api
3) Default users
   - CUSTOMER: customer1 / StrongP@ssw0rd!
   - EMPLOYEE: employee1 / StrongerP@ssw0rd!

Common commands
- Unit tests (server): npm test
- E2E tests: npm run e2e (requires the stack running on https://localhost)
- Stop the stack: npm run compose:down

Project structure
- server: Express API, Prisma, tests
- client: Vite React SPA
- infra: docker compose, nginx config, dev cert generation
- e2e: Playwright smoke test
- backend, frontend: legacy example stack (not used by infra). Retained for reference; ignore for Part 2.

Security notes
- Cookies: refresh token is HttpOnly, Secure, SameSite=Strict
- Headers via helmet and nginx
- CORS: origin allow-list; credentials blocked by default on API; nginx terminates TLS
- Rate limit: global + targeted login rate limit per username/IP
- Validation: allow-list patterns and IBAN checksum on server
- JWT secret: in production, default secret is forbidden; set JWT_SECRET via environment

Demo script
- See OBS_DEMO.md for a narrated flow to showcase security headers, rate limiting, auth, and review queue.


Deploy on Render (Docker Compose)
- Use infra/docker-compose.render.yml which is production-oriented for Render:
  - No Postgres container; point DATABASE_URL to your Render Managed PostgreSQL.
  - TLS is terminated by Render; nginx listens on $PORT inside the container.
  - Client is built with VITE_API_URL=/api and proxied via nginx to the API.
- Required environment variables (set in Render dashboard or CI):
  - DATABASE_URL: postgres connection string
  - JWT_SECRET: strong secret for signing tokens
  - CORS_ORIGIN: your public origin(s), e.g. https://your-app.onrender.com or custom domain (comma-separated for multiple)
- Local test of the Render compose:
  - cd infra
  - PORT=8080 docker compose -f docker-compose.render.yml up --build
  - Visit http://localhost:8080
