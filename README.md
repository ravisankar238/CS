# GATE CS Studio

Interactive web platform covering the complete official **GATE Computer Science & Information Technology (CS)** syllabus (11 sections), built with React, TypeScript, Vite, and KaTeX.

## Features
- **11 Official Sections:** Engineering Mathematics, Digital Logic, Computer Organization & Architecture, Programming & Data Structures, Algorithms, Theory of Computation, Compiler Design, Operating System, Databases, Computer Networks, and General Aptitude.
- **Interactive Visual Labs:** Logic Gate & K-Map Simplifier, CPU Pipeline & Cache Simulator, Sorting & Graph Algorithm Stepper, DFA/NFA & Regex Visualizer, CPU Scheduling & Page Replacement Lab, Live In-Browser SQL Sandbox, and TCP/Subnetting Calculator.
- **GATE Mock Exam Simulator:** MCQ, MSQ, and NAT questions with official marking scheme, negative marking on MCQs only, timer, question palette, and explanations.
- **Formula Cheat Sheet:** Searchable, print-ready KaTeX reference across all 11 sections.
- **Tips, Tricks & Trap Radar:** Exam-tested shortcuts, common negative-marking traps, memory aids, time-saving strategies, and the 180-minute 3-pass blueprint — filterable, bookmarkable, and print-ready.
- **Progress Persistence:** Completed lessons, bookmarks, saved tips, notes, quiz accuracy, streak, and theme stored locally in `localStorage`.

## Local Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

## Deploying to GitHub Pages

This repo is pre-configured with:
- `vite.config.ts` (`base: './'`) for subpath-safe asset and KaTeX font loading.
- `public/.nojekyll` to bypass Jekyll processing.
- `.github/workflows/deploy.yml` to automatically build and deploy `dist/` on pushes to `main` or `master` (plus manual runs via `workflow_dispatch`).

### Setup Steps
1. Create a **new empty repository** on GitHub (do not initialize with README/gitignore).
2. Make sure `git` is initialized **inside this project folder** (not a parent folder like `Desktop`), then push:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: GATE CS Studio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Open the **Actions** tab to watch the deployment finish and view your live URL:
   `https://<your-username>.github.io/<your-repo>/`
