# Miles Aerospace Website

## Overview
This repository contains the full‑stack Miles Aerospace website built with Vite + React + Tailwind for the front‑end and an Express TypeScript backend.

## Prerequisites
- **Node.js** (v20 or newer) installed locally.
- An internet connection for the initial `npm install` (the sandbox cannot reach the npm registry, so run the install on your own machine or in CI).

## Setup (local development)
1. Clone the repository (or copy the folder).
2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Adjust the values if needed (e.g., `VITE_API_BASE_URL`).
3. Install front‑end dependencies:
   ```bash
   npm install
   ```
4. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```
5. Run the backend (development mode):
   ```bash
   cd backend
   npm run dev   # starts on PORT from .env (default 8000)
   ```
6. Run the front‑end dev server:
   ```bash
   npm run dev   # opens http://localhost:5173
   ```
   The front‑end will proxy API calls to the backend URL defined in `VITE_API_BASE_URL`.

## Building for production
```bash
npm run build   # generates the `dist/` folder
```
The resulting static assets can be uploaded to Hostinger via FTP.

## Deployment (Hostinger)
Use the provided `scripts/deploy.sh` (needs FTP credentials set as environment variables):
```bash
HOSTINGER_FTP_HOST=your-host
HOSTINGER_FTP_USER=your-user
HOSTINGER_FTP_PASS=your-pass ./scripts/deploy.sh
```

## CI/CD (GitHub Actions)
A CI workflow (`.github/workflows/ci.yml`) automatically installs dependencies, builds the project, and can deploy to Hostinger when the `DEPLOY` secret is set.

## Notes
- The sandbox cannot run `npm install` because it lacks network access. Run the install steps on a machine with internet.
- All colour tokens have been migrated to the Miles brand (see `src/App.tsx` and `tailwind.config.js`).
- Backend API endpoints are defined in `backend/src/routes/api.ts`.
