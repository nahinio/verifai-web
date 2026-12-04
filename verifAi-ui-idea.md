# VerifAi — Frontend Demo Spec

## 0. Ground rules

**Routing:**

| Route | Type | Display |
|---|---|---|
| `/` | Landing page | Responsive website |
| `/portal` | Role picker | Responsive website |
| `/buyer` | Mobile app | Phone frame on desktop, full-screen on mobile |
| `/distributor` | Mobile app | Phone frame on desktop, full-screen on mobile |
| `/shop` | Mobile app | Phone frame on desktop, full-screen on mobile |
| `/brand` | Web portal | Sidebar layout; responsive |
| `/dgda` | Web portal | Sidebar layout; responsive |
| `/admin` | Web portal | Sidebar layout; responsive |

**Phone frame rule:**

- **Wide screens (≥ 768px):** Mobile apps render inside a centred phone frame (390 × 844), with a soft background behind it. Next to the frame, show a small side panel: "You're viewing the Buyer app · Switch role · Reset demo".
- **Narrow screens (< 768px):** No frame and no side panel; the app fills the screen.

**Shared demo state (the key demo trick):**

All portals read and write one shared state in `localStorage`, seeded from `seed.json`. An action in one portal then shows up in another:

- A buyer claims a code twice → a clone alert appears in the Brand and DGDA portals.
- DGDA publishes a ban → the buyer's Photo Check returns **Banned**.
- A shop scans stock in → those codes become **active**.

Add a **"Reset demo data"** button in every side panel and in Admin.

**Global elements, on every screen:**

- **Demo banner:** "Demo · synthetic data"
- **Language toggle:** EN / বাং. Buyer, shop and distributor apps default to **বাং**.
- **Role switcher:** in the top bar of web portals and the side panel of mobile apps.

**Competition rule:** Round 1 allows a static frontend only. All data comes from JSON files in the frontend; there is no backend.

---

## 1. Synthetic data (seed.json)

All brands, shops, people and registration numbers are **fictional**. The banned products are **real public BSTI bans**, labelled with source and date.

### 1.1 Brands and importers

| ID | Name | Type | City | Plan |
|---|---|---|---|---|
| B01 | Seoul Glow Imports BD | Importer (Korea) | Dhaka | Pro |
| B02 | Kumo Japan Beauty Ltd | Importer (Japan) | Dhaka | Labels only |
| B03 | Aurora Derma Bangladesh | Importer (EU) | Chattogram | Pro |
| B04 | Nirmol Naturals | Local D2C | Dhaka | Labels only |
| B05 | Shuvra Cosmetics | Local, mid-size | Gazipur | Not a customer (registered, uncoded) |
| B06 | Bonolota Herbal | Local | Bogura | Not a customer (registered, uncoded) |

### 1.2 Products

| ID | Product | Brand | Price | DGDA reg (synthetic) | Status | Coded |
|---|---|---|---|---|---|---|
| P01 | Hanbit Rice Water Toner 150ml | B01 | ৳1,450 | DGDA/COS/2025/01234 | Registered | ✓ |
| P02 | Hanbit Snail Repair Cream 50g | B01 | ৳1,850 | DGDA/COS/2025/01235 | Registered | ✓ |
| P03 | Kumo Sakura UV Milk SPF50 60ml | B02 | ৳1,990 | DGDA/COS/2025/02210 | Registered | ✓ |
| P04 | Aurora Ceramide Moisturiser 50ml | B03 | ৳2,400 | DGDA/COS/2026/00317 | Registered | ✓ |
| P05 | Nirmol Turmeric Face Wash 100ml | B04 | ৳420 | DGDA/COS/2026/00988 | Registered | ✓ |
| P06 | Nirmol Aloe Night Gel 50g | B04 | ৳550 | DGDA/COS/2026/00989 | **Recalled** (batch NA-2609B) | ✓ |
| P07 | Shuvra Glow Cream 30g | B05 | ৳260 | DGDA/COS/2024/04412 | Registered | ✗ |
| P08 | Bonolota Neem Soap 100g | B06 | ৳120 | DGDA/COS/2024/05120 | Registered | ✗ |

