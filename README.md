# Siddhartha Goswami · Portfolio

A presentation-first portfolio for Siddhartha Goswami, a Mathematics & Computing student at IIT Roorkee working across AI engineering, evaluation, scientific ML, and systems. The public homepage presents the work directly with four featured builds, a complete project archive, working engineering experiments, field notes, experience, and a recruiter speedrun. The original Ubuntu workspace is preserved at `/#desktop` and loaded only when opened.

## What is included

- AI / ML / development / systems build selector; Arcade, Blueprint, and Noir art modes; poster-style featured builds; a pause control for decorative motion.
- Four featured builds followed by eight visual case studies, including EchoMind, FlixPulse, AgentGuard, Agent Boundary Bench, Knowwise, corrected DGM–MC research, multilingual DocQA, and NetSentinel. Each explains the problem, implementation, evidence, and limitations.
- Project discipline filters, an additional-work archive, and a searchable command menu (`Ctrl/Cmd + K`).
- Whollar, Hiring Bazaar AI, and IIT Roorkee research experience in an expandable timeline.
- A working BM25 project-evidence retriever and exact gradient-descent experiment, shared between the public page and Ubuntu mode. Source and assumptions are inspectable; no external model or API key is required. Six numerical/retrieval regression tests run as part of `npm test`.
- A recruiter speedrun dialog summarizes experience and opens relevant project evidence or resume variants.
- Ubuntu mode adds wallpaper presets, direct project launches, project search, an Engineering Lab app, a resume library, and viewport-constrained draggable windows. Terminal supports `find`, `lab`, and `portfolio`.
- Three supplied resume variants in `public/resumes/`. The software version is also the default `/api/resume` PDF.
- Responsive layouts, native focus-contained dialogs, keyboard navigation, skip link, copy-email feedback, share-card metadata, favicon, robots.txt, and sitemap.
- About, Resume, Terminal, System Monitor, and Snake apps are available from the dock.
- Recruiter Brief and Projects are first-class apps with a searchable Activities launcher (`Ctrl/Cmd + K`).
- Projects can be filtered by GenAI/RAG or ML/Product, switched between Recruiter and Technical views, expanded, and explored through architecture flows.
- The desktop catalog shares updated project and experience content with the Express APIs. DGM–MC uses the corrected study rather than superseded variance-reduction claims.
- Recruiter Brief provides a concise hiring view with availability, direct actions, project proof, experience, achievements, and a build timeline.
- The About app is a scrollable mini-portfolio with sticky section navigation and expandable project case studies.
- The System Monitor is a truthful portfolio evidence dashboard rather than fictional CPU/network telemetry.
- Terminal supports resume-backed `projects`, `project <name>`, `experience`, `achievements`, and command history with ↑/↓.
- Express API for terminal data and Snake high scores.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 and Motion for styling and animation
- Express + `tsx` for the full-stack development/production server
- SQLite via `better-sqlite3` for optional game/auth data
- Node.js `24.21.0` (pinned in `.nvmrc`)

## Setup

Prerequisites: Node.js 24.21.0 and npm.

```bash
git clone https://github.com/sidg2hp/portfolio.git
cd ubuntu-portfolio
npm ci
cp .env.example .env
```

The public portfolio works without environment variables. Set `JWT_SECRET` in `.env` only if you use the optional authentication endpoints.

## Run locally

```bash
npm run dev
```

Open <http://localhost:3000>. The public portfolio is the first screen; use the desktop-mode link near the footer to explore Ubuntu mode. The same command is available as `make dev`. If port 3000 is already in use, the server automatically selects the next available port and prints the URL.

Use the pinned Node 24 runtime. If `better-sqlite3` reports a native module version mismatch, switch to Node 24.21.0 and run `npm ci`; the module must be installed with the runtime that starts Express. A frontend-only preview is available with `npx vite --host 127.0.0.1` (the optional desktop API features require Express).

To choose a port explicitly:

```bash
PORT=4173 npm run dev
```

On Windows PowerShell:

```powershell
$env:PORT=4173; npm run dev
```

