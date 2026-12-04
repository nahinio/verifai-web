# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + Tailwind CSS, built as a static site and deployed to a hosting link (Vercel or Netlify). Confirmed by the user. No backend: all data is read from JSON files bundled with the frontend, and demo state lives in `localStorage`. Client-side routing must work on a hosted static site (history-based routing with an SPA rewrite is acceptable; the user confirmed a deployed link rather than opening files from disk).

## Users

Six confirmed roles, each with its own surface:

- **Buyers** in Bangladesh, standing in a shop or at home with a cosmetic product in hand, deciding whether it is genuine, counterfeit or banned. Mobile only. Bangla is their default language. Often checking under time pressure at a counter, possibly with a low-end phone.
- **Shopkeepers** (cosmetics retailers) receiving stock, keeping a "Verified seller" badge, and helping buyers check a product at the counter. Mobile only, Bangla default.
- **Distributors** scanning cartons in from brands and out to shops, proving a shipment passed through them cleanly. Mobile only, Bangla default.
- **Brands and importers** issuing coded labels, watching activation and clone alerts, and running recalls. Desktop web portal.
- **DGDA regulators** (Directorate General of Drug Administration, Bangladesh) monitoring checks nationally, reviewing safety signals, and publishing bans. Desktop web portal.
- **Platform admins** (VerifAi Ops) running organisations, label orders, AI quality and billing. Desktop web portal.

**The evaluating audience for this build is a competition jury** judging Round 1. They will open a deployed link, likely on a laptop, and need to understand the whole platform quickly without a guided walkthrough. Design must make the cross-role mechanism legible to someone who has never seen the product.

## Product Purpose

VerifAi tells a person whether a cosmetic product is genuine, counterfeit or banned, in seconds, by one of three means: scanning a QR code and claiming a hidden scratch-off secret, taking a photo of the label, or sending an SMS. One shared registry serves buyers, shops, distributors, brands and the regulator, so a single claim event becomes evidence everywhere at once.

Success is: a buyer gets an unambiguous verdict with a clear next action; a duplicate claim surfaces as a clone alert to the brand and the regulator without anyone filing a report; and a regulator can go from a cluster of harm reports to a published ban that reaches every app in under an hour.

## Positioning

The mechanism a neighbouring product could not truthfully copy is the **one-time claim**. A serial is public and copyable; the scratch-off secret under it is claimable exactly once. A second claim of the same code is proof of a counterfeit, not a guess, and it propagates automatically into brand clone alerts and the regulator's heat map. Counterfeit detection is therefore a by-product of ordinary buyer checks, with no inspector in the loop.

Second: **AI reads, the registry decides.** Photo recognition and Bangla OCR identify a product and pull its registration number, but the verdict always comes from the registry. The product never claims a cream is safe from a photo, because only a lab test can establish that.

Third: harm reports are counted. Bangladesh currently has no harm record for cosmetics, so the structured voice-to-report path creates the dataset that makes a ban defensible.

## Operating Context

- **Routes and display modes are fixed by the brief.** `/` landing page and `/portal` role picker are responsive websites. `/buyer`, `/distributor`, `/shop` are mobile apps, rendered inside a centred 390 x 844 phone frame with a side panel at widths of 768px and above, and full-screen with no frame below 768px. `/brand`, `/dgda`, `/admin` are sidebar web portals.
- **Shared demo state is the core demonstration.** All portals read and write one `localStorage` state seeded from `seed.json`. An action in one portal must become visible in another: a code claimed twice raises a clone alert in the Brand and DGDA portals; a ban published by DGDA makes the buyer's Photo Check return Banned; a shop scanning stock in makes those codes active. A "Reset demo data" control appears in every side panel and in Admin.
- **Five demo stories (A to E)** run across portals and are launchable from `/portal#stories` and Admin, Demo controls: copy caught, banned at the counter, harm to ban in one minute, brand cannot overprint, records cannot be changed.
- **Global elements on every screen:** a "Demo, synthetic data" banner, an EN / বাং language toggle, and a role switcher (top bar on web portals, side panel on mobile apps).
- Currency is Bangladeshi taka. Districts referenced: Dhaka, Gazipur, Narayanganj, Chattogram, Cumilla, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, Bogura.
- Terminology that must stay exact: DGDA registration number, BSTI (the standards body that issues the real bans), batch, serial, secret, claim, clone alert, safety signal, recall, licensee, hash chain.

## Capabilities and Constraints

**This deliverable is UI only.** Confirmed by the user: no backend, no real camera, no real OCR, no real SMS. Every such capability is simulated in the frontend against JSON.

Confirmed functionality to build:

