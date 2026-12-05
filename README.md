<div align="center">

<img src="public/logo.webp" alt="VerifAi" width="76" />

# VerifAi

**Verify any cosmetic in seconds: real, fake or banned.**

[![React](https://img.shields.io/badge/React%2018-149ECA?style=flat&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite%205-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%203-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![React Router](https://img.shields.io/badge/Router%206-CA4245?style=flat&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Vercel](https://img.shields.io/badge/Deploy%20on%20Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/new)

</div>

---

## What it is

Counterfeit cosmetics move through Bangladesh faster than anyone can trace them.
VerifAi gives every genuine unit a one time code, minted by the brand and printed
once. A buyer scratches it, scans it and gets a verdict in seconds: **genuine**,
**already claimed**, **recalled**, or **never shipped**.

The same record is open to all six parties at once. The brand that minted the code,
the distributor that moved the carton, the shop that sold it, the regulator watching
for harm, and the buyer holding the bottle all read one shared truth, so a single
scan becomes the whole supply chain's evidence.

This repository is the web front end: the public site plus six working role apps,
every one of them driven by the same local demo state. Switch between **English and
বাংলা** anywhere with the language toggle.

---

## Run it

Node 18 or newer.

```bash
git clone https://github.com/nahinio/verifai-web.git
cd verifai-web
npm install
npm run dev
```

Open **http://localhost:5173**.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve that build locally |

---

## Where to go

Every route is a real screen, not a mockup. Changes in one show up in the others,
because all seven share one live demo state.

| Route | What you get |
| :--- | :--- |
| **`/`** | Landing page. The pitch, how it works, the demo film, and a code checker you can type into right away. |
| **`/portal`** | The role picker. One door into all six apps below. Start here. |
| **`/buyer`** | Buyer's phone app. Home, Scan, Photo, Report, History. Scan a code, read the verdict, claim the unit. |
| **`/shop`** | Shop counter app. Home, Receive, Stock, Alerts, Profile. Receive cartons and check a unit before selling it. |
| **`/distributor`** | Distributor app. Home, Scan in, Scan out, Stock, Shipments. Move cartons and keep the chain unbroken. |
| **`/brand`** | Brand console. Dashboard, Products, Batches and codes, Label orders, Supply chain, Clone alerts. Mint codes and watch where they surface. |
| **`/dgda`** | Regulator console. Overview, Heat map, Safety signals, Clone hotspots, Bans and recalls, Registry. Spot harm early and act on it. |
| **`/admin`** | Operator console. Overview, Organisations, Users, Label orders and printers, AI quality, System. |

### Codes to try

Paste any of these into the checker on `/` or the Scan tab in `/buyer`.

| Serial | Secret | What happens |
| :--- | :--- | :--- |
| `VFA-HB2611A-000101` | `3KD-82M-QX7` | Verified, first claim |
| `VFA-HB2611A-000042` | `7Q4-K9X-2MP` | Already claimed in Dhanmondi |
| `VFA-NA2609B-000310` | `9PL-44T-HC2` | Active code, recalled batch |
| `VFA-NF2612A-000005` | `2WX-7NB-M4R` | Claimed before a shop ever received it |
| `VFA-HB2611A-000999` | `000-000-000` | Wrong secret, cannot verify |

---

## AI Usage & Disclosure

This project used AI tools during the Round 1 phase. As required by Rule 7.2 of the Aethermind 2026 rulebook, every tool is listed below.

| Area | Tool | How it was used |
|---|---|---|
| Documentation & research | **Claude Opus 5.5** (Anthropic) | Drafting the product documentation, business plan, pitch content and video script; summarising public sources |
| Synthetic data | **Claude Opus 5.5** (Anthropic) | Generating the demo dataset: fictional brands, products, batches, codes, shops and activity numbers |
| UI design & frontend | **Google Antigravity** (AI-assisted IDE) | Help with UI layout, components and frontend code |
| Video | **Remotion** + **Google Antigravity** | The pitch video was built with Remotion (a React video framework), with code written using Antigravity's AI assistance |

### Notes

- **Human review:** All AI-generated text, code and data were reviewed, edited and tested by the team before use.
- **Real vs synthetic data:** The banned-product list comes from public BSTI notices. All other data (brands, shops, codes, numbers) is synthetic and for demonstration only.
- **Current scope:** This repository contains only the static frontend mockup and documentation. No backend, database or AI model code is included before the build phase (Dec 11, 2026, 12:00 PM).
- **Outside APIs and open-source tools** used in the build phase (for example vision, OCR and speech-to-text services) will be added to this section as they are integrated.
---

## Layout

```
src/
  routes/       one file per page, each lazy loaded
  components/   shared UI
  state/        the demo state every role reads and writes
  data/         seed records, batches, codes
  lib/          verification logic, formatting, bilingual copy
  styles/       Tailwind entry and design tokens
public/         images, fonts, favicons, og image
scripts/        image optimisation, masters kept outside this repo
```

No backend. Everything runs in the browser against the seed data.
