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

**CSRF Consideration (Refresh Flow):**
- The refresh token is stored in an HttpOnly, Secure cookie with `SameSite=Strict`, so it is not sent on cross-site requests.
- The access token is delivered via Authorization header (not cookies), so typical CSRF vectors cannot trigger authenticated state changes.
- Additional binding (IP/UA) further constrains token replay risk.
