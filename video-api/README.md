# AI بالعربي — Private Video Studio

A private, single-owner video generation app. It does not provide public registration.

## Runtime
- Node.js 20+
- No runtime npm dependencies
- Kling AI API — Kling 4.0 text-to-video and image-to-video

## Required environment variables
Set these in the Render service dashboard, not in source code:

- `OWNER_PASSWORD`: a strong private password used for the owner-only login.
- `KLING_API_KEY`: Kling Developer API key. Keep it secret; the browser never receives it.
- `SESSION_SECRET` (recommended): a separate random secret used to sign the 12-hour session cookie.

Do not commit API keys or passwords to GitHub. Billing and API balance are controlled by the provider account. Have a parent/guardian manage any paid account or payment setup.

## Local run
```bash
npm start
```
Open http://localhost:3000.

## API routes
- `GET /api/health`
- `GET /api/auth/me`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/generate`
- `GET /api/tasks/:taskId`

## Deployment
Create a Render Node web service with:
- Root directory: `video-api`
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`
- Plan: Free (the service may sleep when unused)

The provider API key is read only from the server environment. Generated task URLs are temporary; download results promptly.
