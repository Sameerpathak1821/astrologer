# Pandit Sanoj Pathak · Astrology Services Website

A full-stack website for marketing Vedic astrology services (kundli making, marriage
matching, puja, muhurat) with customer signup/login and an admin dashboard.

## Structure

```
backend/          Node + Express API server
  server.js       App entry, mounts routes
  config.js       Port, JWT secret, admin phone number
  routes/         HTTP route definitions (auth, customers)
  services/       Business logic (authService) and data access (userStore)
  middleware/     JWT verification and admin guard
  data/           users.json is created here automatically on first signup

frontend/         React (Vite) app with Three.js
  src/App.jsx     Root component, view + session state
  src/api.js      API client, token storage
  src/components/ Cosmos (3D solar system), Navbar, AuthModal, Dashboard
  src/sections/   Hero, Services, About, Consult, Footer
  src/styles.css  Full design system
```

## Running it

You need Node.js 18 or newer. Open two terminals.

Terminal 1, the backend:
```
cd backend
npm install
npm start          # runs on http://localhost:5000
```

Terminal 2, the frontend:
```
cd frontend
npm install
npm run dev        # runs on http://localhost:3000
```

Open http://localhost:3000. The Vite dev server proxies all /api calls to the backend.

## Admin access

Sign up once with the phone number **8013149084**. Any account with that number is
treated as admin: after login a Dashboard button appears in the navbar showing every
customer signup with search, stats, and timestamps.

To change the admin number, edit `ADMIN_PHONE` in `backend/config.js`.

## Before going live

- Set a strong `JWT_SECRET` environment variable (do not ship the default).
- The user store is a JSON file, fine for starting out. To move to MongoDB or
  Postgres later, replace only `backend/services/userStore.js`; the routes and
  auth logic will not need to change.

## Deployment: backend on Render, frontend on GitHub Pages

The repo is assumed to be github.com/Sameerpathak1821/astrologer. If the
name ever changes, update `base` in `frontend/vite.config.js` to match.

### 1. Push the code

```
git init
git add .
git commit -m "astrology website"
git branch -M main
git remote add origin https://github.com/Sameerpathak1821/astrologer.git
git push -u origin main
```

### 2. Backend on Render (free)

1. render.com > New > Web Service > select the `astrologer` repo.
2. Root Directory: `backend`
   Build Command: `npm install`
   Start Command: `npm start`
   Instance type: Free
3. Environment variable: `JWT_SECRET` = any long random string.
4. Deploy, then confirm `https://YOUR-SERVICE.onrender.com/api/health`
   returns `{"ok":true}`. Copy this URL.

### 3. Frontend on GitHub Pages

From the `frontend` folder:

PowerShell (Windows):
```
npm install
$env:VITE_API_URL="https://YOUR-SERVICE.onrender.com"; npm run deploy
```

Bash (Mac/Linux):
```
npm install
VITE_API_URL=https://YOUR-SERVICE.onrender.com npm run deploy
```

Then on GitHub: repo > Settings > Pages > Source: Deploy from a branch >
Branch `gh-pages`, folder `/ (root)` > Save.

The site goes live at:
```
https://sameerpathak1821.github.io/astrologer/
```

### Notes

- Render's free tier sleeps when idle; the first request after a pause
  takes 30-60 seconds to wake.
- Render's free disk resets on redeploys, so `backend/data/users.json`
  is not permanent. When customer data matters, move the store to
  MongoDB Atlas (free) by rewriting only `backend/services/userStore.js`.
- The backend also knows how to serve a built frontend from the same
  URL (single-service mode) if you ever want to collapse the two hosts
  into one: root Build Command `npm run build`, Start `npm start`.
