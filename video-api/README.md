# AI بالعربي — Private Video Studio

A private, single-owner video generation app. It does not provide public registration.

## Runtime
- Node.js 20+
- No runtime npm dependencies
- Kling AI API — Kling 4.0 Omni text/reference video generation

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

The provider API key is read only from the server environment. The Kling 4.0 Omni endpoint is used for both prompt-only generation and first-frame image input. The app validates image format, size, minimum dimensions, and supported aspect ratio before submission. Video settings follow Kling's documented duration (3–30 seconds), resolution (720p/1080p/4K), dynamic range (SDR/HDR), and aspect-ratio limits.

The site does not estimate an exact price: costs depend on the current provider account pricing and request settings. Confirm pricing and balance with a parent/guardian before using a paid API. Kling result URLs are temporary; download results promptly. Social links and project history currently remain in the browser on that device; social posting is not automated.
