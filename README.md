# AFFORDABLE Fencing & Landscaping

Marketing website for **AFFORDABLE Fencing & Landscaping** (Dan), a fence contractor in Colchester, Essex.

🔗 **Live:** https://affordable-fencing.vercel.app

## About

A warm, natural, "garden studio" single-page site (cream + forest green + cedar, with an organic/botanical design language). Built to convert local enquiries for wood fence installation, repairs & maintenance and landscaping — phone-first, with a friendly, approachable tone centred on Dan's reputation.

- **Business:** AFFORDABLE Fencing & Landscaping
- **Location:** Royal Ct, Colchester CO4 3GB
- **Phone:** 07591 805013

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 + TypeScript
- [Framer Motion](https://www.framer.com/motion/) — scroll-driven "fence build" visualisation & reveals
- CSS custom properties for design tokens
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |

## Structure

```
app/            App Router entry (layout, page, globals)
components/     Hero, Services, FenceBuild, Gallery, Reviews, WhyDan, …
lib/            Shared site config + image references
public/         Static assets
```

## Deployment

Pushes to `main` deploy automatically via Vercel's Git integration. The build is fully static and needs no environment variables.
