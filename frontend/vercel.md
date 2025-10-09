# Deploying the frontend to Vercel

## 1. Build settings

- Framework: `Other` (or `Vite`) — Vercel will detect Vite automatically in most cases.
- Build command: `npm run build`
- Output directory: `dist`

## 2. Environment variables

- In your Vercel project dashboard, go to Settings → Environment Variables.
- Add `VITE_API_URL` with the value of your backend's public URL (e.g., `https://api.yourdomain.com`).
- Add any other required env vars for the site.

## 3. Cookies & CORS

- If your backend uses cookie-based auth, ensure the backend sets cookies with these options in production:
  - `httpOnly: true`
  - `sameSite: 'none'`
  - `secure: true`
- Also make sure your backend CORS configuration allows the deployed frontend origin.

## 4. Local testing

- For local development, copy `.env.example` to `.env` and update `VITE_API_URL` if needed.
- Run `npm run dev` to start the dev server.

## 5. Notes

- Vite inlines `import.meta.env` variables at build time. Make sure you set `VITE_API_URL` in the Vercel dashboard before building.