- Code verification with four verdicts: Verified first claim, Already claimed, Banned or recalled, Cannot verify. A canvas scratch-off reveals the secret.
- Photo Check: upload or sample-photo grid, a staged progress sequence (Identifying, Reading label, Checking registry), a match with a confidence bar, OCR fields found, then a registry verdict.
- SMS simulator: a chat-style thread to "VerifAi 16XXX" that replies in Bangla after a delay.
- Harm report: a simulated voice recording with a waveform, or free text, plus product and district pickers, and a "See what we understood" preview of the extracted structured fields.
- Shop: stock receipt (which activates codes), inventory with expiry chips, ban and recall alerts, counter mode.
- Distributor: scan in against a dispatch note with mismatch warning, scan out with delivery note, stock and shipments.
- Brand: KPI dashboard, products, batch creation with an overprint cap that blocks exceeding declared quantity plus 2%, label orders with a one-time print file, supply chain flow, clone alerts with timeline and map, complaints, recalls, billing, settings.
- DGDA: overview, a Bangladesh district heat map with Banned checks / Clones / Harm reports layers, a safety-signal review queue with Dismiss, Investigate and Publish ban actions, clone hotspots, bans and recalls, registry, licensees, a hash-chain audit log with Verify chain and a Tamper toggle, reports.
- Admin: overview, organisations, users, label orders and printers, AI quality evals, system metrics, billing, demo controls.

Constraints the user made binding:

- **No emoji anywhere** in the platform.
- **No em dashes** in any copy.
- **Light mode is primary.** Not a dark-first interface.
- Restrained, credible typography and colour. The user explicitly rejected a generic AI-generated look.
- Placeholder imagery is used for now, and every placeholder must be documented with a prompt and an idea so the user can replace it later.

## Brand Commitments

- Name: **VerifAi**. Team: Aethermind, 2026.
- Logo on hand at `assets/VerifAi.png`, supplied by the user as the primary mark.
- **Bilingual, Bangla-first on consumer surfaces.** Buyer, shop and distributor apps default to বাং; web portals default to EN. Bangla copy is specified verbatim in the brief for many screens and must be used as written.
- Fifteen UI reference images at `demo-ui-idea/1.png` to `15.png`, which the user asked to draw heavily from. They are directional, not a style the build must copy literally.
- Voice rules the user set, from the brief's copy rules: never say "safe" or "genuine" on the basis of a photo, use "Registered" or "Cannot verify" instead; buyer-facing copy is short, one action per screen; every red verdict states what to do next; anywhere numbers appear, label them as demo data.

## Evidence on Hand

- **Real:** the banned-product list is drawn from genuine public BSTI notices (July 2022 and August 2026) with named products and mercury ppm readings, each labelled with its source and date. The problem statistics on the landing page are real and carry source lines: 22 of 26 creams tested contained mercury, 17 of 34 imported samples were substandard, roughly 1,100 crore taka of duty lost per year, and zero existing harm records.
- **Synthetic:** every brand, importer, distributor, shop, person, DGDA registration number, batch, code, price and activity figure is fictional and must be labelled as demo data. Six brands (B01 to B06), eight products (P01 to P08), six batches, three distributors, 25 shops, and 30 days of pre-seeded activity are specified in the brief.
- **Fabrication boundary:** no real customer names, no testimonials, no press, no benchmarks, no partnership or deployment claims. The AI quality figures (84% top-1 product identification, 88% OCR, 86% voice extraction) are specified in the brief and must stay labelled "test set, synthetic".
- Assets the user must still supply: all photography. Placeholders ship now, documented with prompts.

## Product Principles

1. **The verdict is the product.** Every path, scan, photo or SMS, resolves to one of four unambiguous verdicts, and a red verdict always ends in an action the person can take.
2. **AI reads, the registry decides.** Recognition is shown as evidence with its confidence exposed; it never produces a safety claim.
3. **One claim event, six viewpoints.** The same fact must be visible, consistently labelled, in whichever portal it reaches. Cross-portal continuity is what proves the platform.
4. **Bangla is not a translation layer.** Consumer surfaces are designed in Bangla first, so line lengths, numerals and type sizes have to work in Bangla before English.
5. **Honest about being a demo.** Synthetic data is labelled wherever it appears, so credibility comes from the mechanism rather than from inflated numbers.

## Accessibility & Inclusion

- Bangla and English must both render correctly, including Bengali numerals where the brief uses them. Type choices must include a Bangla face with proper conjunct support.
- Buyer, shop and distributor surfaces target low-end Android phones held one-handed at a shop counter: large touch targets, high contrast in bright light, one primary action per screen.
- Verdicts must not rely on colour alone. Each carries an icon and explicit text, since red and green distinctions fail for colour-blind users and the stakes are a product someone may put on their skin.
- The harm-report voice path exists partly for users who cannot comfortably type Bangla.