### 1.3 Banned list (real BSTI notices)

| Product | Mercury (ppm) | Banned or flagged |
|---|---|---|
| Chandni Whitening Cream | 120.39 | BSTI, Jul 2022 · flagged again Aug 2026 |
| New Face Beauty Cream | 44.72 | BSTI, Jul 2022 · Aug 2026 |
| Noor Whitening Cream | 82.76 | BSTI, Jul 2022 · Aug 2026 |
| Dew Beauty Cream | 123.37 | BSTI, Aug 2026 |
| Gauri Beauty Cream | 56.93 | BSTI, Aug 2026 |
| Navia Beauty Cream | 59.82 | BSTI, Aug 2026 |
| Golden Pearl Beauty Cream | — | BSTI, Jul 2022 |
| Faiza Cream | — | BSTI, Jul 2022 |

**Hidden demo item:** *"Glowmax Pearl Night Cream"* is **not banned at the start**. DGDA bans it live during the demo (Scenario C).

### 1.4 Batches and codes

**Batches:**

| Batch | Product | Units | Mfg / Expiry | Status |
|---|---|---|---|---|
| HB-2611A | P01 | 20,000 | Nov 2026 / Nov 2028 | Dispatched |
| HB-2611B | P02 | 15,000 | Nov 2026 / Nov 2028 | Dispatched |
| KS-2610A | P03 | 10,000 | Oct 2026 / Oct 2028 | Dispatched |
| AD-2609A | P04 | 8,000 | Sep 2026 / Sep 2028 | Dispatched |
| NA-2609B | P06 | 12,000 | Sep 2026 / Mar 2028 | **Recalled** |
| NF-2612A | P05 | 25,000 | Dec 2026 / Dec 2028 | Printed, not dispatched |

**Code format:**

- **Serial:** `VFA-HB2611A-000042`
- **Secret:** `7Q4-K9X-2MP`
- **Status:** inactive → active → claimed

**Ready-made demo codes** (show these on a "Demo codes" card in the side panel):

| Serial | Secret | State | Demo result |
|---|---|---|---|
| VFA-HB2611A-000101 | 3KD-82M-QX7 | Active | ✅ Verified, first claim |
| VFA-HB2611A-000042 | 7Q4-K9X-2MP | Claimed 28 Nov, Dhanmondi, Dhaka | 🟥 Already claimed |
| VFA-NA2609B-000310 | 9PL-44T-HC2 | Active, recalled batch | 🟥 Recalled |
| VFA-NF2612A-000005 | 2WX-7NB-M4R | **Inactive** (never received by a shop) | 🟨 Claimed before activation |
| VFA-HB2611A-000999 | 000-000-000 | Wrong secret | 🟨 Cannot verify |

### 1.5 Supply chain

**Distributors:**

| ID | Name | Area |
|---|---|---|
| D01 | Padma Distribution | Dhaka |
| D02 | Karnaphuli Traders | Chattogram |
| D03 | Surma Supply | Sylhet |

**Shops (25 total). Examples:**

| ID | Shop | Area | Badge |
|---|---|---|---|
| S01 | Rupkotha Cosmetics | Dhanmondi, Dhaka | Verified |
| S02 | Glow Corner | Bashundhara City, Dhaka | Verified |
| S03 | Shajghor | Mirpur 10, Dhaka | Verified |
| S04 | Ayna Beauty | Uttara, Dhaka | Pending |
| S05 | Meghna Store | GEC, Chattogram | Verified |
| S06 | Zindabazar Beauty House | Sylhet | **Flagged** (clone claims) |

**Districts used:** Dhaka, Gazipur, Narayanganj, Chattogram, Cumilla, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, Bogura.

### 1.6 Activity (pre-seeded, last 30 days)

| Metric | Value |
|---|---|
| Total checks | 48,213 |
| Code claims | 31,450 |
| Photo Checks | 12,906 |
| SMS checks | 3,857 |
| Banned products detected | 1,284 |
| Clone alerts | 96 |
| Harm reports | 412 |
| Districts active | 38 / 64 |

