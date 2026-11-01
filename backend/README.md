# Krass Pro backend

Node.js + Express + Nodemailer contact form API.

## Local development

Two terminals:

1. Backend:
   ```
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
   (Runs on http://localhost:2027)

2. Frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   (Runs on http://localhost:2026, proxies /api to the backend.)

## Environment variables

See `.env.example`. Never commit `.env`.

## Deploy on Hostinger (Node.js app)

1. Build the frontend: `npm run build` (from project root) or `cd frontend && npm run build`.
2. Upload the project to Hostinger.
3. In hPanel set the Node.js app entry file to `backend/server.js`.
4. Set the env vars from `.env.example` in hPanel (including SMTP_PASS).
5. Start the app.

## Test

Health:
```
curl http://localhost:2027/api/health
```

Valid submit:
```
curl -X POST http://localhost:2027/api/contact -H "Content-Type: application/json" -d '{"name":"Test","email":"t@example.com","message":"Hello there, this is a test message."}'
```

Validation error:
```
curl -X POST http://localhost:2027/api/contact -H "Content-Type: application/json" -d '{"name":"","email":"bad","message":"short"}'
```

Honeypot:
```
curl -X POST http://localhost:2027/api/contact -H "Content-Type: application/json" -d '{"name":"Bot","email":"b@b.com","message":"hello world please","website":"http://spam"}'
```
Returns 200 { ok: true } without sending email.