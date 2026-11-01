# Krass Pro — Deployment

One Node.js app: Express serves the built frontend (`frontend/dist`) and `/api/contact`.

## Commands
- Install: `npm install`
- Build: `npm run build`
- Start: `npm start`

## Node version
- Node.js >= 20 (see root package.json `engines`).

## Environment variables (set in hosting panel; no .env file in production)
- `SMTP_HOST` — SMTP server host
- `SMTP_PORT` — SMTP port (465 for SSL)
- `SMTP_SECURE` — "true" for port 465
- `SMTP_USER` — SMTP username
- `SMTP_PASS` — SMTP password
- `SMTP_FROM` — From header (e.g. "Krass Pro Website <info@krasspro.com>")
- `CONTACT_TO_EMAIL` — recipient (info@krasspro.com)
- `PORT` — port from host (use provided)
- `TRUST_PROXY` — proxy hops (default 1)
- `NODE_ENV` — production

## Post-deploy checklist
- [ ] Home loads
- [ ] Deep link refresh (e.g. /projects/diplomatic-district) works
- [ ] /api/health returns {"status":"ok"}
- [ ] Contact form submits (friendly error if SMTP missing)
- [ ] 404 page shows