import { useState, useEffect, useRef } from 'react'
import Icon from '../components/Icon'
import MobileShell, { Screen } from '../components/MobileShell'
import VerdictCard from '../components/VerdictCard'
import ScratchCard from '../components/ScratchCard'
import ProductShot from '../components/ProductShot'
import { Chip, EmptyWeave, Timeline, ThreadBar } from '../components/ui'
import { DemoCodes } from '../components/chrome'
import { useDemo } from '../state/demo'
import { makeT } from '../lib/copy'
import { evaluate, evaluatePhoto, VERDICT, productById, brandById, batchById, codeBySerial } from '../lib/verify'
import { taka, dateShort, timeShort, num, bnNum } from '../lib/format'
import seed from '../data/seed.json'

export const BUYER_TABS = (t) => [
  { id: 'home', icon: 'home', label: t('tabHome') },
  { id: 'scan', icon: 'scan', label: t('tabScan') },
  { id: 'photo', icon: 'camera', label: t('tabPhoto') },
  { id: 'report', icon: 'mic', label: t('tabReport') },
  { id: 'history', icon: 'history', label: t('tabHistory') },
]

export default function Buyer() {
  const { lang, setLang, state } = useDemo()
  // Consumer surfaces default to Bangla, as the brief requires.
  useEffect(() => { if (lang === null) setLang('bn') }, [lang, setLang])
  const L = lang || 'bn'
  const t = makeT(L)

  const [tab, setTab] = useState('home')
  const [flow, setFlow] = useState(null)

  function goScan(prefill) {
    setFlow({ screen: 'scan', serial: prefill || '' })
    setTab('scan')
  }

  return (
    <MobileShell
      role="buyer"
      tabs={BUYER_TABS(t)}
      tab={tab}
      onTab={(id) => { setTab(id); setFlow(null) }}
      sidePanel={<DemoCodes lang="en" />}
    >
      {tab === 'home' && <Home t={t} lang={L} onScan={() => goScan()} onPhoto={() => setTab('photo')} onSms={() => setTab('scan') || setFlow({ screen: 'sms' })} setTab={setTab} setFlow={setFlow} />}
      {tab === 'scan' && <ScanFlow t={t} lang={L} flow={flow} setFlow={setFlow} onReport={() => { setFlow(null); setTab('report') }} />}
      {tab === 'photo' && <PhotoFlow t={t} lang={L} onReport={() => setTab('report')} />}
      {tab === 'report' && <ReportFlow t={t} lang={L} />}
      {tab === 'history' && <History t={t} lang={L} />}
    </MobileShell>
  )
}

/* ====================================================================== */
/* Home                                                                   */
/* ====================================================================== */

