import { useState, useEffect } from 'react'
import Icon from '../components/Icon'
import MobileShell, { Screen } from '../components/MobileShell'
import ProductShot from '../components/ProductShot'
import VerdictCard from '../components/VerdictCard'
import { Chip, EmptyWeave, AlertItem, Tabs, Timeline } from '../components/ui'
import { DemoCodes } from '../components/chrome'
import { useDemo } from '../state/demo'
import { makeT } from '../lib/copy'
import { productById } from '../lib/verify'
import { num } from '../lib/format'
import seed from '../data/seed.json'

const DIST_ID = 'D01'

export default function Distributor() {
  const { lang, setLang } = useDemo()
  useEffect(() => { if (lang === null) setLang('bn') }, [lang, setLang])
  const L = lang || 'bn'
  const t = makeT(L)
  const [tab, setTab] = useState('home')

  const tabs = t('distTabs').map((label, i) => ({
    id: ['home', 'in', 'out', 'stock', 'shipments'][i],
    icon: ['home', 'download', 'upload', 'box', 'truck'][i],
    label,
  }))

  return (
    <MobileShell role="distributor" tabs={tabs} tab={tab} onTab={setTab} sidePanel={<DemoCodes lang="en" />}>
      {tab === 'home' && <Home t={t} lang={L} setTab={setTab} />}
      {tab === 'in' && <ScanIn t={t} lang={L} />}
      {tab === 'out' && <ScanOut t={t} lang={L} />}
      {tab === 'stock' && <Stock t={t} lang={L} />}
      {tab === 'shipments' && <Shipments t={t} lang={L} />}
    </MobileShell>
  )
}

/* ---------------------------------------------------------------- home */

function Home({ t, lang, setTab }) {
  const dist = seed.distributors.find((d) => d.id === DIST_ID)
  const today = seed.shipments.filter((s) => s.date === '1 Dec')

  return (
    <Screen pad={false}>
      <div className="px-5 pt-4 pb-5">
        <div
          className="rounded-[16px] border p-4 flex items-center justify-between gap-3"
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: 'var(--border)',
            backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
            boxShadow: 'var(--sh-sm)',
          }}
        >
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand)] mb-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--brand)' }} />
              {lang === 'bn' ? 'সক্রিয় হাব' : 'Active hub'}
            </span>
            <h1 className={`font-bold tracking-[-0.022em] leading-tight ${lang === 'bn' ? 'font-bn text-[22px]' : 'text-[20px]'}`} lang={lang}>
              {lang === 'bn' ? 'পদ্মা ডিস্ট্রিবিউশন' : dist.name}
            </h1>
            <p className="text-[12.5px] text-[var(--text-2)] mt-0.5">{dist.area}</p>
          </div>
          <img src="/flow/distributor-cut.webp" alt="" aria-hidden="true" className="h-16 w-auto object-contain shrink-0 select-none" />
        </div>

        <dl className="panel grid grid-cols-3 divide-x divide-[var(--border)] mt-3.5 rounded-[16px]">
          <Fig v={num(23, lang)} k={t('cartonsIn')} lang={lang} />
          <Fig v={num(18, lang)} k={t('cartonsOut')} lang={lang} />
          <Fig v={num(5, lang)} k={t('pending')} tone="var(--warn)" lang={lang} />
        </dl>

        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <button onClick={() => setTab('in')} className="btn btn-primary h-[50px] justify-center rounded-[12px]">
            <Icon name="download" size={17} /><span className={lang === 'bn' ? 'font-bn font-semibold' : ''}>{t('scanIn')}</span>
          </button>
          <button onClick={() => setTab('out')} className="btn h-[50px] justify-center rounded-[12px]">
            <Icon name="upload" size={17} /><span className={lang === 'bn' ? 'font-bn font-semibold' : ''}>{t('scanOut')}</span>
          </button>
        </div>
      </div>

      {/* The clone alert a distributor cares about: proof it passed cleanly. */}
      <section className="warp-t" style={{ background: 'var(--surface)' }}>
        <div className="px-5 py-3.5 rule-b">
          <h2 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
            {lang === 'bn' ? 'সতর্কতা' : 'Alerts'}
          </h2>
        </div>
        <div className="px-5 py-4">
          <AlertItem
            severity="High"
            icon="alert"
            title={lang === 'bn' ? 'আপনার চালানের একটি ইউনিট সিলেটে দুবার দাবি হয়েছে' : 'A unit from your shipment was claimed twice in Sylhet'}
            detail="VFA-HB2611A-000042"
            time="1 Dec"
          />
          <div className="panel mt-3 px-4 py-4">
            <p className="t-label mb-3">{lang === 'bn' ? 'আপনার হাতে যা ঘটেছে' : 'What happened on your leg'}</p>
            <Timeline
              items={[
                { label: lang === 'bn' ? 'ব্র্যান্ড থেকে গৃহীত, সিল অক্ষত' : 'Received from the brand, seals intact', meta: '26 Nov' },
                { label: lang === 'bn' ? 'রূপকথা কসমেটিকসে পাঠানো' : 'Sent to Rupkotha Cosmetics', meta: '27 Nov' },
                { label: lang === 'bn' ? 'সিলেটে দ্বিতীয় দাবি, আপনার রুটের বাইরে' : 'Second claim in Sylhet, outside your route', meta: '1 Dec', tone: 'bad' },
              ]}
            />
            <p className="text-[12.5px] text-[var(--text-2)] mt-3.5 leading-relaxed">
              {lang === 'bn'
                ? 'এই রেকর্ড দেখায় পণ্যটি আপনার হাত দিয়ে ঠিকভাবেই গেছে। নকলটি সরবরাহ শৃঙ্খলের বাইরে ঢুকেছে।'
                : 'This record shows the unit passed through you cleanly. The copy entered the chain somewhere else, which is exactly what a distributor needs to be able to prove.'}
            </p>
          </div>
        </div>
      </section>
    </Screen>
  )
}

