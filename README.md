# VerifAi

Real, fake or banned? Know in seconds.

A static frontend demo of a cosmetics authenticity and safety platform for
Bangladesh. Eight routes, one shared demo state, no backend.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

Deploy `dist/` to any static host. `vercel.json` and `public/_redirects` carry
the SPA rewrite that client-side routing needs.

## Routes

| Route | What it is | How it renders |
| --- | --- | --- |
| `/` | Landing page | Responsive site |
| `/portal` | Role picker and the five demo stories | Responsive site |
| `/buyer` | Buyer app | Phone frame at 768px and up, full screen below |
| `/shop` | Shop app | Phone frame at 768px and up, full screen below |
| `/distributor` | Distributor app | Phone frame at 768px and up, full screen below |
| `/brand` | Brand and importer portal | Sidebar portal |
| `/dgda` | Regulator portal | Sidebar portal |
| `/admin` | Platform admin | Sidebar portal |

## The demo state

Every portal reads and writes one object in `localStorage`, seeded from
`src/data/seed.json`. An action in one surface shows up in another, which is
the thing worth demonstrating:

- Claim a code twice in `/buyer` and a clone alert appears in `/brand` and `/dgda`.
- Publish a ban in `/dgda` and `/buyer` photo checks return Banned, while `/shop` gets a shelf alert.
- Confirm a stock receipt in `/shop` and those codes become claimable.

Open two tabs on different portals and they stay in step. "Reset demo data"
sits in every side panel and in Admin, Demo controls.

## What is real and what is not

**Real:** the banned product list and its mercury readings come from public
BSTI notices of July 2022 and August 2026. The four problem statistics on the
landing page are sourced and carry their source line.

**Synthetic:** every brand, importer, distributor, shop, person, DGDA
registration number, batch, code, price and activity figure. A "Demo, synthetic
data" banner is on every surface, deliberately.

## Project layout

```
src/
  components/     the design system: Icon, Weave, VerdictCard, DistrictMap, shells
  data/seed.json  all synthetic data
  lib/            verify.js (verdict logic), format.js, copy.js (bn/en strings)
  routes/         one file per route
  state/demo.jsx  shared localStorage state and the hash chain
docs/
  PLACEHOLDER-IMAGES.md   how to swap the drawn placeholders for photography
PRODUCT.md        product context
```

## Language

Buyer, shop and distributor default to Bangla. Web portals default to English.
The toggle is in every top bar and side panel. Latin is set in Inter, Bangla in
Anek Bangla, and serials and batch numbers in Spline Sans Mono. All three are
self-hosted from `public/fonts/`, so there is no CDN dependency.
