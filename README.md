# Business English Crash Course (Vite + React + Tailwind)

This repository contains a production-ready skeleton for your Business English crash-course website.

**What I prepared for you (ready-to-run):**
- A React app (Vite) with a polished `App.jsx` (situation cards, expression packs, practice area).
- TailwindCSS integration for quick styling.
- SpeechSynthesis hooks to play phrases in-browser.
- LocalStorage-based progress tracking (simple).
- A `plain-html/` folder with a static fallback (no build step).

## Quick start (locally in VS Code)

1. Make sure you have Node.js (>=16) installed.
2. Open the project folder in VS Code.
3. In the integrated terminal run:
   ```bash
   npm install
   npm run dev
   ```
   Then open the URL shown by Vite (usually http://localhost:5173).

## Build & Preview
```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (simple)
1. Create a new GitHub repository.
2. Push this project to the repo (instructions below).
3. In the repository **Settings > Pages**, select the `gh-pages` branch (or `main` / `docs` folder if you prefer). You can use GitHub Actions or the `gh-pages` package for automatic publishing.

## Plain HTML fallback
- `plain-html/index.html` is a static, single-file fallback that you can use if you don't want to set up a React environment yet.

## Notes & next steps I recommend
- Expand `src/data/situations.js` (or edit `App.jsx`) to add the full course of situations.
- Add audio recordings (optional) for higher-quality pronunciation.
- Connect a small backend (or Firebase) if you want server-side user accounts and long-term progress tracking.

---
Created for Daby — open the ZIP, follow the steps and you'll have a working dev environment ready to extend.
