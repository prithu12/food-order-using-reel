# Reel+Zomato

Lightweight food-reels web app (React + Express + MongoDB) — upload short food videos (reels) as a food partner, browse/like/save as a user. Includes JWT auth, video upload (ImageKit), local video fallback, theme toggle and a modern responsive UI.

## Main features
- User registration / login (JWT, cookies)
- Food partner registration / login and dashboard to upload video reels
- Stream/list reels on home feed (autoplay via IntersectionObserver)
- Like / Save (toggle) with optimistic UI updates
- Saved items page for users
- Food partner profile and listing
- Frontend: dark/light theme toggle, FAB upload, skeleton loaders
- Backend: ImageKit upload service, robust controllers and middleware

## Quick start (Windows)

Prerequisites
- Node.js 18+
- npm
- MongoDB (URI)
- ImageKit account (optional for production; local videos can be used for dev)

1. Install deps
- Backend:
  cd backend
  npm install
- Frontend:
  cd frontend
  npm install

2. Environment variables (backend .env)
Create backend/.env with:
```
MONGO_URL=your_mongo_connection_string
JWT_SECRET=some_long_random_secret
PORT=3001
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```
(If you don't want to use ImageKit, you can keep uploads local or use the sample videos placed in frontend/public/videos/.)

3. Run
- Backend (start after configuring .env):
  cd backend
  npm run dev
- Frontend:
  cd frontend
  npm run dev
Open http://localhost:5173

Notes:
- Backend uses cookies for auth; frontend fetch calls include credentials: 'include'.
- CORS configured for http://localhost:5173 by default.

## API (summary)
Base: http://localhost:3001/api

Auth
- POST /api/auth/user/register
- POST /api/auth/user/login
- GET  /api/auth/user/logout
- POST /api/auth/food-partner/register
- POST /api/auth/food-partner/login
- GET  /api/auth/food-partner/logout

Food
- GET  /api/food                   — list all food items
- POST /api/food                   — create food item (food partner, multipart/form-data, field "mama")
- POST /api/food/like              — like/unlike (user) { foodId }
- POST /api/food/save              — save/unsave (user) { foodId }
- GET  /api/food/saved             — get user's saved items
- GET  /api/food/partner/:id       — get partner profile
- GET  /api/food/partner/:id/foods — get partner foods

## Frontend notes
- Theme toggle persists to localStorage (component: src/components/ThemeToggle.jsx).
- FAB button (class .fab-upload) exists for quick upload (can open a modal).
- Local videos (fallback) live in frontend/public/videos/ — add mp4 files there for testing.

## File layout (abridged)
- backend/
  - src/app.js
  - src/controllers/*.js
  - src/models/*.js
  - src/routes/*.js
  - src/middlewares/*.js
  - src/services/storage.service.js
  - server.js
- frontend/
  - src/App.jsx, src/main.jsx
  - src/components/ (Header, ReelFeed, ThemeToggle, ProtectedRoute)
  - src/context/AuthContext.jsx
  - src/pages/ (Home, UserLogin/Register, FoodPartnerLogin/Register, Dashboard, SavedFoods)
  - public/videos/ (local video samples)
  - src/App.css

## Development tips
- Use Postman or curl to test the API endpoints before wiring frontend.
- If uploads fail: verify ImageKit env vars and limits in multer.
- If CORS or cookie issues: ensure backend cors() uses credentials: true and frontend fetch uses credentials:'include'.

## Troubleshooting
- "Invalid token" — clear cookies in browser or call logout endpoint.
- Upload returns 400 No file — ensure form field name is `mama` (frontend uses that name).
- Video not playing on mobile — some browsers block autoplay unless muted; videos are muted and playsInline by default.

## Contributing
- Fix bugs or add features via PR. Keep backend controllers thin and add unit tests for critical logic.
- Add progress indicator on uploads and swipe navigation on mobile reel feed for better UX.

## License
MIT — adapt as needed.