**Clone alerts (examples):**

- **000042:** Dhanmondi, Dhaka (28 Nov) → Zindabazar, Sylhet (1 Dec)
- **Cluster:** 11 clone claims for batch HB-2611B in Sylhet within 7 days

**Harm spike (for Scenario C):**

- **What:** Glowmax Pearl Night Cream in **Narayanganj**
- **Numbers:** 37 reports in 14 days, against a baseline of 3
- **Top symptoms:** burning, rash, dark patches

**Sample harm report (structured):**

```json
{ "id": "R-2026-0412", "product": "Glowmax Pearl Night Cream",
  "symptoms": ["burning", "rash"], "duration_weeks": 3,
  "bought_at": "Chashara market", "district": "Narayanganj",
  "channel": "voice", "status": "awaiting review" }
```

**Brand dashboard numbers (Seoul Glow):**

- Labels issued: 1,20,000
- Activated: 86,400
- Claimed: 3,912 (4.5%)
- Clone alerts: 7
- Complaints: 3

---

## 2. Landing page (`/`)

| Section | Content |
|---|---|
| **Nav** | Logo VerifAi · How it works · For business · Impact · Pricing · **Open portal** (button) |
| **Hero** | H1: **"Real, fake or banned? Know in seconds."** · Sub: *Instantly know if any product is genuine, counterfeit or banned, with one scan, photo or message.* · Buttons: **Try buyer demo** → `/buyer`, **Open portals** → `/portal` · Right side: phone mockup showing the "Verified, first claim" screen |
| **Problem strip** | 4 stat cards: **22 of 26** creams tested had mercury · **17 of 34** imported samples substandard · **৳1,100 cr** duty lost/yr · **0** harm records. Small source line under each. |
| **How it works** | 3 cards: **Scan & claim** · **Photo check** · **Report harm**, each with 1 line and an icon |
| **Live mini-demo** | Scratch card widget: "Scratch → Verified". Second click: "Already claimed in Sylhet." |
| **Who it's for** | 6 role cards, each linking to its portal: Buyers (free) · Shops (free) · Distributors (free) · Brands & importers · DGDA (free) · Admin |
| **AI inside** | 4 small items: Product recognition · Bangla OCR · Voice-to-report · Clone hotspot detection. Line: *"AI reads. Our registry decides."* |
| **Impact** | SDG 3.9 + 12.4 badges · "Ban to shelf in < 1 hour" · "Every harm counted" |
| **Pricing** | Buyers, shops, DGDA: **Free** · Brands: **৳1.80 per coded label** · Pro dashboard: **৳5,000/mo** |
| **FAQ** (5) | Is it free for buyers? · Does it say a cream is safe? (No — only lab tests can.) · Do I need an app? · What data do you store? · How do brands join? |
| **Footer** | "Demo with synthetic data. Ban list from public BSTI notices." · Team · Aethermind 2026 |

---

## 3. Role picker (`/portal`)

- **Title:** "Choose your portal"
- **Two groups:**
  - **Mobile apps:** Buyer · Shop · Distributor
  - **Web portals:** Brand / Importer · Regulator (DGDA) · Admin
- **Each card shows:** icon, role name, one line on what they do, and a "Log in as demo user" button. Examples:
  - **Buyer:** "Check products, report harm" · demo user *Guest*
  - **Shop:** "Receive stock, show badge" · demo user *Rupkotha Cosmetics*
  - **Distributor:** "Scan stock in and out" · demo user *Padma Distribution*
  - **Brand:** "Issue codes, see clones" · demo user *Seoul Glow Imports BD*
  - **DGDA:** "Monitor, review, publish bans" · demo user *Inspector, DGDA Dhaka*
  - **Admin:** "Run the platform" · demo user *VerifAi Ops*
- **Bottom link:** "New here? Watch the 2-minute demo story" → `/portal#stories` (see Section 10)

---

## 4. Buyer app (`/buyer`), mobile

