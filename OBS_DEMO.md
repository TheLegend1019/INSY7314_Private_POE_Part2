# Demo Script (OBS)

1. Start services: run mkcert, docker compose up, prisma migrate and seed.
2. Open https://localhost and show lock icon and HSTS in response headers.
3. Login as customer1.
4. Submit a valid payment; show inline validation and disabled submit until valid.
5. Navigate to My Payments and show the new entry with status chip.
6. Show DevTools > Network headers: CSP, HSTS, X-Frame-Options, etc.
7. Trigger rate limit by rapid requests to /health; show 429.
8. Run tests in server (Jest) and show passing results.
9. Show CircleCI pipeline view.
10. Login as employee1 and open Review Payments; approve a pending item and show status update in customer’s My Payments.