function Home({ t, lang, onScan, onPhoto, setTab, setFlow }) {
  const { state } = useDemo()
  const bans = state.bans.slice(0, 4)
  const nearby = seed.shops.filter((s) => s.badge === 'Verified' && s.district === 'Dhaka').slice(0, 2)

  return (
    <Screen pad={false}>
      {/* Hero check banner with isometric scan artwork */}
      <div className="px-5 pt-2 pb-5">
        <div
          className="rounded-[18px] border p-4"
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: 'var(--border)',
            backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
            boxShadow: 'var(--sh-sm)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] border border-[var(--border)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--brand)]">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand)' }} />
                {lang === 'bn' ? 'তাৎক্ষণিক যাচাই' : 'Instant check'}
              </span>
              <h1
                className={`mt-2 font-bold tracking-[-0.025em] leading-tight text-[var(--text)] ${lang === 'bn' ? 'font-bn text-[23px]' : 'text-[21px]'}`}
                lang={lang}
              >
                {t('checkProduct')}
              </h1>
            </div>
            <img
              src="/how/3.png"
              alt=""
              aria-hidden="true"
              className="h-20 w-auto object-contain shrink-0 select-none"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <BigAction icon="scan" label={t('scanQr')} lang={lang} onClick={onScan} primary />
            <BigAction icon="camera" label={t('takePhoto')} lang={lang} onClick={onPhoto} />
            <BigAction icon="message" label={t('smsCheck')} lang={lang} onClick={() => { setTab('scan'); setFlow({ screen: 'sms' }) }} />
          </div>
        </div>
      </div>

      {/* Banned */}
      <section className="px-5 pb-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className={`text-[15px] font-semibold ${lang === 'bn' ? 'font-bn text-[16px]' : ''}`}>{t('bannedThisMonth')}</h2>
          <span className="chip" style={{ background: 'var(--danger-tint)', color: 'var(--danger)' }}>{num(state.bans.length, lang)}</span>
        </div>
        <ul className="flex gap-2.5 overflow-x-auto -mx-5 px-5 pb-1" style={{ scrollSnapType: 'x mandatory' }}>
          {bans.map((b, i) => (
            <li key={b.name} className="shrink-0 w-[138px]" style={{ scrollSnapAlign: 'start' }}>
              <button
                onClick={onPhoto}
                className="card p-3 h-full w-full flex flex-col items-center text-center transition-all hover:-translate-y-0.5 hover:border-[#f2c1bc]"
              >
                <span className="self-end inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold mb-1" style={{ background: 'var(--danger-tint)', color: 'var(--danger-strong)' }}>
                  {lang === 'bn' ? 'নিষিদ্ধ' : 'Banned'}
                </span>
                <ProductShot kind={i % 2 ? 'cream-jar' : 'cream-tube'} banned size={56} label={b.name} />
                <p className="text-[12.5px] font-medium mt-2 leading-snug">{b.name}</p>
                {b.mercury != null && (
                  <p className="t-serial text-[11px] font-semibold mt-1.5" style={{ color: 'var(--danger-strong)' }}>{b.mercury} ppm</p>
                )}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Recent checks */}
      {state.history.length > 0 && (
        <section className="px-5 pb-5">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className={`text-[15px] font-semibold ${lang === 'bn' ? 'font-bn text-[16px]' : ''}`}>{t('myChecks')}</h2>
            <button onClick={() => setTab('history')} className="text-[13px]" style={{ color: 'var(--brand)' }}>
              {lang === 'bn' ? 'সব' : 'All'}
            </button>
          </div>
          <ul className="card overflow-hidden joined">
            {state.history.slice(0, 3).map((h, i) => (
              <li key={i} className="px-4 py-3 flex items-center gap-3">
                <span className="h-8 w-8 rounded-full grid place-items-center shrink-0" style={{ background: 'var(--surface-3)', color: 'var(--text-3)' }}>
                  <Icon name={h.via === 'photo' ? 'camera' : h.via === 'sms' ? 'message' : 'scan'} size={15} />
                </span>
                <span className="min-w-0 flex-1 text-[13.5px] font-medium truncate">{h.product || h.serial}</span>
                <Chip tone={h.verdict === 'verified' || h.verdict === 'registered' ? 'ok' : h.verdict === 'early' || h.verdict === 'unknown' ? 'warn' : 'bad'} dot={false}>
                  {h.verdict}
                </Chip>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Nearby shops */}
      <section className="px-5 pb-6">
        <h2 className={`text-[15px] font-semibold mb-2.5 ${lang === 'bn' ? 'font-bn text-[16px]' : ''}`}>{t('nearbyShops')}</h2>
        <ul className="card overflow-hidden joined">
          {nearby.map((s) => (
            <li key={s.id} className="px-4 py-3 flex items-center gap-3">
              <span className="h-9 w-9 rounded-full grid place-items-center shrink-0" style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}>
                <Icon name="shop" size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium truncate">{s.name}</span>
                <span className="block text-[12.5px] text-[var(--text-3)]">{s.area}</span>
              </span>
              <Chip tone="ok" dot={false}>{t('sVerified')}</Chip>
            </li>
          ))}
        </ul>
      </section>

      {state.history.length === 0 && (
        <section className="px-5 pb-6">
          <div className="rounded-[16px] border border-[var(--border)] px-4 py-3.5 flex items-center gap-3" style={{ background: '#FFFFFF' }}>
            <img src="/how/1.png" alt="" aria-hidden="true" className="h-12 w-12 object-contain shrink-0" />
            <p className={`text-[13px] leading-snug ${lang === 'bn' ? 'font-bn font-medium text-[14px]' : ''}`} style={{ color: 'var(--brand-strong)' }} lang={lang}>
              {lang === 'bn'
                ? 'প্যাকেটের কোড একবারই দাবি করা যায়। আগেই দাবি হয়ে থাকলে পণ্যটি নকল।'
                : 'A code can be claimed once. If it was claimed before you, the product is a copy.'}
            </p>
          </div>
        </section>
      )}
    </Screen>
  )
}

function BigAction({ icon, label, onClick, primary, lang }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-[14px] transition-all active:scale-[0.98] card"
      style={primary
        ? { background: 'var(--brand)', borderColor: 'var(--brand)', color: '#fff' }
        : { background: '#FFFFFF' }}
    >
      <span
        className="h-9 w-9 rounded-full grid place-items-center"
        style={primary
          ? { background: 'rgba(255,255,255,0.18)', color: '#fff' }
          : { background: 'var(--surface-2)', color: 'var(--brand)' }}
      >
        <Icon name={icon} size={19} strokeWidth={primary ? 2.1 : 1.9} />
      </span>
      <span className={`text-[12.5px] font-semibold leading-none ${lang === 'bn' ? 'font-bn text-[13.5px]' : ''}`}>{label}</span>
    </button>
  )
}

/* ====================================================================== */
/* Scan, product, scratch, verdict                                        */
/* ====================================================================== */

function ScanFlow({ t, lang, flow, setFlow, onReport }) {
  const screen = flow?.screen || 'scan'
  if (screen === 'sms') return <SmsSimulator t={t} lang={lang} onBack={() => setFlow(null)} />
  if (screen === 'product') return <ProductInfo t={t} lang={lang} serial={flow.serial} setFlow={setFlow} />
  if (screen === 'claim') return <ClaimScreen t={t} lang={lang} serial={flow.serial} setFlow={setFlow} />
  if (screen === 'verdict') return <VerdictScreen t={t} lang={lang} result={flow.result} setFlow={setFlow} onReport={onReport} />
  return <Scanner t={t} lang={lang} setFlow={setFlow} initial={flow?.serial} />
}

function Scanner({ t, lang, setFlow, initial }) {
  const { state } = useDemo()
  const [serial, setSerial] = useState(initial || '')
  const [picking, setPicking] = useState(false)

  function open(s) {
    const code = codeBySerial(s)
    if (!code) {
      setFlow({ screen: 'verdict', result: evaluate(state, s, null) })
      return
    }
    setFlow({ screen: 'product', serial: code.serial })
  }

  return (
    <Screen title={t('scanQr')} bnTitle={lang === 'en' ? 'QR স্ক্যান' : null}>
      {/* A simulated viewfinder, honest about being one. */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[22px] shadow-md" style={{ background: '#14171C' }}>
        <div className="absolute inset-0 opacity-[0.14]" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(241,239,232,0.5) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, rgba(241,239,232,0.5) 0 1px, transparent 1px 24px)',
        }} />
        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 text-[10.5px] font-medium text-white/90 border border-white/10">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand-bright)' }} />
          {lang === 'bn' ? 'সিমুলেটেড স্ক্যানার' : 'Simulated camera'}
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative" style={{ width: '60%', aspectRatio: '1' }}>
            {[['top-0 left-0', 'rounded-tl-[12px]'], ['top-0 right-0', 'rounded-tr-[12px]'], ['bottom-0 left-0', 'rounded-bl-[12px]'], ['bottom-0 right-0', 'rounded-br-[12px]']].map(([pos, rad], i) => (
              <span
                key={i}
                className={`absolute ${pos} ${rad}`}
                style={{
                  width: 30, height: 30,
                  borderTop: i < 2 ? '3px solid var(--brand-bright)' : 'none',
                  borderBottom: i >= 2 ? '3px solid var(--brand-bright)' : 'none',
                  borderLeft: i % 2 === 0 ? '3px solid var(--brand-bright)' : 'none',
                  borderRight: i % 2 === 1 ? '3px solid var(--brand-bright)' : 'none',
                }}
              />
            ))}
            <span className="absolute left-2 right-2 h-[2px] rounded-full scanline" style={{ background: 'var(--brand-bright)', boxShadow: '0 0 12px var(--brand-bright)' }} aria-hidden="true" />
          </div>
        </div>
        <div className="absolute bottom-3.5 left-0 right-0 flex justify-center px-5">
          <p className={`rounded-full bg-black/55 backdrop-blur-md px-3.5 py-1.5 text-center text-[12.5px] border border-white/10 ${lang === 'bn' ? 'font-bn text-[14px]' : ''}`} style={{ color: 'rgba(255,255,255,0.92)' }} lang="bn">
            {t('holdInFrame')}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes vf-scan { 0%,100% { top: 4%; } 50% { top: 92%; } }
        .scanline { animation: vf-scan 2.6s cubic-bezier(0.45,0,0.55,1) infinite; }
        @media (prefers-reduced-motion: reduce) { .scanline { animation: none; top: 50%; } }
      `}</style>

      <div className="mt-5">
        <button onClick={() => setPicking((p) => !p)} className="btn w-full justify-between" aria-expanded={picking}>
          <span className={lang === 'bn' ? 'font-bn' : ''}>{t('useDemoCode')}</span>
          <Icon name="chevronDown" size={15} />
        </button>
        {picking && (
          <ul className="panel joined mt-2.5">
            {seed.demoCodes.map((c) => (
              <li key={c.serial}>
                <button onClick={() => { setPicking(false); open(c.serial) }} className="w-full text-left px-4 py-3 hover:bg-[var(--surface-2)] transition-colors">
                  <span className="t-serial text-[12.5px] block">{c.serial}</span>
                  <span className="block text-[11.5px] mt-1" style={{ color: c.tone === 'ok' ? 'var(--brand)' : c.tone === 'bad' ? 'var(--danger)' : 'var(--warn)' }}>
                    {c.result}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); if (serial.trim()) open(serial) }}
        className="mt-5"
      >
        <label htmlFor="manual" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
          {t('enterSerial')}
        </label>
        <div className="flex gap-2">
          <input
            id="manual"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            placeholder="VFA-HB2611A-000101"
            spellCheck="false"
            autoComplete="off"
            className="field t-serial flex-1 min-w-0"
          />
          <button type="submit" className="btn btn-primary h-[42px] px-4 shrink-0 rounded-[8px]" disabled={!serial.trim()}>
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </form>
    </Screen>
  )
}

export function ProductInfo({ t, lang, serial, setFlow }) {
  const { state } = useDemo()
  const code = codeBySerial(serial)
  const product = productById(code.productId)
  const brand = brandById(product.brandId)
  const batch = batchById(code.batchId)

  return (
    <Screen title={lang === 'bn' ? 'পণ্যের তথ্য' : 'Product'} onBack={() => setFlow(null)}>
      <div className="panel">
        <div className="flex gap-4 px-4 py-4 rule-b">
          <ProductShot kind={product.image} size={78} label={product.name} />
          <div className="min-w-0 flex-1">
            <h2 className="text-[16px] font-semibold leading-snug">{product.name}</h2>
            <p className="text-[12.5px] text-[var(--text-3)] mt-1">{brand.name}</p>
            <p className="tnum text-[17px] font-semibold mt-2">{taka(product.price, { lang })}</p>
          </div>
        </div>
        <dl className="joined">
          <Row label={t('dgdaReg')} value={product.reg} mono />
          <Row label={t('batch')} value={batch.id} mono />
          <Row label={t('expiry')} value={batch.expiry} />
          <Row label={t('importer')} value={brand.type} />
          <Row label={t('status')} value={<Chip tone="ok" dot={false}>{t('sRegistered')}</Chip>} />
        </dl>
      </div>

      <p className={`mt-5 leading-relaxed ${lang === 'bn' ? 'font-bn text-[15.5px]' : 'text-[14px]'} text-[var(--text-2)]`} lang="bn">
        {t('registeredProduct')}
      </p>

      <button onClick={() => setFlow({ screen: 'claim', serial })} className="btn btn-primary btn-lg w-full mt-5 justify-between">
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('scratchAndClaim')}</span>
        <Icon name="arrowRight" size={17} />
      </button>
    </Screen>
  )
}

function Row({ label, value, mono }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-2.5">
      <dt className="t-label !tracking-[0.1em]">{label}</dt>
      <dd className={`text-[13px] text-right ${mono ? 't-serial' : 'font-medium'}`}>{value}</dd>
    </div>
  )
}

function ClaimScreen({ t, lang, serial, setFlow }) {
  const { state, claim, recordCheck } = useDemo()
  const code = codeBySerial(serial)
  const product = productById(code.productId)
  const [revealed, setRevealed] = useState(false)
  const [entered, setEntered] = useState('')

  function submit() {
    const result = evaluate(state, serial, entered)
    if (result.verdict === VERDICT.VERIFIED || result.verdict === VERDICT.CLAIMED) {
      claim(serial, { area: 'Dhanmondi', district: 'Dhaka', shopId: 'S01' })
    }
    recordCheck({ serial, via: 'scan', verdict: result.verdict, product: product?.name })
    setFlow({ screen: 'verdict', result })
  }

  return (
    <Screen title={t('scratchAndClaim')} onBack={() => setFlow({ screen: 'product', serial })}>
      <div className="panel px-4 py-4">
        <p className="t-serial text-[13px] text-[var(--text-3)]">{serial}</p>
        <p className="text-[14px] font-medium mt-1">{product.name}</p>
      </div>

      <p className={`mt-5 ${lang === 'bn' ? 'font-bn text-[15.5px]' : 'text-[14px]'} text-[var(--text-2)] leading-relaxed`} lang="bn">
        {t('scratchToReveal')}
      </p>

      <div className="mt-4">
        <ScratchCard
          secret={code.secret}
          label={lang === 'bn' ? 'ঘষুন' : 'Scratch here'}
          hint={lang === 'bn' ? 'আঙুল দিয়ে ঘষুন' : 'Drag across the foil'}
          onRevealed={(s) => { setRevealed(true); setEntered(s) }}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="secret" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
          {t('secret')}
        </label>
        <input
          id="secret"
          value={entered}
          onChange={(e) => setEntered(e.target.value.toUpperCase())}
          placeholder="XXX-XXX-XXX"
          spellCheck="false"
          className="field t-serial text-[16px]"
        />
      </div>

      <button onClick={submit} disabled={!entered.trim()} className="btn btn-primary btn-lg w-full mt-5">
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('claim')}</span>
      </button>
      {!revealed && (
        <p className="mt-3 text-[12px] text-[var(--text-3)] text-center leading-relaxed">
          {lang === 'bn' ? 'কোডটি প্যাকেটের গায়ে ফয়েলের নিচে আছে।' : 'The code sits under the foil on the pack.'}
        </p>
      )}
    </Screen>
  )
}

export function VerdictScreen({ t, lang, result, setFlow, onReport }) {
  const v = result.verdict
  const { product, brand, batch } = result

  const common = product
    ? [
        { label: t('brand'), value: brand?.name },
        { label: t('dgdaReg'), value: product.reg, mono: true },
        { label: t('batch'), value: batch?.id, mono: true },
        { label: t('expiry'), value: batch?.expiry },
      ]
    : []

  if (v === VERDICT.VERIFIED) {
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vVerified')}
          bn={lang === 'en' ? 'Verified, first claim' : null}
          body={t('vVerifiedBody')}
          facts={[
            ...common,
            { label: t('yourClaim'), value: `${dateShort(new Date(), lang)}, ${timeShort(new Date(), lang)}, Dhanmondi, Dhaka` },
          ]}
          actions={
            <>
              <button className="btn btn-primary flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('saveToHistory')}</span>
              </button>
            </>
          }
        />
      </Screen>
    )
  }

  if (v === VERDICT.CLAIMED) {
    const f = result.firstClaim
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vClaimed')}
          body={t('vClaimedBody')}
          facts={common}
          actions={
            <>
              <button className="btn btn-danger flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('returnToShop')}</span>
              </button>
              <button className="btn flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('reportShop')}</span>
              </button>
            </>
          }
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['পণ্যটি ব্যবহার করবেন না।', 'রসিদসহ দোকানে ফেরত নিয়ে যান।', 'দোকান না মানলে এখান থেকে রিপোর্ট করুন।']
              : ['Do not use the product.', 'Take it back to the shop with your receipt.', 'If the shop refuses, report it from here.'],
          }}
        >
          <div className="px-5 py-4 rule-t">
            <p className="t-label mb-2.5">{t('firstClaimedAt')}</p>
            <Timeline
              items={[
                { label: `${f?.area}, ${f?.district}`, meta: dateShort(f?.at, lang) },
                { label: lang === 'bn' ? 'আপনার দাবি, ঢাকা' : 'Your claim, Dhaka', meta: dateShort(new Date(), lang), tone: 'bad' },
                { label: lang === 'bn' ? 'ব্র্যান্ড ও DGDA জানানো হয়েছে' : 'Brand and DGDA notified', meta: dateShort(new Date(), lang) },
              ]}
            />
          </div>
        </VerdictCard>
      </Screen>
    )
  }

  if (v === VERDICT.BANNED || v === VERDICT.RECALLED) {
    const isBan = v === VERDICT.BANNED
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={isBan ? t('vBanned') : t('vRecalled')}
          facts={
            isBan
              ? [
                  { label: lang === 'bn' ? 'কর্তৃপক্ষ' : 'Authority', value: result.ban?.authority },
                  { label: lang === 'bn' ? 'তারিখ' : 'Date', value: result.ban?.date },
                  ...(result.ban?.mercury != null ? [{ label: 'Mercury', value: `${result.ban.mercury} ppm`, tone: 'var(--danger)' }] : []),
                ]
              : [
                  { label: t('batch'), value: result.recall?.batchId, mono: true },
                  { label: lang === 'bn' ? 'কারণ' : 'Reason', value: result.recall?.reason },
                  { label: lang === 'bn' ? 'তারিখ' : 'Date', value: result.recall?.date },
                ]
          }
          actions={
            <button className="btn btn-danger w-full" onClick={() => (onReport ? onReport() : setFlow(null))}>
              <span className={lang === 'bn' ? 'font-bn' : ''}>{t('reportHarm')}</span>
            </button>
          }
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['এখনই ব্যবহার বন্ধ করুন।', 'ত্বকে সমস্যা হলে ডাক্তার দেখান।', 'এখান থেকে ক্ষতির রিপোর্ট করুন, এতে নজরদারি বাড়ে।']
              : ['Stop using it now.', 'See a doctor if your skin has reacted.', 'Report the harm from here, which is what makes the next ban possible.'],
          }}
        />
      </Screen>
    )
  }

  if (v === VERDICT.EARLY) {
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vEarly')}
          body={t('vEarlyBody')}
          facts={common}
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['দোকানে জিজ্ঞাসা করুন পণ্যটি কোথা থেকে এসেছে।', 'রসিদ চেয়ে নিন।', 'যাচাইকৃত দোকান থেকে কিনুন।']
              : ['Ask the shop where this unit came from.', 'Ask for a receipt.', 'Buy from a verified shop instead.'],
          }}
        />
      </Screen>
    )
  }

  return (
    <Screen onBack={() => setFlow(null)}>
      <VerdictCard
        verdict={VERDICT.UNKNOWN}
        headline={t('vCannot')}
        body={t('vCannotBody')}
        facts={[
          { label: lang === 'bn' ? 'যা নিশ্চিত হয়েছে' : 'What we could confirm', value: result.code ? (lang === 'bn' ? 'সিরিয়াল আছে' : 'The serial exists') : (lang === 'bn' ? 'কিছুই না' : 'Nothing') },
          { label: lang === 'bn' ? 'যা হয়নি' : 'What we could not', value: lang === 'bn' ? 'গোপন কোড মেলেনি' : 'The secret did not match' },
        ]}
        steps={{
          title: t('whatToDo'),
          items: lang === 'bn'
            ? ['কোডটি আবার ভালো করে দেখে লিখুন।', 'ফয়েল পুরোপুরি ঘষুন।', 'ছবি তুলে যাচাই করে দেখুন।']
            : ['Read the code again and retype it.', 'Scratch the foil off completely.', 'Try the photo check instead.'],
        }}
      />
    </Screen>
  )
}

/* ====================================================================== */
/* Photo check                                                            */
/* ====================================================================== */

const SAMPLES = [
  { name: 'Noor Whitening Cream', kind: 'cream-jar', banned: true, confidence: 94 },
  { name: 'Dew Beauty Cream', kind: 'cream-tube', banned: true, confidence: 91 },
  { name: 'Hanbit Rice Water Toner 150ml', kind: 'toner', confidence: 96 },
  { name: 'Kumo Sakura UV Milk SPF50 60ml', kind: 'sunscreen', confidence: 89 },
  { name: 'Nirmol Aloe Night Gel 50g', kind: 'gel', confidence: 92 },
  { name: 'Glowmax Pearl Night Cream', kind: 'cream-jar', confidence: 81 },
]

const STAGES = ['identifying', 'readingLabel', 'checkingRegistry']

function PhotoFlow({ t, lang, onReport }) {
  const { state, recordCheck } = useDemo()
  const [stage, setStage] = useState(-1)
  const [picked, setPicked] = useState(null)
  const [result, setResult] = useState(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function run(sample) {
    setPicked(sample)
    setResult(null)
    setStage(0)
    timers.current.forEach(clearTimeout)
    timers.current = [
      setTimeout(() => setStage(1), 760),
      setTimeout(() => setStage(2), 1560),
      setTimeout(() => {
        const r = evaluatePhoto(state, sample)
        setResult(r)
        setStage(-1)
        recordCheck({ serial: null, via: 'photo', verdict: r.verdict, product: sample.name })
      }, 2360),
    ]
  }

  if (result) {
    return (
      <Screen title={lang === 'bn' ? 'ছবির ফল' : 'Photo result'} onBack={() => { setResult(null); setPicked(null) }}>
        <div className="panel px-4 py-4 flex gap-4 items-center">
          <ProductShot kind={picked.kind} banned={picked.banned} size={64} label={picked.name} />
          <div className="min-w-0 flex-1">
            <p className="t-label">{t('matched')}</p>
            <p className="text-[14.5px] font-semibold mt-1 leading-snug">{result.match.name}</p>
            <div className="mt-2.5">
              <ThreadBar value={result.confidence} tone={result.confidence > 85 ? 'ok' : 'warn'} label={t('confidence')} />
            </div>
          </div>
        </div>

        <div className="panel mt-4">
          <div className="px-4 h-9 flex items-center warp-b" style={{ background: 'var(--surface-2)' }}>
            <h3 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[12.5px] !tracking-normal !normal-case' : ''}`}>{t('fieldsFound')}</h3>
          </div>
          <dl className="joined">
            <Row label={t('dgdaReg')} value={result.product?.reg || (lang === 'bn' ? 'পাওয়া যায়নি' : 'Not found')} mono />
            <Row label={t('batch')} value={result.product ? seed.batches.find((b) => b.productId === result.product.id)?.id || 'n/a' : (lang === 'bn' ? 'পাওয়া যায়নি' : 'Not found')} mono />
          </dl>
        </div>

        <div className="mt-4">
          {result.verdict === 'registered' ? (
            <VerdictCard
              verdict="registered"
              compact
              headline={t('registeredOnly')}
              facts={[{ label: t('brand'), value: brandById(result.product.brandId)?.name }]}
            />
          ) : result.verdict === VERDICT.BANNED ? (
            <VerdictCard
              verdict={VERDICT.BANNED}
              compact
              headline={t('vBanned')}
              facts={[
                { label: lang === 'bn' ? 'কর্তৃপক্ষ' : 'Authority', value: `${result.ban.authority}, ${result.ban.date}` },
                ...(result.ban.mercury != null ? [{ label: 'Mercury', value: `${result.ban.mercury} ppm`, tone: 'var(--danger)' }] : []),
              ]}
              steps={{
                title: t('whatToDo'),
                items: lang === 'bn'
                  ? ['ব্যবহার বন্ধ করুন।', 'দোকানে ফেরত দিন।', 'ক্ষতি হলে রিপোর্ট করুন।']
                  : ['Stop using it.', 'Return it to the shop.', 'Report any harm it caused.'],
              }}
            />
          ) : result.verdict === VERDICT.RECALLED ? (
            <VerdictCard verdict={VERDICT.RECALLED} compact headline={t('vRecalled')} facts={[{ label: t('batch'), value: result.recall.batchId, mono: true }]} />
          ) : (
            <VerdictCard
              verdict={VERDICT.UNKNOWN}
              compact
              headline={result.watch ? (lang === 'bn' ? 'এই পণ্য নিবন্ধিত নয়।' : 'This product is not registered.') : t('photoCannot')}
              body={result.watch ? (lang === 'bn' ? 'DGDA নিবন্ধনে এই পণ্য পাওয়া যায়নি। সতর্ক থাকুন।' : 'It does not appear in the DGDA registry. Treat it with caution.') : null}
              steps={{
                title: t('whatToDo'),
                items: lang === 'bn'
                  ? ['আলো ভালো জায়গায় আবার ছবি তুলুন।', 'লেবেলের নিবন্ধন নম্বর দেখুন।', 'ক্ষতি হয়ে থাকলে রিপোর্ট করুন।']
                  : ['Photograph it again in better light.', 'Look for the registration number on the label.', 'Report it if it has caused you harm.'],
              }}
            />
          )}
        </div>
      </Screen>
    )
  }

  return (
    <Screen title={t('takePhoto')} bnTitle={lang === 'en' ? 'ছবি তুলুন' : null}>
      {stage >= 0 ? (
        <div className="panel px-5 py-7">
          <div className="flex justify-center"><ProductShot kind={picked.kind} banned={picked.banned} size={110} label={picked.name} /></div>
          <ol className="mt-6 joined">
            {STAGES.map((s, i) => (
              <li key={s} className="flex items-center gap-3 py-3">
                <span
                  className="grid place-items-center shrink-0 rounded-full"
                  style={{ width: 24, height: 24, background: i < stage ? 'var(--brand)' : i === stage ? 'var(--text)' : 'var(--surface-3)', color: i <= stage ? 'var(--surface)' : 'var(--text-3)' }}
                >
                  {i < stage ? <Icon name="check" size={13} strokeWidth={2.6} /> : <span className="text-[11px] tnum font-semibold">{i + 1}</span>}
                </span>
                <span className={`text-[14px] ${i <= stage ? 'text-[var(--text)] font-medium' : 'text-[var(--text-3)]'} ${lang === 'bn' ? 'font-bn text-[15px]' : ''}`}>{t(s)}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <>
          <div
            className="rounded-[20px] border px-5 py-6 flex flex-col items-center text-center"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: 'var(--border)',
              backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
              boxShadow: 'var(--sh-sm)',
            }}
          >
            <img src="/how/3.png" alt="" aria-hidden="true" className="h-24 w-auto object-contain select-none" />
            <p className={`mt-3 font-semibold ${lang === 'bn' ? 'font-bn text-[16px]' : 'text-[14.5px]'}`} lang={lang}>{t('photoFront')}</p>
            <p className="text-[12px] text-[var(--text-3)] mt-1">
              {lang === 'bn' ? 'নিচের যেকোনো নমুনা পণ্যে ট্যাপ করে পরীক্ষা করুন' : 'Tap any sample below to simulate recognition'}
            </p>
          </div>

          <h3 className={`t-label mt-6 mb-3 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case !text-[var(--text-2)]' : ''}`}>{t('trySample')}</h3>
          <ul className="grid grid-cols-3 gap-2.5">
            {SAMPLES.map((s) => (
              <li key={s.name}>
                <button
                  onClick={() => run(s)}
                  className="card w-full p-2.5 flex flex-col items-center gap-1.5 hover:-translate-y-0.5 hover:border-[var(--border-strong)] transition-all h-full"
                >
                  <ProductShot kind={s.kind} banned={s.banned} size={50} label={s.name} />
                  <span className="text-[11px] font-medium leading-tight text-center text-[var(--text)] line-clamp-2">{s.name.split(' ').slice(0, 3).join(' ')}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Screen>
  )
}

/* ====================================================================== */
/* SMS simulator                                                          */
/* ====================================================================== */

function SmsSimulator({ t, lang, onBack }) {
  const { state, recordCheck } = useDemo()
  const [thread, setThread] = useState([
    { from: 'them', text: lang === 'bn' ? 'VerifAi: পণ্য যাচাই করতে লিখুন VFA <সিরিয়াল> <কোড>' : 'VerifAi: To check a product, send VFA <serial> <code>' },
  ])
  const [draft, setDraft] = useState('VFA 000101 3KD-82M-QX7')
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [thread])

  function send() {
    if (!draft.trim()) return
    const mine = draft.trim()
    setThread((th) => [...th, { from: 'me', text: mine }])
    setDraft('')
    setTimeout(() => {
      const parts = mine.split(/\s+/)
      const serialPart = parts[1] || ''
      const full = serialPart.startsWith('VFA-') ? serialPart : `VFA-HB2611A-${serialPart.padStart(6, '0')}`
      const r = evaluate(state, full, parts[2])
      recordCheck({ serial: full, via: 'sms', verdict: r.verdict, product: r.product?.name })
      setThread((th) => [...th, { from: 'them', text: smsReply(r, lang) }])
    }, 950)
  }

  return (
    <Screen title={t('smsTitle')} onBack={onBack} pad={false}>
      <div className="px-5 py-3 rule-b flex items-center justify-between gap-2.5" style={{ background: 'var(--surface)' }}>
        <div className="flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-full grid place-items-center" style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}>
            <Icon name="message" size={14} />
          </span>
          <span className="t-serial text-[12.5px] font-medium">{t('smsTo')}</span>
        </div>
        <span className="text-[11px] text-[var(--brand)] font-semibold">Official</span>
      </div>

      <ul className="px-5 py-4 flex flex-col gap-3 min-h-[320px]">
        {thread.map((m, i) => (
          <li key={i} className={`max-w-[84%] ${m.from === 'me' ? 'self-end' : 'self-start'}`}>
            <p
              className={`px-3.5 py-2.5 text-[13.5px] leading-snug shadow-sm ${
                m.from === 'me'
                  ? 't-serial rounded-[16px] rounded-br-[4px]'
                  : `rounded-[16px] rounded-bl-[4px] ${lang === 'bn' ? 'font-bn text-[14.5px]' : ''}`
              }`}
              style={
                m.from === 'me'
                  ? { background: 'var(--brand)', color: '#fff' }
                  : { background: 'var(--surface)', border: '1px solid var(--border)' }
              }
            >
              {m.text}
            </p>
          </li>
        ))}
        <li ref={endRef} />
      </ul>

      <div className="px-5 pb-5 pt-2">
        <button
          onClick={() => setDraft('VFA 000042 7Q4-K9X-2MP')}
          className="t-serial text-[11.5px] px-3 py-1 mb-2.5 inline-block rounded-full border border-[var(--border)] bg-white hover:border-[var(--brand)] transition-colors"
        >
          VFA 000042 7Q4-K9X-2MP
        </button>
        <div className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') send() }}
            placeholder={t('smsHint')}
            className="field t-serial flex-1 min-w-0 text-[13px]"
            aria-label={t('smsHint')}
          />
          <button onClick={send} disabled={!draft.trim()} className="btn btn-primary h-[42px] px-4 shrink-0 rounded-[8px]">
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>
    </Screen>
  )
}

function smsReply(r, lang) {
  const p = r.product
  const b = r.batch
  if (r.verdict === VERDICT.VERIFIED) {
    return lang === 'bn'
      ? `VerifAi: যাচাই সম্পন্ন। ${p?.name}, ব্যাচ ${b?.id}, মেয়াদ ${b?.expiry}।`
      : `VerifAi: Verified. ${p?.name}, batch ${b?.id}, expires ${b?.expiry}.`
  }
  if (r.verdict === VERDICT.CLAIMED) {
    return lang === 'bn'
      ? `VerifAi: এই কোড আগেই দাবি করা হয়েছে, ${r.firstClaim?.area}। পণ্যটি নকল হতে পারে। দোকানে ফেরত দিন।`
      : `VerifAi: Already claimed in ${r.firstClaim?.area}. The product may be a copy. Return it to the shop.`
  }
  if (r.verdict === VERDICT.RECALLED) {
    return lang === 'bn' ? 'VerifAi: এই ব্যাচ রিকল হয়েছে। ব্যবহার করবেন না।' : 'VerifAi: This batch was recalled. Do not use it.'
  }
  if (r.verdict === VERDICT.BANNED) {
    return lang === 'bn' ? 'VerifAi: নিষিদ্ধ পণ্য। ব্যবহার করবেন না।' : 'VerifAi: Banned product. Do not use it.'
  }
  if (r.verdict === VERDICT.EARLY) {
    return lang === 'bn' ? 'VerifAi: কোনো দোকান এই পণ্য গ্রহণ করেনি। সতর্ক থাকুন।' : 'VerifAi: No shop ever received this unit. Treat it with caution.'
  }
  return lang === 'bn' ? 'VerifAi: যাচাই করা যায়নি। কোডটি আবার দেখে পাঠান।' : 'VerifAi: Could not verify. Check the code and send it again.'
}

/* ====================================================================== */
/* Harm report                                                            */
/* ====================================================================== */

const SYMPTOMS = [
  { id: 'burning', bn: 'জ্বালাপোড়া', en: 'Burning' },
  { id: 'rash', bn: 'র‍্যাশ', en: 'Rash' },
  { id: 'dark', bn: 'কালো দাগ', en: 'Dark patches' },
  { id: 'peeling', bn: 'চামড়া ওঠা', en: 'Peeling' },
  { id: 'itching', bn: 'চুলকানি', en: 'Itching' },
]

function ReportFlow({ t, lang }) {
  const { fileHarmReport } = useDemo()
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [heard, setHeard] = useState(false)
  const [text, setText] = useState('')
  const [product, setProduct] = useState('Glowmax Pearl Night Cream')
  const [district, setDistrict] = useState('Narayanganj')
  const [symptoms, setSymptoms] = useState(['burning', 'rash'])
  const [weeks, setWeeks] = useState(3)
  const [filed, setFiled] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])

  function startRec() {
    setRecording(true)
    setSeconds(0)
    timer.current = setInterval(() => {
      setSeconds((s) => {
        if (s >= 15) { stopRec(); return 15 }
        return s + 1
      })
    }, 1000)
  }
  function stopRec() {
    clearInterval(timer.current)
    setRecording(false)
    setHeard(true)
    setText(lang === 'bn'
      ? 'তিন সপ্তাহ ধরে গ্লোম্যাক্স পার্ল নাইট ক্রিম ব্যবহার করছি। মুখে জ্বালাপোড়া আর র‍্যাশ হয়েছে। চাষাঢ়া বাজার থেকে কিনেছি।'
      : 'I have used Glowmax Pearl Night Cream for three weeks. My face burns and I have a rash. I bought it at Chashara market.')
  }

  if (filed) {
    return (
      <Screen title={t('reportHarm')}>
        <VerdictCard
          verdict="registered"
          headline={`${t('reportFiled')} ${filed}`}
          body={t('stopUsing')}
          facts={[
            { label: t('whichProduct'), value: product },
            { label: t('whichDistrict'), value: district },
            { label: t('symptoms'), value: symptoms.map((s) => SYMPTOMS.find((x) => x.id === s)[lang]).join(', ') },
            { label: t('duration'), value: lang === 'bn' ? `${bnNum(weeks)} সপ্তাহ` : `${weeks} weeks` },
          ]}
          actions={<button className="btn w-full" onClick={() => { setFiled(null); setHeard(false); setText('') }}>{lang === 'bn' ? 'আরেকটি রিপোর্ট' : 'File another report'}</button>}
        />
        <p className="mt-4 text-[12.5px] text-[var(--text-3)] leading-relaxed">
          {lang === 'bn'
            ? 'আপনার রিপোর্ট DGDA-র নিরাপত্তা সংকেত তালিকায় যুক্ত হয়েছে। নাম বা ফোন নম্বর কিছুই রাখা হয়নি।'
            : 'Your report has joined the DGDA safety signal queue. No name and no phone number were stored.'}
        </p>
      </Screen>
    )
  }

  return (
    <Screen title={t('reportHarm')} bnTitle={lang === 'en' ? 'ক্ষতির রিপোর্ট' : null}>
      <p className={`${lang === 'bn' ? 'font-bn text-[16px]' : 'text-[14.5px]'} text-[var(--text-2)] leading-relaxed`} lang="bn">
        {t('tellUs')}
      </p>

      {/* Voice */}
      <div className="panel mt-4 px-5 py-6 flex flex-col items-center">
        <div className="relative grid place-items-center">
          {recording && (
            <span
              className="absolute inset-0 -m-2.5 rounded-full animate-ping opacity-30"
              style={{ background: 'var(--danger-strong)' }}
              aria-hidden="true"
            />
          )}
          <button
            onMouseDown={startRec}
            onMouseUp={stopRec}
            onTouchStart={(e) => { e.preventDefault(); startRec() }}
            onTouchEnd={stopRec}
            className="relative grid place-items-center rounded-full shadow-md transition-transform"
            style={{
              width: 82, height: 82,
              background: recording ? 'var(--danger-strong)' : 'var(--brand)',
              color: '#fff',
              transform: recording ? 'scale(1.06)' : 'scale(1)',
            }}
            aria-label={t('holdToRecord')}
          >
            <Icon name="mic" size={32} strokeWidth={2} />
          </button>
        </div>
        <p className={`mt-3.5 text-[13px] text-[var(--text-3)] ${lang === 'bn' ? 'font-bn text-[14px]' : ''}`}>{t('holdToRecord')}</p>

        {/* Waveform, drawn as soft capsules */}
        <div className="mt-4 flex items-end gap-[3px] h-9 w-full justify-center" aria-hidden="true">
          {Array.from({ length: 34 }).map((_, i) => {
            const active = recording && i < (seconds / 15) * 34
            const h = 18 + Math.abs(Math.sin(i * 1.7)) * 70
            return (
              <span
                key={i}
                className="rounded-full"
                style={{
                  width: 3,
                  height: `${recording || heard ? h : 14}%`,
                  background: active ? 'var(--danger-strong)' : heard ? 'var(--brand)' : 'var(--surface-3)',
                  transition: 'height 200ms, background 200ms',
                }}
              />
            )
          })}
        </div>
        <p className="t-serial text-[12px] text-[var(--text-3)] mt-2 tnum">
          0:{String(seconds).padStart(2, '0')} / 0:15
        </p>
      </div>

      {/* Text */}
      <div className="mt-5">
        <label htmlFor="harmtext" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>{t('orType')}</label>
        <textarea
          id="harmtext"
          rows={3}
          value={text}
          onChange={(e) => { setText(e.target.value); setHeard(true) }}
          className={`field ${lang === 'bn' ? 'font-bn text-[14.5px]' : ''}`}
          placeholder={lang === 'bn' ? 'যা হয়েছে লিখুন' : 'Describe what happened'}
        />
      </div>

      {/* What we understood */}
      {heard && (
        <div className="panel mt-5">
          <div className="px-4 h-9 flex items-center warp-b" style={{ background: 'var(--surface-2)' }}>
            <h3 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[12.5px] !tracking-normal !normal-case' : ''}`}>{t('seeUnderstood')}</h3>
          </div>
          <div className="px-4 py-4 space-y-4">
            <Picker label={t('whichProduct')} value={product} onChange={setProduct} lang={lang}
              options={[...seed.watchlist.map((w) => w.name), ...seed.products.map((p) => p.name)]} />
            <Picker label={t('whichDistrict')} value={district} onChange={setDistrict} lang={lang}
              options={seed.districts.map((d) => d.name)} />
            <div>
              <p className={`t-label mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>{t('symptoms')}</p>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((s) => {
                  const on = symptoms.includes(s.id)
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSymptoms((cur) => on ? cur.filter((x) => x !== s.id) : [...cur, s.id])}
                      aria-pressed={on}
                      className={`rounded-full px-3.5 h-8 text-[12.5px] font-medium transition-colors inline-flex items-center gap-1.5 ${lang === 'bn' ? 'font-bn text-[13.5px]' : ''}`}
                      style={{
                        border: '1px solid', borderColor: on ? 'var(--brand)' : 'var(--border)',
                        background: on ? 'var(--brand-tint)' : 'var(--surface)',
                        color: on ? 'var(--brand)' : 'var(--text-2)',
                      }}
                    >
                      {on && <Icon name="check" size={12} strokeWidth={2.5} />}
                      {s[lang]}
                    </button>
                  )
                })}
              </div>
            </div>
            <div>
              <label htmlFor="weeks" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>{t('duration')}</label>
              <div className="flex items-center gap-3">
                <input id="weeks" type="range" min="1" max="12" value={weeks} onChange={(e) => setWeeks(+e.target.value)} className="flex-1 accent-[var(--brand)]" />
                <span className="tnum text-[14px] font-medium w-[72px] text-right">
                  {lang === 'bn' ? `${bnNum(weeks)} সপ্তাহ` : `${weeks} weeks`}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setFiled(fileHarmReport({
          product, district, channel: heard && !text ? 'voice' : 'text',
          symptoms: symptoms.map((s) => SYMPTOMS.find((x) => x.id === s).en.toLowerCase()),
          durationWeeks: weeks, boughtAt: 'Chashara market',
        }))}
        disabled={!heard}
        className="btn btn-primary btn-lg w-full mt-5"
      >
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('submitReport')}</span>
      </button>
    </Screen>
  )
}

function Picker({ label, value, onChange, options, lang }) {
  return (
    <div>
      <label className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="field">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

/* ====================================================================== */
/* History                                                                */
/* ====================================================================== */

function History({ t, lang }) {
  const { state } = useDemo()
  const tones = {
    [VERDICT.VERIFIED]: 'ok', [VERDICT.CLAIMED]: 'bad', [VERDICT.BANNED]: 'bad',
    [VERDICT.RECALLED]: 'bad', [VERDICT.EARLY]: 'warn', [VERDICT.UNKNOWN]: 'warn', registered: 'ok',
  }
  const words = {
    [VERDICT.VERIFIED]: lang === 'bn' ? 'যাচাইকৃত' : 'Verified',
    [VERDICT.CLAIMED]: lang === 'bn' ? 'দাবিকৃত' : 'Claimed',
    [VERDICT.BANNED]: lang === 'bn' ? 'নিষিদ্ধ' : 'Banned',
    [VERDICT.RECALLED]: lang === 'bn' ? 'রিকল' : 'Recalled',
    [VERDICT.EARLY]: lang === 'bn' ? 'নিষ্ক্রিয়' : 'Inactive',
    [VERDICT.UNKNOWN]: lang === 'bn' ? 'অনিশ্চিত' : 'Unverified',
    registered: lang === 'bn' ? 'নিবন্ধিত' : 'Registered',
  }

  return (
    <Screen title={t('myChecks')} bnTitle={lang === 'en' ? 'আমার যাচাই' : null}>
      {state.history.length === 0 ? (
        <EmptyWeave
          label={t('noChecks')}
          hint={lang === 'bn' ? 'একটি পণ্য স্ক্যান করলে সেটি এখানে জমা হবে।' : 'Scan or photograph a product and it will appear here.'}
        />
      ) : (
        <ul className="panel joined">
          {state.history.map((h, i) => (
            <li key={i} className="px-4 py-3 flex items-center gap-3">
              <Icon
                name={h.via === 'photo' ? 'camera' : h.via === 'sms' ? 'message' : 'scan'}
                size={16}
                className="shrink-0 text-[var(--text-3)]"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium truncate">{h.product || h.serial || (lang === 'bn' ? 'নাম নেই' : 'Unnamed')}</span>
                <span className="block text-[11.5px] text-[var(--text-3)] mt-0.5 tnum">
                  {dateShort(h.at, lang)}, {timeShort(h.at, lang)}
                </span>
              </span>
              <Chip tone={tones[h.verdict] || 'neutral'} dot={false}>{words[h.verdict] || h.verdict}</Chip>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  )
}
