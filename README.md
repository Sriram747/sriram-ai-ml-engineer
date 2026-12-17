# Sriram S — AI / ML Engineer 3D Portfolio

Responsive 3D portfolio built with React, TypeScript, Vite, Tailwind CSS, Three.js (`@react-three/fiber` + `@react-three/drei`), Framer Motion, React Router, and EmailJS.

## Features

- Dark AI-laboratory UI with floating glass navbar, active-section highlight, mobile menu, and scroll progress bar.
- Typed content separation in `src/data/` (`profile.ts`, `skills.ts`, `projects.ts`, `research.ts`, `timeline.ts`, `workflow.ts`, `navigation.ts`).
- Status badges (`Implemented`, `Research experiment`, `Proposed`) and `"Illustrative simulation"` badges on every visual/animated module.
- Dedicated project detail pages (`/projects/:slug`) and a dedicated Financial Stress Intelligence System research page (`/research/financial-stress-intelligence`).
- Lazy-loaded, viewport-gated 3D scenes with automatic `prefers-reduced-motion` and WebGL fallback support.
- Direct email contact card (`sriramsofficial1672@gmail.com`) with one-click copy and `mailto:` link.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Resume PDF Setup

Place your resume PDF at:

```text
public/Sriram_S_Resume.pdf
```

Then set `resumePdfPath: '/Sriram_S_Resume.pdf'` in `src/data/profile.ts`. The **Download Resume** buttons in the Hero and Resume sections enable automatically while keeping dead links hidden when no PDF is attached.

## EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com) and configure a Service + Template.
2. Copy `.env.example` to `.env` and populate:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

## Production Build

```bash
npm run build
npm run preview
```

## Live Portfolio Deployment

### Option A: GitHub Pages (`https://sriram747.github.io/sriram-ai-ml-engineer/`)

Push this `portfolio` folder to `Sriram747/sriram-ai-ml-engineer` on GitHub. The workflow in `.github/workflows/deploy.yml` builds with `GITHUB_PAGES=true` (setting Vite `base` to `/sriram-ai-ml-engineer/`) and deploys `dist/` to GitHub Pages automatically.

### Option B: Vercel (`https://sriram-ai-ml-engineer.vercel.app`)

1. Import this `portfolio` folder as a Vite project in Vercel (Root Directory: `portfolio` if deploying from the monorepo).
2. Set the Vercel **Project Name** to `sriram-ai-ml-engineer` (or `sriram-ai-ml-developer`) so your live URL becomes `https://sriram-ai-ml-engineer.vercel.app`. You can also attach a custom domain in **Project Settings → Domains**.
3. Build Command: `npm run build` · Output Directory: `dist`.
4. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in Vercel Project Settings → Environment Variables.
5. For SPA routing on direct visits to `/sriram-ai-ml-engineer`, `/projects/*`, or `/research/*`, `vercel.json` rewrites routes to `/index.html`.