**Bottom tabs:** Home · Scan · Photo · Report · History

| Screen | Components | Key text (বাং / EN) |
|---|---|---|
| **Home** | Greeting; 3 big action buttons; "Banned this month" carousel (3 items); nearest verified shops (2) | "পণ্য যাচাই করুন" / "Check a product" · buttons: **QR স্ক্যান · ছবি তুলুন · SMS** |
| **Scan QR** | Fake camera viewfinder with animated frame; "Use demo code" dropdown; manual serial input | "QR কোডটি ফ্রেমে রাখুন" |
| **Product info** (visible QR) | Product photo, name, brand, importer, DGDA reg, batch, expiry, status chip; **"Scratch & claim"** button | "এটি নিবন্ধিত পণ্য। আসল কিনা জানতে কোডটি ঘষুন।" |
| **Scratch & claim** | Scratch-off canvas showing the secret; input pre-filled; **Claim** button | "লুকানো কোডটি ঘষে বের করুন" |
| **Verdict: Verified** | Green full-screen result; claim time and district; "Save to history" | **"যাচাই সম্পন্ন — আপনিই প্রথম দাবিদার"** / "Verified, first claim" |
| **Verdict: Already claimed** | Red result; first-claim time and district; "Return to shop" tips; "Report this shop" | **"এই কোড আগেই দাবি করা হয়েছে — ১ ডিসেম্বর, সিলেট। একটি পণ্য নকল।"** |
| **Verdict: Banned / recalled** | Red result; authority, date, ppm; "Do not use"; "Report harm" button | **"নিষিদ্ধ পণ্য — BSTI, আগস্ট ২০২৬। ব্যবহার করবেন না।"** |
| **Verdict: Cannot verify** | Amber result; what we could and couldn't confirm; next steps | **"যাচাই করা যায়নি।"** + 3 tips |
| **Photo Check** | Upload/camera button; **"Try a sample photo"** grid (6: 2 banned, 2 registered, 1 coded, 1 blurry); progress steps: *Identifying → Reading label → Checking registry* | "পণ্যের সামনের দিকের ছবি তুলুন" |
| **Photo result** | Matched product + confidence bar; OCR fields found (reg no., batch); verdict card | Registered: **"নিবন্ধিত পণ্য। ছবি দেখে আসল নিশ্চিত করা যায় না।"** |
| **SMS simulator** | Chat-style SMS thread to **"VerifAi 16XXX"**; hint chip: `VFA <serial> <code>`; typing sends → reply in Bangla after 1s | Reply: "VerifAi: যাচাই সম্পন্ন। Hanbit Toner, ব্যাচ HB-2611A, মেয়াদ নভে ২০২৮।" |
| **Report harm** | Big mic button (fake recording, waveform, 0:00–0:15); or text box; product picker; district picker; **"See what we understood"** preview showing the extracted JSON as friendly fields | "কী সমস্যা হয়েছে বলুন" → "আপনার রিপোর্ট নম্বর R-2026-0413। ব্যবহার বন্ধ করুন ও ডাক্তার দেখান।" |
| **History** | List of past checks with verdict chips | "আমার যাচাই" |
| **Verified shops** | List and mini-map of verified shops nearby | "যাচাইকৃত দোকান" |

---

## 5. Shop app (`/shop`), mobile

**Bottom tabs:** Home · Receive · Stock · Alerts · Profile