function Fig({ v, k, tone, lang }) {
  return (
    <div className="px-3 py-3">
      <dd className="tnum text-[22px] font-semibold leading-none" style={tone ? { color: tone } : undefined}>{v}</dd>
      <dt className={`t-label mt-1.5 !text-[9.5px] ${lang === 'bn' ? 'font-bn !text-[11.5px] !tracking-normal !normal-case' : ''}`}>{k}</dt>
    </div>
  )
}

/* ------------------------------------------------------------- scan in */

const INBOUND = [
  { batchId: 'HB-2611A', productId: 'P01', expected: 2000, scanned: 2000, from: 'Seoul Glow Imports BD', note: 'SH-4410' },
  { batchId: 'AD-2609A', productId: 'P04', expected: 1100, scanned: 1000, from: 'Aurora Derma Bangladesh', note: 'SH-4413' },
]

function ScanIn({ t, lang }) {
  const [picked, setPicked] = useState(null)
  const [confirmed, setConfirmed] = useState({})

  return (
    <Screen title={t('scanIn')} bnTitle={lang === 'en' ? 'কার্টন গ্রহণ' : null}>
      <div
        className="rounded-[18px] border px-5 py-5 flex flex-col items-center"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: 'var(--border)',
          backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      >
        <img src="/flow/distributor-cut.webp" alt="" aria-hidden="true" className="h-20 w-auto object-contain select-none" />
        <p className={`mt-2.5 text-center font-medium ${lang === 'bn' ? 'font-bn text-[15px]' : 'text-[13.5px]'} text-[var(--text)]`} lang={lang}>
          {lang === 'bn' ? 'ব্র্যান্ডের কার্টন স্ক্যান করুন' : 'Scan a carton from the brand'}
        </p>
        <p className="text-[11.5px] text-[var(--text-3)] mt-0.5">{lang === 'bn' ? 'আগমন যাচাই ও মিল পরীক্ষা' : 'Verify inbound cartons'}</p>
      </div>

      <p className={`t-label mt-5 mb-2.5 ${lang === 'bn' ? 'font-bn !text-[12.5px] !tracking-normal !normal-case' : ''}`}>
        {lang === 'bn' ? 'আগত চালান নির্বাচন করুন' : 'Select inbound dispatch'}
      </p>
      <ul className="space-y-2.5">
        {INBOUND.map((b) => {
          const active = picked?.batchId === b.batchId
          const ok = b.scanned === b.expected
          const isConf = confirmed[b.batchId]
          return (
            <li key={b.batchId}>
              <button
                onClick={() => setPicked(b)}
                className="w-full card p-3.5 flex items-center gap-3 text-left transition-all hover:border-[var(--border-strong)]"
                style={active ? { borderColor: 'var(--brand)', background: 'var(--brand-tint)' } : undefined}
              >
                <span
                  className="h-9 w-9 rounded-[10px] grid place-items-center shrink-0"
                  style={{
                    background: isConf || ok ? 'var(--brand-tint)' : 'var(--warn-tint)',
                    color: isConf || ok ? 'var(--brand)' : 'var(--warn)',
                  }}
                >
                  <Icon name={isConf ? 'check' : ok ? 'box' : 'alert'} size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="t-serial text-[13px] font-semibold">{b.batchId}</span>
                    <span className="t-mono text-[11px] text-[var(--text-3)]">· {b.note}</span>
                  </span>
                  <span className="block text-[12px] text-[var(--text-2)] truncate mt-0.5">{b.from}</span>
                </span>
                <span className="text-right shrink-0">
                  <span className="tnum text-[14px] font-semibold block">{num(b.scanned, lang)}</span>
                  <span className="text-[10.5px] text-[var(--text-3)]">/ {num(b.expected, lang)}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {picked && (
        <div className="mt-5">
          {picked.scanned === picked.expected ? (
            <VerdictCard
              verdict="registered"
              compact
              headline={`${t('matchedNote')}: ${picked.batchId}`}
              body={lang === 'bn' ? `${num(picked.scanned, lang)} ইউনিট, চালানের সঙ্গে মিলেছে।` : `${picked.scanned.toLocaleString('en-IN')} units, exactly as the dispatch note says.`}
              facts={[
                { label: lang === 'bn' ? 'প্রেরক' : 'From', value: picked.from },
                { label: lang === 'bn' ? 'চালান' : 'Dispatch note', value: picked.note, mono: true },
                { label: lang === 'bn' ? 'প্রত্যাশিত' : 'Expected', value: num(picked.expected, lang) },
                { label: lang === 'bn' ? 'স্ক্যান' : 'Scanned', value: num(picked.scanned, lang) },
              ]}
              actions={
                confirmed[picked.batchId] ? (
                  <div className="w-full py-2 text-center text-[13.5px] font-semibold flex items-center justify-center gap-2" style={{ color: 'var(--brand)' }}>
                    <Icon name="check" size={16} />
                    {lang === 'bn' ? 'গ্রহণ নিশ্চিত হয়েছে' : 'Receipt confirmed'}
                  </div>
                ) : (
                  <button
                    className="btn btn-primary w-full"
                    onClick={() => setConfirmed((c) => ({ ...c, [picked.batchId]: true }))}
                  >
                    {lang === 'bn' ? 'গ্রহণ নিশ্চিত করুন' : 'Confirm receipt'}
                  </button>
                )
              }
            />
          ) : (
            <VerdictCard
              verdict="early"
              compact
              headline={`${t('mismatchNote')}: ${picked.batchId}`}
              body={lang === 'bn'
                ? `চালানে ${num(picked.expected, lang)} থাকার কথা, পাওয়া গেছে ${num(picked.scanned, lang)}।`
                : `The note says ${picked.expected.toLocaleString('en-IN')}, the scan found ${picked.scanned.toLocaleString('en-IN')}.`}
              facts={[
                { label: lang === 'bn' ? 'প্রেরক' : 'From', value: picked.from },
                { label: lang === 'bn' ? 'চালান' : 'Dispatch note', value: picked.note, mono: true },
                { label: lang === 'bn' ? 'ঘাটতি' : 'Short by', value: num(picked.expected - picked.scanned, lang), tone: 'var(--danger)' },
              ]}
              steps={{
                title: lang === 'bn' ? 'এখন কী করবেন' : 'What to do now',
                items: lang === 'bn'
                  ? ['কার্টন আবার গুনুন।', 'ব্র্যান্ডকে গরমিল জানান।', 'মিল না হওয়া পর্যন্ত পাঠাবেন না।']
                  : ['Count the cartons again.', 'Report the gap to the brand before signing.', 'Do not send the batch on until it reconciles.'],
              }}
            />
          )}
        </div>
      )}
    </Screen>
  )
}

/* ------------------------------------------------------------ scan out */

function ScanOut({ t, lang }) {
  const [shop, setShop] = useState('')
  const [cartons, setCartons] = useState(0)
  const [sent, setSent] = useState(null)

  const shops = seed.shops.filter((s) => s.district === 'Dhaka')

  if (sent) {
    return (
      <Screen title={t('scanOut')}>
        <VerdictCard
          verdict="registered"
          compact
          headline={`${t('sentTo')} ${sent.shopName}`}
          facts={[
            { label: t('deliveryNote'), value: sent.note, mono: true },
            { label: lang === 'bn' ? 'কার্টন' : 'Cartons', value: num(sent.cartons, lang) },
            { label: lang === 'bn' ? 'ইউনিট' : 'Units', value: num(sent.cartons * 80, lang) },
          ]}
          actions={<button className="btn w-full" onClick={() => { setSent(null); setCartons(0); setShop('') }}>
            {lang === 'bn' ? 'আরেকটি চালান' : 'Another delivery'}
          </button>}
        />
        <p className="mt-4 text-[12.5px] text-[var(--text-3)] leading-relaxed">
          {lang === 'bn'
            ? 'দোকান গ্রহণ নিশ্চিত করলেই কোডগুলো সক্রিয় হবে।'
            : 'The codes become claimable only once the shop confirms receipt in its own app.'}
        </p>
      </Screen>
    )
  }

  return (
    <Screen title={t('scanOut')} bnTitle={lang === 'en' ? 'কার্টন প্রেরণ' : null}>
      <label htmlFor="shop" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>{t('pickShop')}</label>
      <select id="shop" value={shop} onChange={(e) => setShop(e.target.value)} className="field">
        <option value="">{lang === 'bn' ? 'নির্বাচন করুন' : 'Choose a shop'}</option>
        {shops.map((s) => <option key={s.id} value={s.id}>{s.name}, {s.area}</option>)}
      </select>

      <div className="panel mt-5 px-4 py-6 flex flex-col items-center">
        <p className="t-label mb-2">{lang === 'bn' ? 'কার্টন স্ক্যান' : 'Cartons scanned'}</p>
        <p className="tnum text-[48px] font-semibold leading-none tracking-[-0.03em]">{num(cartons, lang)}</p>
        <span className="mt-2.5 inline-flex items-center rounded-full bg-[var(--surface-2)] border border-[var(--border)] px-3 py-0.5 text-[12px] font-medium text-[var(--text-2)] tnum">
          = {num(cartons * 80, lang)} {lang === 'bn' ? 'ইউনিট' : 'units'}
        </span>
        <div className="flex items-center gap-3 mt-5">
          <button
            onClick={() => setCartons((c) => Math.max(0, c - 1))}
            className="h-10 w-10 rounded-full border border-[var(--border-strong)] bg-white grid place-items-center hover:bg-[var(--surface-3)] transition-colors"
            aria-label="One fewer carton"
          >
            <Icon name="minus" size={16} />
          </button>
          <button
            onClick={() => setCartons((c) => c + 1)}
            className="h-10 w-10 rounded-full border border-[var(--brand)] bg-[var(--brand-tint)] text-[var(--brand)] grid place-items-center hover:bg-[var(--brand-tint-2)] transition-colors"
            aria-label="One more carton"
          >
            <Icon name="plus" size={16} />
          </button>
        </div>
        <div className="flex gap-2 mt-3.5">
          {[5, 10, 20].map((step) => (
            <button
              key={step}
              onClick={() => setCartons((c) => c + step)}
              className="rounded-full px-3 py-1 text-[11.5px] font-medium border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--brand)] transition-colors tnum"
            >
              +{num(step, lang)}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => setSent({ shopName: shops.find((s) => s.id === shop)?.name, cartons, note: `DN-${4420 + cartons}` })}
        disabled={!shop || cartons === 0}
        className="btn btn-primary btn-lg w-full mt-5"
      >
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('deliveryNote')}</span>
      </button>
    </Screen>
  )
}

/* --------------------------------------------------------------- stock */

function Stock({ t, lang }) {
  const { state } = useDemo()
  const rows = state.shopStock[DIST_ID] || seed.stock[DIST_ID] || []
  return (
    <Screen title={lang === 'bn' ? 'স্টক' : 'Stock'}>
      <ul className="panel joined">
        {rows.length === 0 && <li><EmptyWeave label={lang === 'bn' ? 'স্টক নেই।' : 'No stock held.'} /></li>}
        {rows.map((r) => {
          const p = productById(r.productId)
          return (
            <li key={r.batchId} className="px-4 py-3 flex items-center gap-3">
              <ProductShot kind={p.image} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium leading-snug">{p.name}</span>
                <span className="t-serial block text-[11px] text-[var(--text-3)] mt-1">{r.batchId} · {r.expiry}</span>
              </span>
              <span className="tnum text-[17px] font-semibold shrink-0">{num(r.qty, lang)}</span>
            </li>
          )
        })}
      </ul>
    </Screen>
  )
}

/* ----------------------------------------------------------- shipments */

function Shipments({ t, lang }) {
  const [dir, setDir] = useState('all')
  const rows = seed.shipments.filter((s) => dir === 'all' || s.dir === dir)

  function nameOf(id) {
    return seed.brands.find((b) => b.id === id)?.name
      || seed.shops.find((s) => s.id === id)?.name
      || seed.distributors.find((d) => d.id === id)?.name
      || id
  }

  return (
    <Screen title={lang === 'bn' ? 'চালান' : 'Shipments'}>
      <Tabs
        value={dir}
        onChange={setDir}
        items={[
          { value: 'all', label: lang === 'bn' ? 'সব' : 'All', count: seed.shipments.length },
          { value: 'in', label: lang === 'bn' ? 'গৃহীত' : 'In' },
          { value: 'out', label: lang === 'bn' ? 'প্রেরিত' : 'Out' },
        ]}
      />
      <ul className="panel joined mt-4">
        {rows.map((s) => (
          <li key={s.id} className="px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-7 w-7 rounded-[8px] grid place-items-center shrink-0"
                style={{
                  background: s.dir === 'in' ? 'var(--brand-tint)' : 'var(--blue-tint)',
                  color: s.dir === 'in' ? 'var(--brand)' : 'var(--blue)',
                }}
              >
                <Icon name={s.dir === 'in' ? 'download' : 'upload'} size={14} />
              </span>
              <span className="t-serial text-[12.5px] font-medium">{s.id}</span>
              <span className="ml-auto shrink-0"><Chip dot={false}>{s.status}</Chip></span>
            </div>
            <p className="text-[13px] mt-2 leading-snug">
              {s.dir === 'in' ? nameOf(s.from) : nameOf(s.to)}
            </p>
            <p className="text-[11.5px] text-[var(--text-3)] mt-1 tnum">
              {s.batchId} · {num(s.cartons, lang)} {lang === 'bn' ? 'কার্টন' : 'cartons'} · {num(s.units, lang)} {lang === 'bn' ? 'ইউনিট' : 'units'} · {s.date}
            </p>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
