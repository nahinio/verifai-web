import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import ProductShot from '../components/ProductShot'
import { Mark, LangToggle, ROLES } from '../components/chrome'
import { HeroLandscape } from '../components/HeroFlow'
import { useDemo } from '../state/demo'
import { evaluate, brandById, VERDICT } from '../lib/verify'
import seed from '../data/seed.json'

export default function Landing() {
  const { lang, setLang, state } = useDemo()
  const [serial, setSerial] = useState('VFA-HB2611A-000101')
  const [result, setResult] = useState(null)

  return (
    <div className="min-h-screen">
      <Nav lang={lang} setLang={setLang} />
      <main id="main">
        <Hero serial={serial} setSerial={setSerial} result={result} setResult={setResult} state={state} />
        <HowItWorks />
        <Statement />
        <ChainTrust />
        <Features />
        <Impact />
        <WatchItWork />
      </main>
      <Footer />
    </div>
  )
}

/* ---------------------------------------------------------------- nav */

const NAV_LINKS = [
  ['#how', 'How it works'],
  ['#who', "Who it's for"],
  ['#features', 'Features'],
  ['#impact', 'Impact'],
  ['#demo', 'Demo'],
]

function Nav({ lang, setLang }) {
  return (
    <header className="sticky top-0 z-50">
      <div className="px-4 sm:px-5 lg:px-8 pt-3 sm:pt-4 lg:pt-5 pb-1">
        <div
          className="relative mx-auto w-full max-w-[1160px] h-[62px] sm:h-[64px] rounded-full border border-[var(--border)] flex items-center justify-between gap-3 pl-4 pr-1.5 sm:pl-6 sm:pr-2.5"
          style={{
            background: 'rgba(255,255,255,0.86)',
            backdropFilter: 'saturate(1.4) blur(14px)',
            WebkitBackdropFilter: 'saturate(1.4) blur(14px)',
            boxShadow: '0 1px 2px rgba(20,23,20,0.04), 0 10px 26px rgba(20,23,20,0.07)',
          }}
        >
          <Link to="/" aria-label="VerifAi home" className="shrink-0">
            <Mark size={27} />
          </Link>

          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-4 lg:gap-7 text-[13.5px] lg:text-[14.5px] text-[var(--text-2)] whitespace-nowrap">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-[var(--text)] transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <LangToggle lang={lang} setLang={setLang} size="sm" />
            <Link
              to="/portal"
              className="btn btn-primary h-[44px] sm:h-[46px] px-4 sm:px-6 rounded-full text-[14px] sm:text-[14.5px]"
            >
              Open portal
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

/* --------------------------------------------------------------- hero */

const DEMO_OPTIONS = [
  { serial: 'VFA-HB2611A-000101', label: 'Verified, first claim', dot: 'var(--brand)' },
  { serial: 'VFA-HB2611A-000042', label: 'Already claimed (clone)', dot: 'var(--danger)' },
  { serial: 'VFA-NA2609B-000310', label: 'Recalled batch', dot: 'var(--danger)' },
  { serial: 'VFA-NF2612A-000005', label: 'Not activated yet', dot: 'var(--warn)' },
]

function Hero({ serial, setSerial, result, setResult, state }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function runVerify(codeToCheck) {
    setResult(evaluate(state, codeToCheck, null))
  }

  return (
    <section className="relative z-0 overflow-x-clip" style={{ background: 'var(--bg)' }}>
      {/* Faint straight-line square grid behind the top hero text */}
      <div
        className="hero-tile-grid pointer-events-none absolute inset-x-0 -top-[92px] h-[420px]"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1320px] mx-auto px-5 lg:px-8 pt-12 sm:pt-16 lg:pt-[72px] pb-2">
        <div className="relative z-20 w-full max-w-[860px] mx-auto text-center">
          <h1 className="t-display text-[clamp(30px,4.1vw,54px)] leading-[1.08] tracking-[-0.036em]">
            <span className="md:whitespace-nowrap">Verify any cosmetic in seconds:</span>
            <br />
            <span style={{ color: 'var(--brand)' }}>real</span>,{' '}
            <span style={{ color: 'var(--warn)' }}>fake</span>{' '}
            or{' '}
            <span style={{ color: 'var(--danger)' }}>banned</span>.
          </h1>

          <p className="mt-4 text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--text-2)] max-w-[54ch] mx-auto">
            One scan, photo or SMS checks the shared registry from brand and importer to counter,
            so everyone knows instantly.
          </p>

          {/* Centered Verify Bar nestled neatly above the map horizon */}
          <form
            onSubmit={(e) => { e.preventDefault(); setMenuOpen(false); runVerify(serial) }}
            className="mt-6 max-w-[540px] mx-auto relative"
          >
            {/* Hand-drawn curved arrow guiding attention directly to the Verify button */}
            <svg
              viewBox="10 0 56 52"
              className="hidden md:block pointer-events-none absolute -right-12 -top-8 w-11 h-110 text-[var(--text)] opacity-80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M55 6C50 30 39 34 20 39"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M25 31L16.5 39.2L26 45"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {menuOpen && (
              <button
                type="button"
                className="fixed inset-0 z-20 cursor-default"
                aria-label="Close sample serials"
                onClick={() => setMenuOpen(false)}
              />
            )}

            {menuOpen && (
              <div
                className="absolute left-0 right-0 bottom-[calc(100%+8px)] z-40 card p-1.5 text-left"
                style={{ boxShadow: 'var(--sh-lg)' }}
              >
                <p className="px-3 py-1.5 text-[11px] font-medium text-[var(--text-3)]">Sample serials</p>
                <ul className="space-y-0.5">
                  {DEMO_OPTIONS.map((c) => {
                    const active = serial.trim().toUpperCase() === c.serial
                    return (
                      <li key={c.serial}>
                        <button
                          type="button"
                          onClick={() => {
                            setSerial(c.serial)
                            setMenuOpen(false)
                            runVerify(c.serial)
                          }}
                          className="w-full px-3 py-2 rounded-[8px] flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-3)] transition-colors"
                          style={active ? { background: 'var(--surface-2)' } : undefined}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="h-2 w-2 rounded-full shrink-0" style={{ background: c.dot }} />
                            <span className="t-serial text-[13px] text-[var(--text)] truncate">{c.serial}</span>
                          </span>
                          <span className="text-[12px] text-[var(--text-3)] shrink-0">{c.label}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            <div
              className="relative z-30 flex items-center gap-1.5 p-1.5 rounded-[15px] border border-[var(--border-strong)] bg-[var(--surface)] focus-within:border-[var(--brand)] focus-within:ring-4 focus-within:ring-[var(--brand-tint)] transition-all"
              style={{ boxShadow: 'var(--sh-lg)' }}
            >
              <div className="flex items-center flex-1 min-w-0 pl-3.5">
                <input
                  value={serial}
                  onChange={(e) => { setSerial(e.target.value); setResult(null) }}
                  spellCheck="false"
                  placeholder="Enter serial number"
                  aria-label="Serial number"
                  className="t-serial w-full h-[46px] bg-transparent border-0 outline-none focus:outline-none text-[15px] sm:text-[15.5px] text-[var(--text)]"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-label="Choose a sample serial"
                  title="Sample serials"
                  className="shrink-0 h-8 w-8 rounded-[8px] grid place-items-center text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-3)] transition-colors mr-1"
                >
                  <Icon name="chevronDown" size={16} className={`transition-transform duration-150 ${menuOpen ? '' : 'rotate-180'}`} />
                </button>
              </div>
              <button
                type="submit"
                className="btn btn-primary h-[46px] px-6 sm:px-7 rounded-[11px] shrink-0 text-[15px]"
              >
                Verify
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Isometric supply-chain map tucked up into the empty top-center curve */}
      <div className="md:-mt-10 lg:-mt-14">
        <HeroLandscape />
      </div>

      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
    </section>
  )
}

/* ---------------------------------------------------------- statement */

/* Catches pinned on the map. Percentages are measured against the map image
   itself, so a pin stays on its district at every screen width. */
const MAP_HITS = [
  { place: 'Rajshahi', line: 'Clone caught', left: '39.3%', top: '44.8%', labelAbove: false, tone: 'danger' },
  { place: 'Dhaka', line: 'Activated shop', left: '47.6%', top: '50.5%', labelAbove: true, tone: 'brand' },
  { place: 'Sylhet', line: 'Banned batch', left: '56.0%', top: '41.2%', labelAbove: true, tone: 'danger' },
]

function MapHit({ hit }) {
  const isOk = hit.tone === 'brand'
  const pinFill = isOk ? 'var(--brand)' : 'var(--danger-strong)'
  const pulseBg = isOk ? 'rgba(21,128,61,0.26)' : 'rgba(178,47,35,0.28)'
  const dotBg = isOk ? 'rgba(21,128,61,0.38)' : 'rgba(178,47,35,0.38)'

  return (
    <div className="absolute z-30 h-0 w-0" style={{ left: hit.left, top: hit.top }}>
      {/* Soft halo sitting on the exact coordinate */}
      <span
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[30px] w-[30px] rounded-full animate-ping motion-reduce:animate-none"
        style={{ background: pulseBg }}
        aria-hidden="true"
      />
      <span
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[10px] w-[10px] rounded-full"
        style={{ background: dotBg }}
        aria-hidden="true"
      />

      {/* Teardrop marker, tip resting on the coordinate */}
      <svg
        viewBox="0 0 26 34"
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[28px] h-[36px]"
        fill="none"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 4px 10px rgba(20,23,20,0.28))' }}
      >
        <path
          d="M13 33.2S24.4 21.3 24.4 13.1C24.4 6.3 19.3 1 13 1S1.6 6.3 1.6 13.1C1.6 21.3 13 33.2 13 33.2Z"
          fill={pinFill}
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle cx="13" cy="12.8" r="4.2" fill="#FFFFFF" />
      </svg>

      {/* High-contrast pill kept clear of the marker */}
      <span
        className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-white px-3 py-1 text-[11.5px] leading-tight flex items-center gap-1.5 ${
          hit.labelAbove ? 'bottom-[42px]' : 'top-[12px]'
        }`}
        style={{ boxShadow: '0 4px 14px rgba(20,23,20,0.12)' }}
      >
        <span className="h-2 w-2 rounded-full shrink-0" style={{ background: pinFill }} />
        <span className="font-semibold text-[var(--text)]">{hit.place}</span>
        <span className="text-[var(--text-2)]">&middot; {hit.line}</span>
      </span>
    </div>
  )
}

function Statement() {
  return (
    <section className="relative z-10 -mt-6 sm:-mt-10 lg:-mt-[20px] xl:-mt-[195px] rule-b overflow-hidden bg-white">
      {/* Full-width map band: starts right beneath the lower part of the phone so the phone
          overlaps smoothly onto the map; all district pins sit at z-30 above the fades */}
      <div className="relative w-full overflow-hidden" style={{ background: '#E6ECE6' }}>
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 sm:h-20"
          style={{
            background: 'linear-gradient(to bottom, var(--bg) 0%, rgba(251,251,250,0) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative left-1/2 w-[290%] -translate-x-1/2 sm:w-[190%] md:w-[145%] lg:w-[116%] xl:w-full xl:left-0 xl:translate-x-0">
          <img
            src="/bd-map.webp"
            alt="Map of Bangladesh marking districts where counterfeit and banned cosmetics were caught"
            className="block w-full h-auto select-none"
            loading="lazy"
            decoding="async"
          />
          {MAP_HITS.map((h) => <MapHit key={h.place} hit={h} />)}
        </div>

        {/* White bottom overlap rising smoothly onto the lower edge of the map */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[38%] sm:h-[40%]"
          style={{
            background:
              'linear-gradient(to top, #FFFFFF 0%, #FFFFFF 34%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Pure white text band with colorful semantic highlights */}
      <div className="relative z-30 -mt-8 sm:-mt-12 bg-white px-5 sm:px-8 lg:px-12 pt-3 pb-14 sm:pt-4 sm:pb-16 lg:pb-20 text-center">
        <p className="t-display mx-auto max-w-[34ch] text-[clamp(26px,3.3vw,46px)] leading-[1.16] tracking-[-0.03em] text-[var(--text)]">
          VerifAi <span style={{ color: 'var(--text-3)' }}>helps people </span>
          <span style={{ color: 'var(--brand)' }}>check what they buy</span>
          <span style={{ color: 'var(--text-3)' }}> and helps brands and regulators </span>
          <span style={{ color: 'var(--danger-strong)' }}>stop what shouldn&rsquo;t be sold</span>
          <span style={{ color: 'var(--text-3)' }}>.</span>
        </p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- how it works */

const HOW_STEPS = [
  {
    num: '01',
    title: 'Brand codes every pack',
    body: 'Public QR & scratch secret, issued only for a verified batch.',
    img: '/how/1.png',
    imgAlt: 'Cosmetic box with QR code and scratch-off secret panel',
    imgOffsetY: 0,
    chip: 'Batch HB-2611A · 20,000 codes',
    dot: 'var(--brand)',
    chipBg: 'var(--surface-3)',
    chipColor: 'var(--text-2)',
    slideIndex: 0,
  },
  {
    num: '02',
    title: 'Supply chain scans it in',
    body: 'Distributor & shop scan on arrival; codes go live at retail.',
    img: '/how/2.png',
    imgAlt: 'Delivery truck and shop scanner activating stock on arrival',
    imgOffsetY: 3,
    chip: 'Activated at Rupkotha Cosmetics',
    dot: 'var(--warn)',
    chipBg: 'var(--warn-tint)',
    chipColor: 'var(--warn)',
    slideIndex: 1,
  },
  {
    num: '03',
    title: 'You verify in seconds',
    body: 'Scratch, snap a photo, or ask in Bangla against the ban list.',
    img: '/how/3.png',
    imgAlt: 'Phone scanning a product label and verifying authenticity',
    imgOffsetY: -2,
    chip: '✓ Verified, first claim',
    dot: 'var(--brand)',
    chipBg: 'var(--brand-tint)',
    chipColor: 'var(--brand)',
    slideIndex: 0,
  },
  {
    num: '04',
    title: 'Fakes get caught',
    body: 'Copied codes fail on next scan, alerting DGDA with location.',
    img: '/how/4.png',
    imgAlt: 'Map pin pulsing red to flag a cloned serial scan',
    imgOffsetY: 6,
    chip: '✗ Already claimed in Sylhet',
    dot: 'var(--danger-strong)',
    chipBg: 'var(--danger-tint)',
    chipColor: 'var(--danger-strong)',
    slideIndex: 2,
  },
]

const PHONE_SLIDES = [
  {
    id: 'verified',
    tone: 'var(--brand)',
    toneBg: 'var(--brand-tint)',
    badge: 'FIRST CLAIM',
    icon: 'check',
    headline: 'Verified, first claim',
    sub: 'Authentic pack · Activated at Rupkotha',
    product: 'Hanbit Rice Water Toner',
    reg: 'DGDA/COS/2025/01234',
    serial: 'VFA-HB2611A-000101',
    row2Label: 'Shop',
    row2Value: 'Rupkotha Cosmetics',
    row3Label: 'Ban list',
    row3Value: 'Clear · Not banned',
    row3Tone: 'var(--brand)',
  },
  {
    id: 'custody',
    tone: 'var(--brand)',
    toneBg: 'var(--brand-tint)',
    badge: 'SHOP ACTIVE',
    icon: 'truck',
    headline: 'Batch HB-2611A live',
    sub: '20,000 codes · Verified custody chain',
    product: 'Hanbit Rice Water Toner',
    reg: 'DGDA/COS/2025/01234',
    serial: 'VFA-HB2611A-000101',
    row2Label: 'Route',
    row2Value: 'Padma Dist. → Dhaka',
    row3Label: 'Status',
    row3Value: 'Activated on shelf',
    row3Tone: 'var(--brand)',
  },
  {
    id: 'clone',
    tone: 'var(--danger-strong)',
    toneBg: 'var(--danger-tint)',
    badge: 'CLONE ALERT',
    icon: 'alert',
    headline: 'Already claimed in Sylhet',
    sub: 'Claimed earlier in Dhanmondi · Copy flagged',
    product: 'Hanbit Rice Water Toner',
    reg: 'DGDA/COS/2025/01234',
    serial: 'VFA-HB2611A-000042',
    row2Label: 'First claim',
    row2Value: 'Dhanmondi, Dhaka',
    row3Label: 'Alert',
    row3Value: 'Sent to Brand & DGDA',
    row3Tone: 'var(--danger-strong)',
  },
]

function HowItWorks() {
  const [slideIdx, setSlideIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % PHONE_SLIDES.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [paused])

  const slide = PHONE_SLIDES[slideIdx]

  return (
    <section
      id="how"
      className="relative z-20 overflow-x-clip"
    >
      {/* Top gradient overlay lets the Hero's extended isometric tiles shine softly behind
          the "How it works" badge & heading, then dissolves smoothly into var(--bg) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[230px] sm:h-[260px] z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(251,251,250,0) 0%, rgba(251,251,250,0.68) 46%, var(--bg) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Upper background stops before the bottom phone overhang so the map blends seamlessly */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[230px] sm:top-[260px] bottom-6 sm:bottom-10 lg:bottom-[20px] xl:bottom-[195px] z-0"
        style={{ background: 'var(--bg)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 lg:px-8 pt-12 sm:pt-14 lg:pt-16 pb-0">
        {/* Header matching Hero typography, colors & scale — made bigger and bolder */}
        <div className="max-w-[820px] mx-auto text-center">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
            style={{ boxShadow: 'var(--sh-sm)' }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
            How it works
          </span>
          <h2 className="t-display mt-4 text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-[-0.036em] text-[var(--text)]">
            Four steps from batch to{' '}
            <span style={{ color: 'var(--brand)' }}>verified</span>{' '}
            proof.
          </h2>
          <p className="mt-3.5 text-[16.5px] sm:text-[18px] leading-relaxed text-[var(--text-2)] max-w-[54ch] mx-auto">
            Every pack moves along one shared registry, from verified batch issue to instant check at the counter.
          </p>
        </div>

        {/* Main flow + far-right Phone; fast animated thin gray-to-green flow line passes through the platform bases straight behind the phone */}
        <div
          className="relative mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-[1fr_292px] xl:grid-cols-[1fr_304px] gap-10 lg:gap-8 items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Thin animated flow line nudged slightly lower (top-[89px], centerline 95px) */}
          <svg
            viewBox="0 0 1200 12"
            preserveAspectRatio="none"
            className="hidden xl:block pointer-events-none absolute left-[64px] right-[120px] top-[89px] z-0 h-3 w-[calc(100%-184px)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="verifai-flow-sweep" gradientUnits="userSpaceOnUse" x1="-360" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="40%" stopColor="#15803D" />
                <stop offset="65%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#CBD5E1" />
                <animate attributeName="x1" from="-360" to="1200" dur="1.7s" repeatCount="indefinite" />
                <animate attributeName="x2" from="0" to="1560" dur="1.7s" repeatCount="indefinite" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="6"
              x2="1200"
              y2="6"
              stroke="url(#verifai-flow-sweep)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
              className="animate-flow-dash motion-reduce:animate-none"
            />
          </svg>

          {/* Left: 4 steps with equal-height flex columns so all 4 bottom chips align on the exact same row */}
          <div className="relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7 xl:gap-5 items-stretch">
              {HOW_STEPS.map((s) => (
                <div
                  key={s.num}
                  onClick={() => setSlideIdx(s.slideIndex)}
                  className="relative flex flex-col items-start h-full cursor-pointer group"
                >
                  {/* Isometric artwork shifted per-image so every platform's left & right corners sit dead on the 89px line */}
                  <div className="relative z-10 h-[132px] flex items-center">
                    <img
                      src={s.img}
                      alt={s.imgAlt}
                      style={{ transform: `translateY(${s.imgOffsetY}px)` }}
                      className="h-full w-auto object-contain select-none transition-transform duration-200"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Compact title + uniform 2-line copy */}
                  <h3 className="t-sub text-[16.5px] mt-3.5 text-[var(--text)]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.48] text-[var(--text-2)]">
                    {s.body}
                  </p>

                  {/* Single-line chip pinned to the bottom baseline across all 4 cards */}
                  <div className="mt-auto pt-3.5">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[11px] font-medium whitespace-nowrap"
                      style={{ background: s.chipBg, color: s.chipColor }}
                    >
                      <span
                        className="h-2 w-2 rounded-[2px] shrink-0"
                        style={{ background: s.dot }}
                        aria-hidden="true"
                      />
                      {s.chip}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Far Right: Sleek modern Phone Mockup */}
          <div className="relative z-20 flex flex-col items-center pt-4 lg:-mt-8 lg:pt-0">
            <div
              className="relative z-20 w-[282px] sm:w-[296px] rounded-[42px] p-[7px]"
              style={{
                background: 'linear-gradient(155deg, #2C323B 0%, #171A20 100%)',
                border: '1px solid rgba(255,255,255,0.14)',
                boxShadow: '0 26px 64px rgba(20, 23, 28, 0.22), 0 6px 18px rgba(20, 23, 28, 0.10)',
              }}
            >
              <div className="rounded-[35px] overflow-hidden bg-[var(--bg)] ring-1 ring-white/10 flex flex-col min-h-[540px]">
                {/* Modern Status Bar + Dynamic Island */}
                <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold tnum text-[var(--text)]" style={{ background: 'var(--surface)' }}>
                  <span>9:41</span>
                  <span className="h-[16px] w-[68px] rounded-full bg-[#171A20]" aria-hidden="true" />
                  <span className="flex items-center gap-1 text-[var(--text)]" aria-hidden="true">
                    <svg width="13" height="9" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.3" y="5" width="3" height="6" rx="1" /><rect x="8.6" y="2.6" width="3" height="8.4" rx="1" /><rect x="12.9" y="0" width="3" height="11" rx="1" /></svg>
                    <svg width="18" height="9" viewBox="0 0 22 11" fill="none"><rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="14" height="7" rx="1.8" fill="currentColor" /><path d="M20.3 4v3a2 2 0 0 0 0-3z" fill="currentColor" opacity="0.4" /></svg>
                  </span>
                </div>

                {/* App Top Bar */}
                <div className="px-4 py-2 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-2">
                  <Mark size={20} />
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold tracking-wide"
                    style={{ background: slide.toneBg, color: slide.tone }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: slide.tone }} />
                    {slide.badge}
                  </span>
                </div>

                {/* Main App Screen Content */}
                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col">
                  {/* Verdict Hero Card with animated QR preview */}
                  <div
                    className="rounded-[18px] border p-3 transition-colors duration-300"
                    style={{
                      background: slide.toneBg,
                      borderColor: slide.id === 'clone' ? '#f2c1bc' : '#cbe5d0',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-[52px] w-[52px] shrink-0 rounded-[12px] bg-white border border-[var(--border)] p-1.5 overflow-hidden shadow-xs">
                        <svg viewBox="0 0 36 36" className="w-full h-full text-[#14171C]" fill="currentColor" aria-hidden="true">
                          <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zM24 2h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2z" />
                          <rect x="15" y="4" width="3" height="3" /><rect x="15" y="10" width="3" height="3" />
                          <rect x="4" y="15" width="3" height="3" /><rect x="10" y="15" width="6" height="3" />
                          <rect x="19" y="15" width="5" height="3" /><rect x="28" y="15" width="6" height="3" />
                          <rect x="15" y="21" width="4" height="4" /><rect x="22" y="21" width="4" height="4" />
                          <rect x="29" y="21" width="5" height="4" /><rect x="15" y="28" width="6" height="6" />
                          <rect x="24" y="28" width="4" height="3" /><rect x="30" y="28" width="4" height="6" />
                        </svg>
                        <span
                          className="animate-scan-beam motion-reduce:animate-none absolute inset-x-0.5 top-0 h-[2.5px] rounded-full"
                          style={{ background: slide.tone, boxShadow: `0 0 8px ${slide.tone}` }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-5 w-5 rounded-full grid place-items-center shrink-0 text-white"
                            style={{ background: slide.tone }}
                          >
                            <Icon name={slide.icon} size={11} strokeWidth={2.6} />
                          </span>
                          <p className="text-[13.5px] font-bold leading-tight truncate" style={{ color: slide.tone }}>
                            {slide.headline}
                          </p>
                        </div>
                        <p className="text-[11px] text-[var(--text-2)] mt-1 leading-snug">
                          {slide.sub}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Product Passport Card */}
                  <div className="rounded-[16px] border border-[var(--border)] bg-white p-3 shadow-xs">
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-[var(--border)]">
                      <span
                        className="h-10 w-10 rounded-[10px] grid place-items-center shrink-0 border border-[var(--border)]"
                        style={{ background: 'var(--surface-2)' }}
                      >
                        <ProductShot kind="toner" banned={slide.id === 'clone'} size={32} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-semibold text-[var(--text)] truncate">
                          {slide.product}
                        </p>
                        <p className="t-mono text-[10px] text-[var(--text-3)] truncate mt-0.5">
                          {slide.reg}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-2.5 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--text-3)]">Serial</dt>
                        <dd className="t-mono font-medium text-[var(--text)]">{slide.serial}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--text-3)]">{slide.row2Label}</dt>
                        <dd className="text-[var(--text)] font-medium truncate">{slide.row2Value}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--text-3)]">{slide.row3Label}</dt>
                        <dd className="font-semibold" style={{ color: slide.row3Tone }}>
                          {slide.row3Value}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Custody Trail + Scratch Secret Pill */}
                  <div className="rounded-[16px] border border-[var(--border)] bg-white px-3 py-2.5">
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="text-[var(--text-3)]">Scratch secret</span>
                      <span className="t-mono font-semibold text-[var(--text)] bg-[var(--surface-2)] px-2 py-0.5 rounded-md border border-[var(--border)]">
                        {slide.id === 'clone' ? '7Q4-K9X-2MP' : '3KD-82M-QX7'}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[10px]">
                      {['Brand', 'Dist.', 'Shop', slide.id === 'clone' ? 'Clone' : 'Buyer'].map((node, i, arr) => {
                        const isLast = i === arr.length - 1
                        const dotColor = isLast ? slide.tone : 'var(--brand)'
                        return (
                          <div key={node} className="flex items-center flex-1 last:flex-none">
                            <div className="flex flex-col items-center gap-1">
                              <span
                                className="h-2.5 w-2.5 rounded-full ring-2 ring-white"
                                style={{ background: dotColor }}
                              />
                              <span
                                className={isLast ? 'font-semibold' : 'text-[var(--text-2)]'}
                                style={isLast ? { color: slide.tone } : undefined}
                              >
                                {node}
                              </span>
                            </div>
                            {!isLast && <span className="h-[1.5px] flex-1 mx-1.5 -mt-3.5 rounded-full bg-[var(--border-strong)]" />}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Interactive Slide Switcher Dots */}
                  <div className="mt-auto pt-1 flex items-center justify-center gap-1.5">
                    {PHONE_SLIDES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Show ${item.headline}`}
                        className="h-1.5 rounded-full transition-all duration-200"
                        style={{
                          width: idx === slideIdx ? 20 : 6,
                          background: idx === slideIdx ? item.tone : 'var(--border-strong)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom App Dock + Home Indicator */}
                <div className="border-t border-[var(--border)] bg-[var(--surface)] px-3 pt-1.5 pb-1.5">
                  <div className="grid grid-cols-4 gap-1 text-[9.5px] text-[var(--text-3)]">
                    {[
                      { icon: 'home', label: 'Home' },
                      { icon: 'scan', label: 'Scan', active: true },
                      { icon: 'camera', label: 'Photo' },
                      { icon: 'mic', label: 'Report' },
                    ].map((tb) => (
                      <div
                        key={tb.label}
                        className="flex flex-col items-center gap-0.5 py-1 rounded-[10px]"
                        style={tb.active ? { background: slide.toneBg, color: slide.tone } : undefined}
                      >
                        <Icon name={tb.icon} size={13} strokeWidth={tb.active ? 2.2 : 1.75} />
                        <span className="font-medium">{tb.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center pt-1.5" aria-hidden="true">
                    <span className="h-[3.5px] w-[96px] rounded-full bg-black/15" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- chain trust */

function ChainIcon({ kind }) {
  const props = {
    viewBox: '0 0 24 24',
    width: 24,
    height: 24,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (kind === 'boxShield') {
    return (
      <svg {...props}>
        <path d="M12 3 4 7v10l8 4v-9.5M12 3l8 4v4.5M4 7l8 4.5 8-4.5" />
        <path d="M17.5 12.5 21 14v3.2c0 2.3-1.5 3.8-3.5 4.5-2-.7-3.5-2.2-3.5-4.5V14z" />
        <path d="m16 17 1.1 1.1 2.1-2.2" />
      </svg>
    )
  }
  if (kind === 'truck') {
    return <Icon name="truck" size={24} strokeWidth={1.75} />
  }
  if (kind === 'shopBadge') {
    return (
      <svg {...props}>
        <path d="M3.5 9 5 4h11.5M3.5 9h14M4.5 9v10.5h12V9" />
        <path d="M3.5 9a2.8 2.8 0 0 0 4.8 0 2.8 2.8 0 0 0 4.7 0" />
        <circle cx="18.5" cy="6.5" r="3.5" />
        <path d="m17.2 6.5.9.9 1.7-1.7" />
      </svg>
    )
  }
  if (kind === 'phoneCheck') {
    return (
      <svg {...props}>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M10.5 5.2h3" />
        <path d="m9.5 12.5 1.8 1.8 3.4-3.6" />
      </svg>
    )
  }
  // govBuilding
  return (
    <svg {...props}>
      <path d="M3 9.5 12 4l9 5.5H3z" />
      <path d="M5.5 9.5v8M9.8 9.5v8M14.2 9.5v8M18.5 9.5v8" />
      <path d="M3 17.5h18M2.5 20.5h19" />
    </svg>
  )
}

const CHAIN_CARDS = {
  brand: {
    title: 'Brand / Importer',
    line: 'Issue codes and see exactly where clones appear.',
    tag: 'Origin',
    icon: 'boxShield',
    to: '/brand',
    ink: 'var(--blue)',
    tint: 'var(--blue-tint)',
    wash: 'rgba(61, 99, 221, 0.06)',
  },
  distributor: {
    title: 'Distributor',
    line: 'Scan cartons in and out to prove a clean supply.',
    tag: 'Transit',
    icon: 'truck',
    to: '/distributor',
    ink: 'var(--tile-peach-ink)',
    tint: 'var(--tile-peach)',
    wash: 'rgba(189, 99, 18, 0.06)',
  },
  shop: {
    title: 'Shop',
    line: 'Activate stock on arrival and earn a Verified badge.',
    tag: 'Retail',
    icon: 'shopBadge',
    to: '/shop',
    ink: 'var(--brand)',
    tint: 'var(--brand-tint)',
    wash: 'rgba(21, 128, 61, 0.06)',
  },
  buyer: {
    title: 'Buyer',
    line: "Know if it's real, fake or banned, free, in Bangla.",
    tag: 'Free · Bangla',
    icon: 'phoneCheck',
    to: '/buyer',
    ink: 'var(--tile-lav-ink)',
    tint: 'var(--tile-lav)',
    wash: 'rgba(107, 79, 216, 0.06)',
  },
  regulator: {
    title: 'Regulator',
    line: 'A live map of fakes, and bans that reach every shop.',
    tag: 'DGDA',
    icon: 'govBuilding',
    to: '/dgda',
    ink: 'var(--danger-strong)',
    tint: 'var(--tile-rose)',
    wash: 'rgba(178, 47, 35, 0.06)',
  },
}

function ChainCard({ card, className = '' }) {
  return (
    <Link
      to={card.to}
      className={`group relative overflow-hidden block rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)] ${className}`}
      style={{
        boxShadow: '0 10px 28px rgba(20, 23, 28, 0.055), 0 1px 3px rgba(20, 23, 28, 0.04)',
      }}
    >
      {/* Minimal top accent line + whisper of role tint in top corner */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
        style={{ background: card.ink, opacity: 0.85 }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 12% 10%, ${card.wash} 0%, transparent 60%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="h-10 w-10 rounded-[11px] grid place-items-center shrink-0 transition-transform duration-200 group-hover:scale-105"
          style={{ background: card.tint, color: card.ink }}
        >
          <ChainIcon kind={card.icon} />
        </span>

        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
          style={{ background: card.tint, color: card.ink }}
        >
          {card.tag}
          <Icon name="arrowUpRight" size={11} className="opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <h3 className="relative z-10 t-sub text-[15.5px] mt-4 text-[var(--text)]">
        {card.title}
      </h3>
      <p className="relative z-10 mt-1.5 text-[13.5px] leading-[1.52] text-[var(--text-2)]">
        {card.line}
      </p>
    </Link>
  )
}

const CHAIN_LIST = [
  CHAIN_CARDS.brand,
  CHAIN_CARDS.distributor,
  CHAIN_CARDS.shop,
  CHAIN_CARDS.buyer,
  CHAIN_CARDS.regulator,
]

function ChainTrust() {
  return (
    <section id="who" className="relative overflow-hidden py-16 lg:py-20" style={{ background: 'var(--bg)' }}>
      {/* Hero-style architectural square grid backdrop */}
      <div
        className="hero-tile-grid pointer-events-none absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 88% 75% at 50% 50%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.38) 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 75% at 50% 50%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.38) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft ambient radial washes */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-[320px] w-[320px] rounded-full blur-[95px]"
        style={{ background: 'rgba(61, 99, 221, 0.06)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full blur-[100px]"
        style={{ background: 'rgba(21, 128, 61, 0.08)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 lg:px-8 text-center">
        <span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
          style={{ boxShadow: 'var(--sh-sm)' }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
          Who it&rsquo;s for
        </span>
        <h2 className="t-display mt-4 text-[clamp(28px,3.8vw,46px)] leading-[1.08] tracking-[-0.036em] text-center max-w-[20ch] mx-auto text-[var(--text)]">
          One registry, trusted by{' '}
          <span style={{ color: 'var(--brand)' }}>everyone in the chain</span>.
        </h2>
      </div>

      {/* Compact single-line slow sliding marquee (pauses on hover, edge-faded) */}
      <div
        className="group relative z-10 mt-10 sm:mt-12 overflow-hidden py-3"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        }}
      >
        {/* Subtle dashed horizontal line behind the sliding chain cards */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-[var(--border-strong)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-stretch gap-5 pr-5"
            >
              {CHAIN_LIST.map((card) => (
                <ChainCard
                  key={`${dup}-${card.title}`}
                  card={card}
                  className="w-[270px] sm:w-[295px] shrink-0"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- features */

function FeatureCard({ children, title, summary, num, ai = false }) {
  return (
    <div
      tabIndex={0}
      className="group relative overflow-hidden rounded-[20px] border p-4 sm:p-5 flex flex-col gap-4 transition-all duration-200 hover:border-[#CFE0D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] cursor-default"
      style={{ background: '#F3F7F4', borderColor: '#E3ECE5' }}
    >
      {/* Visual stage with clean dotted backdrop */}
      <div
        className="relative h-[220px] rounded-[14px] border flex items-center justify-center overflow-hidden px-3"
        style={{
          backgroundColor: '#FAFDFB',
          borderColor: '#E7EFE9',
          backgroundImage: 'radial-gradient(rgba(21, 128, 61, 0.14) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      >
        {ai && (
          <span
            className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.02em]"
            style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}
          >
            <Icon name="sparkle" size={10} />
            AI Features
          </span>
        )}
        {children}
      </div>

      {/* Crisp 2-line title */}
      <h3 className="t-sub text-[18.5px] sm:text-[19.5px] leading-[1.24] text-[var(--text)] px-1.5 pb-1">
        {title}
      </h3>

      {/* Full-card pure white hover overlay with short explanation */}
      <div
        className="absolute inset-0 z-30 rounded-[20px] bg-white p-6 sm:p-7 flex flex-col justify-between opacity-0 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        style={{ boxShadow: '0 14px 32px rgba(20, 23, 28, 0.08)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="t-mono text-[12px] font-medium text-[var(--text-3)]">
            {num}
          </span>
          {ai ? (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.02em]"
              style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}
            >
              <Icon name="sparkle" size={10} />
              AI Features
            </span>
          ) : (
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
          )}
        </div>

        <div className="my-auto">
          <h3 className="t-sub text-[20px] sm:text-[21px] leading-[1.24] text-[var(--text)]">
            {title}
          </h3>
          <p className="mt-3.5 text-[15px] sm:text-[15.5px] leading-[1.58] text-[var(--text-2)]">
            {summary}
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--border)] flex items-center gap-2 text-[12px] font-medium" style={{ color: 'var(--brand)' }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand)' }} />
          VerifAi safeguard
        </div>
      </div>
    </div>
  )
}

function FeaturePanel({ children, className = '' }) {
  return (
    <div
      className={`relative z-10 w-full max-w-[300px] rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3.5 text-[12px] transition-transform duration-200 group-hover:-translate-y-0.5 ${className}`}
      style={{ boxShadow: '0 8px 24px rgba(20, 23, 28, 0.07), 0 1px 2px rgba(20, 23, 28, 0.04)' }}
    >
      {children}
    </div>
  )
}

function Features() {
  return (
    <section id="features" className="rule-t" style={{ background: 'var(--bg)' }}>
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-20 lg:py-24">
        {/* Section header matching HowItWorks / ChainTrust */}
        <div className="text-center max-w-[54ch] mx-auto">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
            style={{ boxShadow: 'var(--sh-sm)' }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
            Features at a glance
          </span>
          <h2 className="t-display mt-4 text-[clamp(28px,3.8vw,46px)] leading-[1.08] tracking-[-0.036em] text-[var(--text)]">
            AI reads.{' '}
            <span style={{ color: 'var(--brand)' }}>Our registry decides.</span>
          </h2>
        </div>

        {/* 2 rows x 3 columns */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Scan & Claim Verification */}
          <FeatureCard
            num="01"
            title={<>Scan &amp; Claim<br />Verification</>}
            summary="Each code works only once. A copied label gets caught."
          >
            <div className="relative w-full flex flex-col items-center">
              <FeaturePanel>
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
                  <span className="font-semibold text-[13px] text-[var(--text)]">Claim result</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}
                  >
                    <Icon name="check" size={11} strokeWidth={2.6} /> Verified
                  </span>
                </div>
                <div className="pt-2 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--text-3)]">Serial</span>
                    <span className="t-serial text-[11px] text-[var(--text)]">VFA-HB2611A-000101</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--text-3)]">Claimed</span>
                    <span className="text-[var(--text)] font-medium">Dhanmondi · just now</span>
                  </div>
                </div>
              </FeaturePanel>

              <span
                className="relative z-20 -mt-2.5 self-end mr-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border"
                style={{
                  background: 'var(--danger-tint)',
                  color: 'var(--danger-strong)',
                  borderColor: 'rgba(178, 47, 35, 0.2)',
                  boxShadow: 'var(--sh)',
                }}
              >
                <Icon name="close" size={11} strokeWidth={2.5} />
                Next scan: already claimed
              </span>
            </div>
          </FeatureCard>

          {/* 2. End-to-End Supply-Chain Tracking */}
          <FeatureCard
            num="02"
            title={<>End-to-End<br />Supply-Chain Tracking</>}
            summary="Every real pack is scanned at each stop, so we know its path."
          >
            <div className="relative w-full flex flex-col items-center">
              <span
                className="relative z-20 -mb-2.5 self-start ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border"
                style={{
                  background: 'var(--warn-tint)',
                  color: 'var(--warn)',
                  borderColor: 'rgba(174, 131, 71, 0.24)',
                  boxShadow: 'var(--sh-sm)',
                }}
              >
                <Icon name="shop" size={11} strokeWidth={2.2} />
                Activated at Rupkotha Cosmetics
              </span>

              <FeaturePanel className="pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[13px] text-[var(--text)]">Batch HB-2611A</span>
                  <span className="t-mono text-[11px] text-[var(--text-3)]">20,000 packs</span>
                </div>

                {/* 4-node supply chain route */}
                <div className="mt-3.5 flex items-center">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: 'var(--brand)' }} />
                  <span className="flex-1 h-[2px] mx-1" style={{ background: 'repeating-linear-gradient(90deg, var(--brand) 0 4px, transparent 4px 8px)' }} />
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: 'var(--brand)' }} />
                  <span className="flex-1 h-[2px] mx-1" style={{ background: 'repeating-linear-gradient(90deg, var(--brand) 0 4px, transparent 4px 8px)' }} />
                  <span
                    className="h-3 w-3 rounded-full shrink-0 ring-4"
                    style={{ background: 'var(--brand)', '--tw-ring-color': 'var(--brand-tint)' }}
                  />
                  <span className="flex-1 h-[2px] mx-1" style={{ background: 'repeating-linear-gradient(90deg, var(--border-strong) 0 4px, transparent 4px 8px)' }} />
                  <span className="h-2.5 w-2.5 rounded-full shrink-0 border border-[var(--border-strong)] bg-[var(--surface-3)]" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[10.5px] text-[var(--text-3)]">
                  <span>Brand</span>
                  <span>Distributor</span>
                  <span className="font-semibold" style={{ color: 'var(--brand)' }}>Shop</span>
                  <span>Buyer</span>
                </div>
              </FeaturePanel>
            </div>
          </FeatureCard>

          {/* 3. Vision AI reads labels from a photo */}
          <FeatureCard
            ai
            num="03"
            title={<>Vision AI reads<br />labels from a photo</>}
            summary="No code? Just take a photo. AI reads the label for you."
          >
            <FeaturePanel className="mt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[13px] text-[var(--text)]">Label read</span>
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}
                >
                  Match 94% · demo
                </span>
              </div>
              <div
                className="mt-2.5 rounded-[9px] px-2.5 py-1.5 t-serial text-[11.5px] font-semibold flex items-center justify-between"
                style={{
                  border: '1.5px dashed var(--brand)',
                  background: 'var(--brand-tint)',
                  color: 'var(--brand-strong)',
                }}
              >
                <span>DGDA/COS/2025/01234</span>
                <span className="text-[10px] font-medium opacity-75">OCR</span>
              </div>
              <div className="mt-2.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-3)]">Batch</span>
                  <span className="t-serial text-[11px] text-[var(--text)]">HB-2611A</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-3)]">Expiry</span>
                  <span className="t-serial text-[11px] text-[var(--text)]">11/2028</span>
                </div>
              </div>
            </FeaturePanel>
          </FeatureCard>

          {/* 4. Voice AI turns Bangla into reports */}
          <FeatureCard
            ai
            num="04"
            title={<>Voice AI turns<br />Bangla into reports</>}
            summary="Just say what went wrong, in Bangla. We handle the rest."
          >
            <div className="relative w-full flex flex-col items-center mt-2">
              <FeaturePanel className="space-y-1.5">
                <div
                  className="font-bn rounded-[11px] rounded-tl-[4px] px-3 py-1.5 text-[12px] max-w-[84%] text-[var(--text)]"
                  style={{ background: 'var(--surface-3)' }}
                  lang="bn"
                >
                  কতদিন ব্যবহার করেছেন?
                </div>
                <div
                  className="ml-auto rounded-[11px] rounded-tr-[4px] px-3 py-1.5 text-white flex items-center gap-2 w-fit"
                  style={{ background: 'var(--brand)' }}
                >
                  <Icon name="mic" size={12} />
                  <span className="flex items-center gap-[2px] h-3.5" aria-hidden="true">
                    {[6, 12, 8, 14, 7, 11, 5, 10, 13, 7].map((h, i) => (
                      <span
                        key={i}
                        className="w-[2px] rounded-full bg-white/95"
                        style={{ height: h }}
                      />
                    ))}
                  </span>
                  <span className="t-mono text-[10px] text-white/85">0:08</span>
                </div>
                <div
                  className="font-bn rounded-[11px] rounded-tl-[4px] px-3 py-1.5 text-[12px] max-w-[88%] text-[var(--text)]"
                  style={{ background: 'var(--surface-3)' }}
                  lang="bn"
                >
                  ধন্যবাদ। রিপোর্ট তৈরি হয়েছে।
                </div>
              </FeaturePanel>

              <span
                className="relative z-20 -mt-2.5 self-start ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border"
                style={{
                  background: 'var(--brand-tint)',
                  color: 'var(--brand)',
                  borderColor: 'rgba(21, 128, 61, 0.2)',
                  boxShadow: 'var(--sh-sm)',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand)' }} />
                Report R-0412 · Narayanganj
              </span>
            </div>
          </FeatureCard>

          {/* 5. RAG answers on WhatsApp, SMS, & Portal, with sources */}
          <FeatureCard
            ai
            num="05"
            title={<>RAG answers on WhatsApp,<br />SMS, &amp; Portal, with sources</>}
            summary="Ask from any phone, even a button phone. Get answers from official notices."
          >
            <FeaturePanel className="mt-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-medium text-[var(--text-3)]">WhatsApp · SMS · Portal</span>
              </div>
              <div
                className="font-bn ml-auto rounded-[11px] rounded-tr-[4px] px-3 py-1.5 text-[12px] text-white w-fit max-w-[84%]"
                style={{ background: 'var(--brand)' }}
                lang="bn"
              >
                এই ক্রিম কি নিষিদ্ধ?
              </div>
              <div
                className="font-bn rounded-[11px] rounded-tl-[4px] px-3 py-2 text-[12px] leading-snug text-[var(--text)]"
                style={{ background: 'var(--surface-3)' }}
                lang="bn"
              >
                <strong style={{ color: 'var(--danger-strong)' }}>হ্যাঁ।</strong> Noor Whitening Cream BSTI দ্বারা নিষিদ্ধ।
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-2)]"
                style={{ background: 'var(--surface-2)' }}
              >
                <Icon name="file" size={11} />
                Source: BSTI notice, Aug 2026
              </span>
            </FeaturePanel>
          </FeatureCard>

          {/* 6. AI shows where fakes are spreading */}
          <FeatureCard
            ai
            num="06"
            title={<>AI shows where<br />fakes are spreading</>}
            summary="Shows where fakes keep appearing, so DGDA knows where to look."
          >
            <FeaturePanel className="mt-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <span className="font-semibold text-[13px] text-[var(--text)]">Inspect first</span>
                <span className="text-[11px] text-[var(--text-3)]">Risk</span>
              </div>
              <div className="pt-2 space-y-2.5">
                {[
                  { place: 'Zindabazar Beauty, Sylhet', pct: 92, color: 'var(--danger-strong)' },
                  { place: 'Chashara Mkt, N.ganj', pct: 71, color: 'var(--warn)' },
                  { place: 'GEC, Chattogram', pct: 38, color: 'var(--brand)' },
                ].map((r) => (
                  <div key={r.place} className="flex items-center gap-2.5">
                    <span className="w-[52%] truncate text-[11.5px] font-medium text-[var(--text)]">
                      {r.place}
                    </span>
                    <div
                      className="h-[6px] rounded-full flex-1 overflow-hidden"
                      style={{ background: 'var(--surface-3)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${r.pct}%`, background: r.color }}
                      />
                    </div>
                    <span className="t-mono text-[10.5px] w-7 text-right text-[var(--text-3)]">
                      {r.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </FeaturePanel>
          </FeatureCard>
        </div>

        {/* Quiet boundary note preserving VerifAi's verification principle */}
        <p className="mt-8 text-center text-[13px] text-[var(--text-3)] sm:whitespace-nowrap">
          VerifAi checks registration, custody, and recall notices; it never claims a product is lab-safe.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- impact */

const SDG = [
  {
    n: 3,
    img: '/impact/sdg-3.png',
    title: 'Good health and wellbeing',
    target: 'Target 3.9',
    body: 'Fewer illnesses from fake and toxic cosmetics.',
    metric: 'Copies caught by 2nd sale · 100%',
    color: '#4C9F38',
    tint: '#EAF5E7',
  },
  {
    n: 12,
    img: '/impact/sdg-12.png',
    title: 'Responsible consumption',
    target: 'Target 12.4',
    body: 'Mercury products tracked and pulled from shelves.',
    metric: 'Ban to shelf · < 1 hour',
    color: '#B8821E',
    tint: '#FCF4E3',
  },
  {
    n: 16,
    img: '/impact/sdg-16.png',
    title: 'Strong institutions',
    target: 'Target 16.6',
    body: "Every ban, recall and alert on a record that can't be altered.",
    metric: 'Decisions logged · 100%',
    color: '#00689D',
    tint: '#E7F2F8',
  },
]

function Impact() {
  return (
    <section id="impact" className="rule-t" style={{ background: 'var(--surface)' }}>
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-20 lg:py-24">
        {/* Header centered to match HowItWorks, ChainTrust & Features */}
        <div className="max-w-[780px] mx-auto text-center">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)]"
            style={{ boxShadow: 'var(--sh-sm)' }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
            Impact
          </span>
          <h2 className="t-display mt-4 text-[clamp(27px,3.6vw,42px)] leading-[1.1] tracking-[-0.034em] text-[var(--text)]">
            Designed around three UN Sustainable Development Goals, with{' '}
            <span style={{ color: 'var(--brand)' }}>impact we can measure</span>.
          </h2>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 lg:gap-8 items-stretch">
          {/* Left: 3 UN SDG cards with official SDG tiles & measurable metrics */}
          <ul className="flex flex-col gap-4 justify-between">
            {SDG.map((s) => (
              <li
                key={s.n}
                className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 transition-colors duration-200 hover:border-[var(--border-strong)]"
              >
                <img
                  src={s.img}
                  alt={`UN SDG ${s.n}: ${s.title}`}
                  className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-[12px] object-cover shrink-0 shadow-sm select-none"
                  loading="lazy"
                  decoding="async"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ background: s.tint, color: s.color }}
                    >
                      {s.target}
                    </span>
                    <span
                      className="t-mono inline-flex items-center px-2.5 py-0.5 rounded-[7px] text-[11px] font-medium border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
                    >
                      {s.metric}
                    </span>
                  </div>

                  <h3 className="t-sub text-[16px] sm:text-[16.5px] mt-2 text-[var(--text)]">
                    {s.title}
                  </h3>
                  <p className="text-[13.5px] text-[var(--text-2)] mt-1 leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Right: Working with DGDA panel with official DGDA logo */}
          <aside
            className="rounded-[18px] border border-[var(--border)] p-6 sm:p-7 flex flex-col justify-between"
            style={{ background: '#F3F7F4', borderColor: '#E3ECE5', boxShadow: 'var(--sh-sm)' }}
          >
            <div>
              <div className="flex items-center gap-4">
                <img
                  src="/impact/dgda-logo.jpg"
                  alt="Directorate General of Drug Administration (DGDA) logo"
                  className="h-14 w-14 rounded-full object-cover border border-[var(--border-strong)] bg-white p-0.5 shrink-0 shadow-sm select-none"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0">
                  <span className="t-mono text-[10.5px] uppercase tracking-[0.06em] font-semibold" style={{ color: 'var(--brand)' }}>
                    National regulator
                  </span>
                  <h3 className="t-sub text-[20px] mt-0.5 text-[var(--text)]">
                    Designed for DGDA
                  </h3>
                </div>
              </div>

              <p className="text-[14px] text-[var(--text-2)] mt-5 leading-relaxed">
                The Directorate General of Drug Administration licenses cosmetics in Bangladesh. VerifAi is
                designed to work with its registry, not beside it.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  'Registration numbers checked at the source',
                  'Bans published once, live everywhere',
                  'Every decision written to an audit chain',
                ].map((t) => (
                  <li key={t} className="flex gap-2.5 text-[13.5px] text-[var(--text-2)]">
                    <span
                      className="h-5 w-5 rounded-full grid place-items-center shrink-0 mt-0.5"
                      style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}
                    >
                      <Icon name="check" size={12} strokeWidth={2.6} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <p className="t-mono text-[11px] mt-6 pt-5 border-t border-[#DCE6DE] text-[var(--text-3)]">
              Demo build. Not an endorsement by DGDA or BSTI.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- watch it work */

const DEMO_YOUTUBE_ID = 'M7lc1UVf-VE'

function WatchItWork() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="demo" className="relative z-10 overflow-x-clip rule-t" style={{ background: 'transparent' }}>
      {/* Upper light sage band (~60% height) matching landing palette; lower band stays pure white */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[62%] border-b border-[#E5ECE6]"
        style={{ background: '#F3F7F4' }}
        aria-hidden="true"
      >
        <div
          className="hero-tile-grid absolute inset-0"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(0,0,0,0.85) 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, rgba(0,0,0,0.85) 20%, transparent 100%)',
          }}
        />
      </div>
      {/* Pure white lower half matching Footer seamlessly */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[62%] bottom-10 lg:bottom-14 bg-white"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1060px] mx-auto px-5 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-4 sm:pb-6">
        <div className="relative">
          {/* Rounded-square circuit path: right of Watch it work -> Watch demo reel -> left -> behind video -> right -> Try the demo */}
          <svg
            viewBox="0 0 1000 845"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            fill="none"
            aria-hidden="true"
          >
            {/* Segment 1: Watch it work -> rounded corner -> Watch demo reel */}
            <path
              d="M 656 76 H 896 Q 920 76 920 100 V 193 Q 920 217 896 217 H 588"
              stroke="#C8D9CC"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M 656 76 H 896 Q 920 76 920 100 V 193 Q 920 217 896 217 H 588"
              stroke="var(--brand)"
              strokeWidth="1.6"
              strokeDasharray="6 10"
              strokeLinecap="round"
              opacity="0.55"
              className="animate-flow-dash motion-reduce:animate-none"
            />
            <circle cx="656" cy="76" r="3.5" fill="var(--brand)" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Segment 2: Watch demo reel -> left -> straight behind video card -> right -> Try the demo */}
            <path
              d="M 412 217 H 98 Q 74 217 74 241 V 476 Q 74 500 98 500 H 900 Q 924 500 924 524 V 778 Q 924 802 900 802 H 801"
              stroke="#C8D9CC"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M 412 217 H 98 Q 74 217 74 241 V 476 Q 74 500 98 500 H 900 Q 924 500 924 524 V 778 Q 924 802 900 802 H 801"
              stroke="var(--brand)"
              strokeWidth="1.7"
              strokeDasharray="6 10"
              strokeLinecap="round"
              opacity="0.6"
              className="animate-flow-dash motion-reduce:animate-none"
            />
            <circle cx="801" cy="802" r="4" fill="var(--brand)" stroke="#FFFFFF" strokeWidth="2" />
          </svg>

          {/* Centered header with Demo badge (camera icon removed) */}
          <div className="relative z-10 max-w-[54ch] mx-auto text-center">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] sm:text-[13.5px] font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
              style={{ boxShadow: 'var(--sh-sm)' }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
              Demo
            </span>

            <h2 className="t-display mt-4 text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-[-0.036em] text-[var(--text)]">
              Watch it <span style={{ color: 'var(--brand)' }}>work</span>
            </h2>
            <p className="mt-3.5 text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--text-2)] max-w-[46ch] mx-auto">
              Scan, snap, speak. Watch every way VerifAi catches what shouldn&rsquo;t be sold.
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="btn btn-primary rounded-full h-[42px] px-6 text-[13.5px] font-semibold"
              >
                {playing ? 'Playing demo' : 'Watch demo reel'}
                <Icon name="arrowRight" size={14} />
              </button>
            </div>
          </div>

          {/* Rounded-square video card straddling the sage / white horizon */}
          <div
            className="relative z-10 mt-10 sm:mt-12 mx-auto max-w-[740px] rounded-[24px] border border-[#DCE6DE] bg-[var(--surface)] p-2"
            style={{ boxShadow: '0 22px 54px rgba(20, 23, 28, 0.10), 0 2px 8px rgba(20, 23, 28, 0.04)' }}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[#EEF5F0]">
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${DEMO_YOUTUBE_ID}?autoplay=1&rel=0`}
                  title="VerifAi product demo video"
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play VerifAi demo video"
                  className="group relative h-full w-full text-left focus-visible:outline-none"
                  style={{
                    backgroundColor: '#EEF5F0',
                    backgroundImage: 'radial-gradient(rgba(21, 128, 61, 0.16) 1.1px, transparent 1.1px)',
                    backgroundSize: '18px 18px',
                  }}
                >
                  {/* Light preview UI motif inside the video cover */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-6 sm:px-12 opacity-90">
                    <div
                      className="hidden sm:flex flex-col gap-2 rounded-[14px] border border-[#DCE6DE] bg-white/90 px-4 py-3 text-[12px]"
                      style={{ boxShadow: 'var(--sh)' }}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--brand)' }}>
                        <Icon name="check" size={13} strokeWidth={2.6} /> QR Verified
                      </span>
                      <span className="t-mono text-[11px] text-[var(--text-3)]">VFA-HB2611A-000101</span>
                    </div>

                    <div
                      className="hidden sm:flex flex-col gap-2 rounded-[14px] border border-[#DCE6DE] bg-white/90 px-4 py-3 text-[12px]"
                      style={{ boxShadow: 'var(--sh)' }}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--danger-strong)' }}>
                        <Icon name="alert" size={13} strokeWidth={2.3} /> Clone caught
                      </span>
                      <span className="t-mono text-[11px] text-[var(--text-3)]">Sylhet · Alert sent</span>
                    </div>
                  </div>

                  {/* Centered white circular Play button */}
                  <span
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[72px] w-[72px] sm:h-[82px] sm:w-[82px] rounded-full bg-white grid place-items-center transition-transform duration-200 group-hover:scale-110"
                    style={{ boxShadow: '0 14px 36px rgba(20, 23, 28, 0.16)' }}
                  >
                    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 translate-x-0.5" fill="var(--brand)" aria-hidden="true">
                      <path d="M7.5 5.2v13.6c0 .7.8 1.2 1.4.8l10.6-6.8c.6-.4.6-1.2 0-1.6L8.9 4.4c-.6-.4-1.4.1-1.4.8z" />
                    </svg>
                  </span>

                  {/* Light corner labels */}
                  <span className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 rounded-full border border-[#DCE6DE] bg-white/95 px-3 py-1 text-[11.5px] font-semibold text-[var(--text)]" style={{ boxShadow: 'var(--sh-sm)' }}>
                    Demo Reel
                  </span>
                  <span className="t-mono absolute bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-full border border-[#DCE6DE] bg-white/95 px-3 py-1 text-[11.5px] font-medium text-[var(--text-2)]" style={{ boxShadow: 'var(--sh-sm)' }}>
                    01:45
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Closing CTA card below the video receiving the sweeping flow line -> routes to /portal */}
          <div className="relative z-10 mt-10 sm:mt-12 mx-auto max-w-[600px]">
            <div
              className="rounded-[20px] border border-[#DCE6DE] bg-[var(--surface)] px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ boxShadow: '0 14px 36px rgba(20, 23, 28, 0.06), 0 1px 3px rgba(20, 23, 28, 0.04)' }}
            >
              <div className="text-center sm:text-left">
                <p className="t-sub text-[16px] text-[var(--text)]">
                  Ready to explore all six roles?
                </p>
                <p className="text-[13px] text-[var(--text-2)] mt-0.5">
                  Buyer, Shop, Distributor, Brand &amp; DGDA in one shared live state.
                </p>
              </div>
              <Link
                to="/portal"
                className="btn btn-primary rounded-full h-[46px] px-6 text-[14.5px] font-semibold shrink-0"
              >
                Try the demo
                <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- footer */

function Footer() {
  const worldPin = (
    <div
      className="absolute z-20 h-0 w-0"
      style={{ left: '73.1%', top: '46.8%' }}
    >
      <svg
        viewBox="0 0 26 34"
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[28px] h-[36px]"
        fill="none"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 4px 10px rgba(178,47,35,0.28))' }}
      >
        <path
          d="M13 33.2S24.4 21.3 24.4 13.1C24.4 6.3 19.3 1 13 1S1.6 6.3 1.6 13.1C1.6 21.3 13 33.2 13 33.2Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle cx="13" cy="12.8" r="4.2" fill="#FFFFFF" />
      </svg>

      <div
        className="absolute bottom-[44px] left-1/2 -translate-x-[62%] whitespace-nowrap rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-left"
        style={{ boxShadow: '0 10px 26px rgba(20, 23, 28, 0.13)' }}
      >
        <p className="flex items-center gap-2 text-[14px] sm:text-[15px] font-semibold leading-snug text-[var(--text)]">
          <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: '#DC2626' }} />
          Starting in Bangladesh.
        </p>
        <p className="mt-0.5 pl-[18px] text-[14px] sm:text-[15px] font-semibold leading-snug" style={{ color: 'var(--brand)' }}>
          Built for the world.
        </p>
      </div>
    </div>
  )

  return (
    <footer
      className="relative z-0 -mt-10 lg:-mt-14 overflow-hidden bg-white"
    >
      {/* Dotted world map shifted right with a clean white edge feather, seamless with WatchItWork above */}
      <div
        className="hidden lg:flex pointer-events-none absolute inset-y-0 right-0 z-0 items-center justify-end pr-4 xl:pr-10 pt-8"
        aria-hidden="true"
      >
        <div className="relative w-[780px] xl:w-[880px]">
          <img
            src="/world-dots.png"
            alt=""
            className="block w-full h-auto select-none opacity-65"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-y-0 left-0 w-[26%]"
            style={{
              background: 'linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0) 100%)',
            }}
          />
          {worldPin}
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 lg:px-8 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
          {/* Left side: VerifAi mark, tagline & footer navigation columns */}
          <div>
            <Mark size={30} />
            <p className="text-[14.5px] text-[var(--text-2)] mt-4 leading-relaxed max-w-[36ch]">
              Check what you buy. Stop what should not be sold.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 sm:gap-8">
              <FootCol title="Apps" links={ROLES.filter((r) => r.kind === 'app').map((r) => [r.name.en, r.path])} />
              <FootCol title="Portals" links={ROLES.filter((r) => r.kind === 'web').map((r) => [r.name.en, r.path])} />
              <FootCol
                title="About"
                links={[['How it works', '#how'], ["Who it's for", '#who'], ['Features', '#features'], ['Impact', '#impact'], ['Demo', '#demo']]}
              />
            </div>
          </div>

          {/* Right side spacer on lg+ so Bangladesh pin & callout stay unobstructed over the map */}
          <div className="hidden lg:block min-h-[260px]" aria-hidden="true" />
        </div>

        {/* Mobile / tablet dotted world map below links (< lg) */}
        <div className="lg:hidden relative mt-10 pt-8">
          <div className="relative w-full">
            <img
              src="/world-dots.png"
              alt="Dotted world map highlighting VerifAi starting in Bangladesh"
              className="block w-full h-auto select-none opacity-65"
              loading="lazy"
              decoding="async"
            />
            {worldPin}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FootCol({ title, links }) {
  return (
    <nav aria-label={title}>
      <h3 className="t-label">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            {href.startsWith('#') ? (
              <a href={href} className="text-[14px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors">{label}</a>
            ) : (
              <Link to={href} className="text-[14px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors">{label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* ------------------------------------------------------- result modal */

function ResultModal({ result, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const v = result.verdict
  const ok = v === VERDICT.VERIFIED
  const warn = v === VERDICT.EARLY || v === VERDICT.UNKNOWN
  const color = ok ? 'var(--brand)' : warn ? 'var(--warn)' : 'var(--danger)'
  const bg = ok ? 'var(--brand-tint)' : warn ? 'var(--warn-tint)' : 'var(--danger-tint)'

  const copy = {
    [VERDICT.VERIFIED]: ['Verified, first claim', 'Serial is active and has not been claimed yet. Scratch off in the Buyer app to claim.'],
    [VERDICT.CLAIMED]: ['Already claimed', `First claimed in ${result.firstClaim?.area}, ${result.firstClaim?.district}. One of the two is a copy.`],
    [VERDICT.RECALLED]: ['Recalled batch', `Batch ${result.batch?.id || ''} was recalled (${result.recall?.reason || 'safety notice'}). Do not use it.`],
    [VERDICT.BANNED]: ['Banned product', `${result.ban?.authority || 'BSTI'} notice (${result.ban?.date || ''}). Do not use it.`],
    [VERDICT.EARLY]: ['Not activated yet', 'No shop has confirmed receiving this unit yet. Ask the seller before buying.'],
    [VERDICT.UNKNOWN]: ['Cannot verify', 'That serial is not in the synthetic registry.'],
  }[v] || ['Cannot verify', 'That serial is not in the synthetic registry.']

  const brand = result.brand || (result.product ? brandById(result.product.brandId) : null)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(20,23,28,0.34)] backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Verification result"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] text-left card overflow-hidden"
        style={{ boxShadow: 'var(--sh-lg)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 flex items-start gap-3.5" style={{ background: bg }}>
          <span
            className="h-9 w-9 rounded-full grid place-items-center shrink-0 mt-0.5"
            style={{ background: color, color: '#fff' }}
          >
            <Icon name={ok ? 'check' : v === VERDICT.BANNED ? 'ban' : 'alert'} size={18} strokeWidth={2.4} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[16.5px] font-semibold" style={{ color }}>{copy[0]}</span>
            <span className="block text-[13.5px] text-[var(--text-2)] mt-1 leading-snug">{copy[1]}</span>
          </span>
          <button
            onClick={onClose}
            className="h-8 w-8 grid place-items-center rounded-full hover:bg-[rgba(0,0,0,0.06)] transition-colors shrink-0"
            aria-label="Close"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="px-5 py-3 rule-b flex items-center justify-between gap-3 bg-[var(--surface-2)]">
          <span className="text-[11.5px] text-[var(--text-3)]">Serial</span>
          <span className="t-serial text-[12.5px] text-[var(--text)]">{result.serial}</span>
        </div>

        {result.product && (
          <div className="px-5 py-4 flex items-center gap-3.5 bg-[var(--surface)]">
            <ProductShot kind={result.product.image} banned={v === VERDICT.BANNED} size={42} />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-medium truncate text-[var(--text)]">{result.product.name}</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                {brand && <span className="text-[12px] text-[var(--text-2)]">{brand.name}</span>}
                <span className="t-serial text-[11.5px] text-[var(--text-3)]">{result.product.reg}</span>
                {result.batch && (
                  <span className="t-serial text-[11px] px-1.5 py-0.5 rounded bg-[var(--surface-3)] text-[var(--text-2)]">
                    {result.batch.id}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="px-5 py-3.5 rule-t flex items-center justify-end gap-2 bg-[var(--surface)]">
          <button type="button" onClick={onClose} className="btn btn-sm btn-ghost">Close</button>
          <Link to="/buyer" className="btn btn-sm btn-primary">
            Open Buyer app <Icon name="arrowRight" size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}
