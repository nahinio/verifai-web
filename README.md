# VerifAi

Verify any cosmetic in seconds.

A counterfeit-detection system for the Bangladeshi cosmetics market. Every
genuine unit carries a one-time code minted by the brand. A buyer scratches it,
scans it and gets a verdict: genuine, already claimed, or unknown. The same
record is visible to the brand, the importer, the distributor, the shop and the
regulator, so one scan is the whole supply chain's evidence.

This repo is the web front end: the public landing page plus the six role
portals (buyer, brand, distributor, shop, DGDA, admin), each a demo of the real
product flow.

## Stack

React 18, Vite 5, Tailwind 3, React Router 6. No backend; the demo data is
local. Routes are code-split with `React.lazy`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the build locally
```

Node 18 or newer.

## Deploy to Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). Vercel detects
Vite, so the defaults are already right:

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

No environment variables are required. `vercel.json` handles the SPA rewrite and
the asset cache headers, and the build reads Vercel's own domain variable to
write absolute `og:` URLs for link previews. To pin a custom domain instead, set
`SITE_URL` in the project's environment variables.

## Layout

```
src/
  routes/      one file per page, lazy loaded
  components/  shared UI
  data/        demo records and sample codes
  state/       shared context providers
  lib/         helpers
  styles/      Tailwind entry and design tokens
public/        images, fonts, og.jpg, favicons
scripts/       image optimisation (masters are kept outside this repo)
```
