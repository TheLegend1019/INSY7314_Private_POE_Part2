# Security Measures

- Passwords: bcrypt (cost 12+), random salt, no raw password logs.
- Input validation: strict allow-list RegEx on client and server for all payment fields.
- TLS: mkcert dev certificates, nginx HTTPS with HSTS and HTTP→HTTPS redirect; TLS 1.2+ and modern ciphers.
- Session hardening: HttpOnly, Secure, SameSite=Strict refresh cookie; short-lived access token; IP/UA binding; logout clears device session.
- Brute force mitigation: targeted rate limit on login per IP+username, alongside global rate limiting and slow down.
- Headers: CSP denying inline scripts, HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy no-referrer, Permissions-Policy minimal.
- SQLi: Prisma prevents string concatenation queries; tests include injection attempts.
- XSS: React escaping, DOMPurify for rich text, strict CSP, no mixed content.
- DDoS: express-rate-limit, express-slow-down, nginx rate limiting; hpp to block parameter pollution.
- CORS: environment-based allow-list; credentials blocked by default.
- Auditing/logs: request IDs, structured logging (pino), sanitized fields.
- Secrets: JWT secret must be set in production; app refuses to start with insecure default in production mode.
- Review workflow: EMPLOYEE-only approval/rejection endpoints; events are logged with actor and payment IDs.
