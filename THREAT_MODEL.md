# Threat Model (DFD & Mitigations)

Actors: Customer, Web (nginx), Server (Express), DB (Postgres).

Flows: Customer <HTTPS> Web <HTTP> Server <TLS-internal> DB (parameterized via Prisma).

Threats & Mitigations:
- MITM: HTTPS + HSTS; secure cookies; no mixed content.
- XSS: React escaping + DOMPurify; CSP denies inline scripts; encode server values.
- SQLi: Prisma prepared statements; no string-built SQL; tests with injection samples.
- Session hijacking: HttpOnly, Secure, SameSite=Strict refresh cookies; short-lived access tokens; IP/UA binding; logout.
- DDoS: rate-limit, slow-down, nginx req limit; body size limit; hpp.
- CSRF: SameSite=Strict refresh cookie; JWT in Authorization header.
- Broken access control: role-checked endpoints for EMPLOYEE review; server-side enforcement and tests cover unauthorized access attempts.
