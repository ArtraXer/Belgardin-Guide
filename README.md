# Belgardin Guide

A bilingual (Spanish / English) raid guide for **Gate 1 (Belgardin)** and **Gate 2 (Phetus An Kragma)** of the Kazeros Act 2 raid in Lost Ark. Mechanics, patterns and rumble phases are explained step by step, with video clips and a one-page cheatsheet per gate.

**Live demo:** https://belgardin-guide.vercel.app/

> Unofficial fan project. Not affiliated with or endorsed by Smilegate or Amazon Games.

## Features

- **Two languages (ES/EN)** with locale routes (`/es`, `/en`) and a language toggle that keeps you on the same page.
- **Boss HP timeline**: clickable thresholds that jump to the mechanic and open it.
- **Search and filters**: search by name, summary, instructions, tips or HP bar, and filter by severity (wipe risk, important, normal).
- **Collapsible guide entries**: expand or collapse all, shareable links to a specific mechanic (`#id`).
- **Video clips**: YouTube clips with exact start and end times, a thumbnail facade that avoids loading the player until needed, replay button and a link to YouTube. Clips stop when the entry is closed.
- **Cheatsheet viewer**: full-screen lightbox with zoom, download and open-in-new-tab, designed for a second monitor.
- **Scroll-spy sidebar** with section badges, back-to-top button and a "share guide" button.

## Tech stack

- Next.js 15 (App Router) with static generation (`generateStaticParams`)
- React 19 and TypeScript
- Tailwind CSS 4
- lucide-react icons
- ESLint
- Deployed on Vercel

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (it redirects to `/es`).

## Production check

```bash
npm run lint
npm run build
npm run start
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Redirects to `/es` |
| `/{es,en}` | Home and gate selection |
| `/{es,en}/gates/1` | Gate 1 guide: Belgardin |
| `/{es,en}/gates/2` | Gate 2 guide: Phetus An Kragma |

Any other locale or gate number returns a 404.

## Project structure

```text
src/
├── app/
│   ├── [locale]/            # Locale layout, home and gate pages
│   └── not-found.tsx
├── components/
│   ├── GatePage.tsx         # Gate layout: hero, sidebar, search, filters
│   ├── GuideEntry.tsx       # Collapsible mechanic/pattern entry
│   ├── BossHpTimeline.tsx   # Clickable HP thresholds
│   ├── Cheatsheet.tsx       # Image viewer with lightbox
│   ├── YouTubeClipPlayer.tsx
│   ├── LanguageProvider.tsx # ES/EN context driven by the URL
│   └── SiteHeader.tsx
└── content/
    └── gates.ts             # All guide content, typed, in both languages
public/images/               # Boss art, gate images and cheatsheets
```

## Adding or editing content

All the text lives in `src/content/gates.ts`. Each entry is typed (`GuideEntryData`) and has Spanish and English text:

```ts
{
  id: "g1-mechanic-dps-check-190",
  title: { es: "...", en: "..." },
  summary: { es: "...", en: "..." },
  instructions: [{ es: "...", en: "..." }],
  severity: "wipe",          // "normal" | "important" | "wipe"
  videoId: "YOUTUBE_ID",     // optional clip
  videoStart: 120,
  videoEnd: 135,
}
```

To add a threshold to the HP timeline, edit the milestone lists in `src/components/BossHpTimeline.tsx`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel and keep the detected Next.js preset.
3. Deploy.

No database or environment variables are needed.
