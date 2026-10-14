# Belgardin guide

Starter web project built with Next.js App Router, TypeScript and Tailwind CSS. Designed for Vercel deployment.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production check

```bash
npm run build
npm run start
```

## Routes
- `/` — homepage and gate selection
- `/gates/1` — gate one guide structure
- `/gates/2` — gate two guide structure

## Content status
The site intentionally contains no claims about real raid mechanics because the raid has not yet been identified. Replace the generic descriptions in `src/content/gates.ts` and `src/components/GatePage.tsx` once the exact raid/version/difficulty is confirmed. Images live in `public/images/`.

## Deploy to Vercel
1. Create a Git repository and push this project to GitHub.
2. Import the repository into Vercel.
3. Keep the detected Next.js framework preset and deploy.

The project uses static route params for both gate pages. No database or environment variables are required for this starter version.