## Checks

The repository has one offline-friendly test command. It typechecks the complete TypeScript project and creates a production Vite bundle:

```bash
npm test
```

Equivalent Make target:

```bash
make test
```

## Production build and run

```bash
npm run build
NODE_ENV=production npm run start
```

The production server serves the built frontend, exact resume PDF, and API on port 3000. On Windows PowerShell, use `$env:NODE_ENV="production"; npm run start`.

## Deploy the frontend on Vercel

Vercel serves the Vite build, résumé PDFs, and generated JSON for the public portfolio APIs. `src/content/public-api.ts` supplies the same data to both hosts. The frontend starts a single background request to `/api/backend-wake` on load. Vercel forwards that request to the Render service to start it while the visitor browses. Shared Snake scores and the account API are forwarded to the same service. Snake also saves a personal best in the browser.

The public Vercel project is `portfolio-sidg`. To switch a custom domain, add it to that project and use the exact DNS records from Vercel's domain settings. Keep the Render service's `onrender.com` hostname active for API routing. Verify the site, its PDF download, and the forwarded API before switching records.

## Deploy the backend on Render

The repository includes `render.yaml` with the working Render configuration:

- Build command: `npm ci && npm run build`
- Start command: `npm run start`
- Health check: `/api/contact`
- Node.js: `24.21.0`

If configuring Render manually, use the same commands and set `NODE_ENV=production`. Do not use `vite preview` as the start command; the Express server must run so the API and resume endpoint are available.

## Docker

The Dockerfile pins the Node image, installs the lockfile dependencies, builds the frontend, and runs the Express server:

```bash
docker build -t siddhartha-portfolio .
docker run --rm -p 3000:3000 siddhartha-portfolio
```
Or:

```bash
make docker-build
make docker-run
```

## Content source

`src/content/showcase.ts` and `src/content/additional-projects.ts` contain the twelve public case studies, additional-work archive, and experience history. `src/content/profile.ts` contains identity, skills, achievements, and the desktop catalog; it derives recent projects and experience from the showcase. Express serves the same content. Update these sources when your work changes.

The three supplied PDFs are copied without content edits to `public/resumes/`. The software resume is also copied to `public/Siddhartha_Goswami_Resume.pdf`; `/api/resume` serves it and `/api/resume?download=1` downloads it.

The redesign was grounded in the supplied resumes and public repositories reviewed on 29 November 2026. The latest DGM–MC repository supersedes older numerical claims; the DocQA project is presented as a research harness with a pending confirmatory run. Repository URLs are attached to every case study for inspection. The project visuals are code-drawn editorial illustrations, not screenshots of live services.

`src/studio.css` scopes the public visual system apart from the Ubuntu styles. `BuildSelector.tsx` owns the interactive hero, featured project posters, and engineering field notes. `EngineeringLab.tsx` uses the pure calculations in `src/lib/experiments.ts`; their regression tests are in `experiments.test.ts`. `creative.css` defines the three art directions. `desktop-upgrades.css` defines the refreshed workspace. To regenerate the share image on Windows, run `powershell -File scripts/generate-share-card.ps1`. Keep the existing Render deployment commands above; this redesign needs no new environment variables or services.

## Links

- GitHub: <https://github.com/sidg2hp>
- LinkedIn: <https://www.linkedin.com/in/siddhartha-goswami-1a83681b2/>
- Email: <mailto:sidgos010304@gmail.com>

## Release verification

After building and starting the production server, run `node scripts/smoke.mjs http://localhost:4180`. After the existing Render auto-deploy finishes, run `node scripts/smoke.mjs https://sidg.dev`. The read-only checks cover the release marker, actual JS/CSS assets, current project and experience APIs, all resume variants, and sharing assets.

The Docker runtime explicitly includes `src/content/`, which Express imports for shared project and experience data. After `npm run build`, run `npm run test:runtime` with the pinned Node version to start a server from only the files listed in the Docker runtime stage and execute the production smoke checks. This catches packaging omissions that a full-checkout preview cannot detect.
