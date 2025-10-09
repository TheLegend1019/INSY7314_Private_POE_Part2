## Acceptance Checklist Summary

✅ **Passwords are hashed+salted (bcrypt ≥ 12), verified by tests.** - Implemented in `server/src/utils/bcrypt.ts` with cost 12, verified by `auth.spec.ts`

✅ **Every mutable endpoint enforces allow-list RegEx on inputs (client+server).** - Strict patterns in `validation.ts`, enforced by `inputValidator.ts` middleware and client-side validation

✅ **Local dev and dockerized app are only accessible via HTTPS; HSTS enabled; HTTP redirects.** - `infra/mkcert.sh` generates local certs, nginx config redirects HTTP→HTTPS and sets HSTS headers, Express has HTTPS redirect middleware

✅ **Headers present: CSP, HSTS, X-Frame-Options (deny), X-Content-Type-Options, Referrer-Policy, Permissions-Policy.** - Implemented via helmet middleware and nginx config with strict CSP, frame-ancestors 'none', HSTS, security headers

✅ **SQLi and XSS attack samples blocked in tests.** - `sqli_xss.spec.ts` tests injection payloads blocked by validation; Prisma uses parameterized queries only

✅ **Rate limiting and HPP active and test-covered.** - express-rate-limit, express-slow-down, hpp middleware; nginx rate limiting; `rateLimit.spec.ts` tests

✅ **CircleCI pipeline runs tests, ZAP Baseline, and Sonar (if token provided).** - `.circleci/config.yml` includes all steps, ZAP baseline scan, graceful Sonar handling

✅ **README shows demo creds and commands; OBS_DEMO.md included.** - README has quick start, login creds (customer1/StrongP@ssw0rd!), docker commands; OBS_DEMO.md step-by-step script

## Commands to run locally:

```bash
# Generate SSL certificates
bash infra/mkcert.sh

# Start all services
npm run compose:up

# Seed database (after containers are up)
cd server && npm run seed

# Run tests
npm test

# Run e2e tests
npm run e2e

# ZAP scan
npm run zap
```

## Submission summary paragraph:

**This Secure Payments Portal implements password security through bcrypt hashing (cost 12+) with unique per-user salts, verified by comprehensive tests. All mutable endpoints enforce strict allow-list RegEx validation patterns on both client and server sides, rejecting any input outside defined character sets for names, SWIFT codes, IBANs, currencies, and amounts. The application serves all traffic exclusively over HTTPS using mkcert-generated local certificates and nginx reverse proxy with automatic HTTP→HTTPS redirects and HSTS headers. Attack mitigations include: SQLi prevention via Prisma parameterized queries, XSS protection through React escaping and strict CSP headers, session hijacking prevention with HttpOnly/Secure/SameSite cookies and IP/UA binding, clickjacking protection via X-Frame-Options DENY, and DDoS mitigation through express-rate-limit, express-slow-down, and nginx rate limiting. The complete security stack is validated through Jest unit tests, Playwright E2E tests, and OWASP ZAP baseline scanning in the CircleCI pipeline.**