| Screen | Components | Key text |
|---|---|---|
| **Home** | Badge status card (Verified ✓); today's stats (received, buyer checks at shop); "Help a buyer verify" button; latest 2 alerts | "রূপকথা কসমেটিকস · যাচাইকৃত বিক্রেতা" |
| **Receive stock** | Scan carton or unit QR (simulated); list of scanned items; **Confirm receipt** → codes become active | "পণ্য গ্রহণ নিশ্চিত হয়েছে · ২৪০টি কোড সক্রিয়" |
| **Stock** | Inventory by product: qty, batch, expiry chip (green, amber < 90 days, red expired); filters | "মেয়াদ শেষ হচ্ছে: ৩টি পণ্য" |
| **Alerts** | Ban, recall and expiry alerts. Example: "Nirmol Aloe Night Gel batch NA-2609B recalled — remove 18 units" | "রিকল: শেলফ থেকে সরান" |
| **Counter mode** | Large QR the buyer can scan + "Verify for customer" (scan the buyer's product, show the result on a large screen) | "গ্রাহকের পণ্য যাচাই করুন" |
| **Profile** | Shop info, badge rules, buyer checks count, complaints (0) | "ব্যাজ রাখতে: সব পণ্য স্ক্যান করুন" |

---

## 6. Distributor app (`/distributor`), mobile

**Bottom tabs:** Home · Scan in · Scan out · Stock · Shipments

| Screen | Components | Key text |
|---|---|---|
| **Home** | Today: cartons in, out, pending; alerts | "পদ্মা ডিস্ট্রিবিউশন" |
| **Scan in** | Scan carton from brand → matches against the brand's dispatch note; mismatch warning | "চালান মিলেছে: HB-2611A · ২,০০০ ইউনিট" |
| **Scan out** | Pick shop → scan cartons → generate delivery note | "রূপকথা কসমেটিকসে পাঠানো হয়েছে" |
| **Stock** | Stock by product and batch | — |
| **Shipments** | In/out list with status chips | — |
| **Alerts** | "A unit from your shipment was claimed twice in Sylhet" (with proof that it passed through them cleanly) | — |

---

## 7. Brand / Importer portal (`/brand`), web

**Sidebar:** Dashboard · Products · Batches & codes · Label orders · Supply chain · Clone alerts · Complaints · Recalls · Billing · Settings

| Page | Components | Synthetic content |
|---|---|---|
| **Dashboard** | KPI cards (labels issued, activated, claimed %, clone alerts, complaints); claims-over-time line chart; district map with clone dots; latest alerts table | Seoul Glow numbers from 1.6 |
| **Products** | Table: name, DGDA reg, status, coded ✓, price; "Add product" (reg-number check against registry) | P01, P02 |
| **Batches & codes** | Batch table; **Create batch** form (product, batch no., quantity, source document: production record / Bill of Entry); cap shown | Demo: entering **25,000** when the declared quantity is 20,000 → **"Blocked: exceeds declared quantity + 2%"** |
| **Label orders** | Order labels → choose printer → price preview (qty × ৳1.80) → "Download one-time print file" (disabled after first download) | Order #LO-1042: 20,000 labels · ৳36,000 |
| **Supply chain** | Flow: Brand → Distributor → Shops, with counts; per-batch activation % | HB-2611A: 20,000 → D01 12,000 / D03 8,000 → 14 shops |
| **Clone alerts** | Alert list with severity; detail drawer: timeline of claims, map, shops involved; "Notify DGDA" (already auto-sent) | 000042 Dhanmondi → Sylhet; HB-2611B Sylhet cluster |
| **Complaints** | Linked harm reports per batch (anonymised) | 3 reports, P02 |
| **Recalls** | Create recall: product, batch, region → preview of affected shops and units → publish | Recall NA-2609B (Nirmol) as example |
| **Billing** | Label invoices, Pro plan, payment status (bKash/bank) | 3 invoices, 1 due |
| **Settings** | Team members, roles, API key (Pro) | — |

---

## 8. Regulator portal: DGDA (`/dgda`), web

**Sidebar:** Overview · Heat-map · Safety signals · Clone hotspots · Bans & recalls · Registry · Licensees · Audit log · Reports

| Page | Components | Synthetic content |
|---|---|---|
| **Overview** | KPI cards (checks, banned detected, clone alerts, harm reports, districts active); trend chart; "Needs review" list | Numbers from 1.6 |
| **Heat-map** | Bangladesh district map; layer toggles: **Banned checks · Clones · Harm reports**; district drill-down panel | Hotspots: Narayanganj (harm), Sylhet (clones), Chattogram (banned checks) |
| **Safety signals** | Review queue: product, district, reports vs baseline, top symptoms, sample reports; actions **Dismiss · Investigate · Publish ban** | Glowmax spike: 37 vs 3 baseline |
| **Clone hotspots** | Ranked list by brand, batch, district; shop links | Sylhet / HB-2611B / Zindabazar Beauty House |
| **Bans & recalls** | Active list; **Publish ban** form (product, reason, ppm, authority, date) → confirm → **"Live in all apps"** with timestamp | Real BSTI list + Nirmol recall |
| **Registry** | Searchable product registry: reg no., brand, status | All P01–P08 + banned items |
| **Licensees** | Brands, importers, distributors, shops; codes issued vs declared volumes | Flag: B03 issued 9,800 vs 8,000 declared (yellow) |
| **Audit log** | Hash-chain table (seq, event, hash, prev hash); **"Verify chain"** button → ✓ intact. Demo toggle "Tamper record #1042" → ✗ chain broken at #1042. | 50 log entries |
| **Reports** | Export monthly PDF/CSV (button only in demo) | "November 2026 Safety Report" |

---

## 9. Admin portal (`/admin`), web

**Sidebar:** Overview · Organisations · Users · Label orders & printers · AI quality · System · Billing · Demo controls

| Page | Content |
|---|---|
| **Overview** | Orgs count, labels issued, revenue this month (৳), active shops, uptime |
| **Organisations** | All brands, distributors and shops; approve/suspend; plan |
| **Users** | Users by role; invite |
| **Label orders & printers** | Order pipeline (requested → printing → delivered); 2 printer partners; per-label cost vs price (৳0.85 vs ৳1.80) |
| **AI quality** | Eval table: product ID top-1 **84%**, top-5 **96%**, false "banned" **0%**, OCR reg-number **88%**, voice extraction **86%** (labelled "test set, synthetic") |
| **System** | API latency, error rate, SMS sent, OCR calls, cost this month |
| **Billing** | Invoices across brands; outstanding |
| **Demo controls** | Reset demo state · Jump to scenario A–E · Toggle demo banner |

---

## 10. Demo stories

Put these as buttons on `/portal#stories` and in Admin → Demo controls. Each runs across portals.

| # | Story | Steps |
|---|---|---|
| **A** | **Copy caught** | Buyer scans 000101 → Verified → claims again (as a "second buyer") → Already claimed → Brand clone alert + DGDA map dot appear |
| **B** | **Banned at the counter** | Buyer Photo Check → sample "Noor Whitening Cream" → **Banned** (BSTI, 2026) |
| **C** | **Harm to ban in one minute** | Buyer voice report on Glowmax → DGDA Safety signals shows the spike → **Publish ban** → Buyer Photo Check on Glowmax now says **Banned** → Shop app gets a ban alert |
| **D** | **Brand can't overprint** | Brand creates batch with 25,000 vs 20,000 declared → **Blocked** |
| **E** | **Records can't be changed** | DGDA Audit log → Tamper toggle → Verify chain → **Broken at #1042** |

---

## 11. Reusable components

- **VerdictCard:** 4 variants; colour + icon + Bangla/English text + details
- **StatusChip:** Registered, Banned, Recalled, Inactive, Active, Claimed, Expiring
- **KpiCard:** number, label, trend
- **DistrictMap:** Leaflet + a Bangladesh districts GeoJSON; switchable layers
- **DataTable:** sort, filter, search, pagination
- **AlertItem:** severity, title, time, link
- **ScratchCard:** canvas-based scratch-off
- **CameraViewfinder:** animated, simulated scan
- **PhoneFrame:** shown only at ≥ 768px
- **RoleSwitcher**, **LangToggle**, **DemoBanner**, **ResetButton**
- **Timeline:** claim history for one serial
- **HashChainTable**

---

## 12. Copy rules

- **No "safe" or "genuine" from a photo.** Use "Registered" or "Cannot verify".
- **Buyer apps default to Bangla.** Short sentences; one action per screen.
- **Every red verdict says what to do next.**
- **Show "Demo data" wherever numbers appear,** so judges never think the data is real.