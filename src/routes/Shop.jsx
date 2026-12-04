import { useState, useEffect } from 'react'
import Icon from '../components/Icon'
import MobileShell, { Screen } from '../components/MobileShell'
import ProductShot from '../components/ProductShot'
import VerdictCard from '../components/VerdictCard'
import { Chip, EmptyWeave, AlertItem, ThreadBar, Tabs } from '../components/ui'
import { DemoCodes } from '../components/chrome'
import { useDemo } from '../state/demo'
import { makeT } from '../lib/copy'
import { evaluate, productById, batchById, VERDICT, codeBySerial } from '../lib/verify'
import { num, expiryTone, dateShort } from '../lib/format'
import seed from '../data/seed.json'

const SHOP_ID = 'S01'

export default function Shop() {
  const { lang, setLang, state } = useDemo()
  useEffect(() => { if (lang === null) setLang('bn') }, [lang, setLang])
  const L = lang || 'bn'
  const t = makeT(L)
  const [tab, setTab] = useState('home')

  const alerts = buildAlerts(state, L)
  const tabs = t('shopTabs').map((label, i) => ({
    id: ['home', 'receive', 'stock', 'alerts', 'profile'][i],
    icon: ['home', 'download', 'box', 'alert', 'user'][i],
    label,
    badge: i === 3 && alerts.length > 0,
  }))

  return (
    <MobileShell role="shop" tabs={tabs} tab={tab} onTab={setTab} sidePanel={<DemoCodes lang="en" />}>
      {tab === 'home' && <Home t={t} lang={L} alerts={alerts} setTab={setTab} />}
      {tab === 'receive' && <Receive t={t} lang={L} setTab={setTab} />}
      {tab === 'stock' && <Stock t={t} lang={L} />}
      {tab === 'alerts' && <Alerts t={t} lang={L} alerts={alerts} />}
      {tab === 'profile' && <Profile t={t} lang={L} />}
    </MobileShell>
  )
}

function buildAlerts(state, lang) {
  const out = []
  for (const r of state.recalls) {
    const p = productById(r.productId)
    const held = (state.shopStock[SHOP_ID] || []).find((s) => s.batchId === r.batchId)
    out.push({
      severity: 'High',
      icon: 'recall',
      title: lang === 'bn' ? `রিকল: ${p?.name}` : `Recall: ${p?.name}`,
      detail: lang === 'bn'
        ? `ব্যাচ ${r.batchId}, ${held ? `${num(held.qty, lang)}টি ইউনিট শেলফ থেকে সরান` : 'শেলফ পরীক্ষা করুন'}`
        : `Batch ${r.batchId}, ${held ? `remove ${held.qty} units from the shelf` : 'check your shelf'}`,
      time: r.date,
    })
  }
  for (const b of state.bans.filter((x) => x.published)) {
    out.push({
      severity: 'High',
      icon: 'ban',
      title: lang === 'bn' ? `নিষিদ্ধ: ${b.name}` : `Banned: ${b.name}`,
      detail: lang === 'bn' ? `${b.authority}, ${b.date}. বিক্রি বন্ধ করুন।` : `${b.authority}, ${b.date}. Stop selling it.`,
      time: lang === 'bn' ? 'এখন' : 'now',
    })
  }
  const expiring = (state.shopStock[SHOP_ID] || []).filter((s) => expiryTone(s.expiry) !== 'ok')
  if (expiring.length) {
    out.push({
      severity: 'Medium',
      icon: 'clock',
      title: lang === 'bn' ? `মেয়াদ শেষ হচ্ছে: ${num(expiring.length, lang)}টি পণ্য` : `Expiring soon: ${expiring.length} products`,
      detail: expiring.map((e) => productById(e.productId)?.name).filter(Boolean).join(', '),
      time: lang === 'bn' ? 'আজ' : 'today',
    })
  }
  return out
}

/* ---------------------------------------------------------------- home */

function Home({ t, lang, alerts, setTab }) {
  const { state } = useDemo()
  const shop = seed.shops.find((s) => s.id === SHOP_ID)
  const [counter, setCounter] = useState(false)

  if (counter) return <CounterMode t={t} lang={lang} onBack={() => setCounter(false)} />

  return (
    <Screen pad={false}>
      {/* Badge: the shop's standing, with storefront artwork */}
      <div className="px-5 pt-4 pb-5">
        <div className="rounded-[18px] border overflow-hidden bg-[var(--surface)]" style={{ borderColor: 'var(--border)', boxShadow: 'var(--sh-sm)' }}>
          <div
            className="px-4 py-4 flex items-center justify-between gap-3"
            style={{
              backgroundColor: '#FFFFFF',
              backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="h-10 w-10 rounded-full grid place-items-center shrink-0" style={{ background: 'var(--brand)', color: '#fff' }}>
                <Icon name="check" size={20} strokeWidth={2.5} />
              </span>
              <div className="min-w-0">
                <p className={`font-bold leading-tight truncate ${lang === 'bn' ? 'font-bn text-[18px]' : 'text-[16px]'}`} lang={lang}>{shop.name}</p>
                <p className={`mt-0.5 font-semibold ${lang === 'bn' ? 'font-bn text-[13.5px]' : 'text-[12.5px]'}`} style={{ color: 'var(--brand)' }} lang={lang}>
                  {t('verifiedSeller')}
                </p>
              </div>
            </div>
            <img src="/how/2.webp" alt="" aria-hidden="true" className="h-14 w-auto object-contain shrink-0 select-none" />
          </div>
          <dl className="grid grid-cols-2 divide-x divide-[var(--border)] border-t border-[var(--border)]">
            <div className="px-4 py-3">
              <dd className="tnum text-[22px] font-semibold leading-none">{num(240, lang)}</dd>
              <dt className={`t-label mt-1.5 ${lang === 'bn' ? 'font-bn !text-[12px] !tracking-normal !normal-case' : ''}`} lang={lang}>
                {lang === 'bn' ? 'আজ গৃহীত' : 'Received today'}
              </dt>
            </div>
            <div className="px-4 py-3">
              <dd className="tnum text-[22px] font-semibold leading-none">{num(shop.checks, lang)}</dd>
              <dt className={`t-label mt-1.5 ${lang === 'bn' ? 'font-bn !text-[12px] !tracking-normal !normal-case' : ''}`} lang={lang}>
                {lang === 'bn' ? 'ক্রেতার যাচাই' : 'Buyer checks here'}
              </dt>
            </div>
          </dl>
        </div>

        <button onClick={() => setCounter(true)} className="btn btn-primary btn-lg w-full mt-4 justify-between rounded-[14px]">
          <span className={lang === 'bn' ? 'font-bn font-semibold' : ''}>{t('helpBuyer')}</span>
          <Icon name="arrowRight" size={17} />
        </button>
      </div>

      <section className="warp-t" style={{ background: 'var(--surface)' }}>
        <div className="px-5 py-3.5 rule-b flex items-center justify-between">
          <h2 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
            {lang === 'bn' ? 'সর্বশেষ সতর্কতা' : 'Latest alerts'}
          </h2>
          <button onClick={() => setTab('alerts')} className="text-[12px] text-[var(--text-2)] underline">
            {lang === 'bn' ? 'সব দেখুন' : 'See all'}
          </button>
        </div>
        <ul className="joined">
          {alerts.slice(0, 2).map((a, i) => <li key={i}><AlertItem {...a} onClick={() => setTab('alerts')} /></li>)}
          {alerts.length === 0 && <li><EmptyWeave label={lang === 'bn' ? 'কোনো সতর্কতা নেই।' : 'No alerts right now.'} /></li>}
        </ul>
      </section>

      {/* What is actually on the shelf, without leaving the home screen. */}
      <section className="warp-t" style={{ background: 'var(--bg)' }}>
        <div className="px-5 py-3.5 flex items-center justify-between">
          <h2 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
            {lang === 'bn' ? 'শেলফে আছে' : 'On the shelf'}
          </h2>
          <button onClick={() => setTab('stock')} className="text-[12px] text-[var(--text-2)] underline">
            {lang === 'bn' ? 'সব দেখুন' : 'See all'}
          </button>
        </div>
        <ul className="panel joined mx-5 mb-6">
          {(state.shopStock[SHOP_ID] || []).slice(0, 3).map((r) => {
            const p = productById(r.productId)
            const tone = expiryTone(r.expiry)
            const recalled = state.recalls.some((x) => x.batchId === r.batchId)
            return (
              <li key={r.batchId} className="px-4 py-3 flex items-center gap-3">
                <ProductShot kind={p.image} size={34} banned={recalled} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium truncate">{p.name}</span>
                  <span className="t-serial block text-[11px] text-[var(--text-3)] mt-0.5">{r.batchId}</span>
                </span>
                <span className="text-right shrink-0">
                  <span className="tnum text-[16px] font-semibold block leading-none"
                    style={recalled ? { color: 'var(--danger)' } : undefined}>{num(r.qty, lang)}</span>
                  <span className="t-label !text-[9px] mt-1 block"
                    style={tone === 'soon' ? { color: 'var(--warn)' } : undefined}>
                    {recalled ? (lang === 'bn' ? 'সরান' : 'remove') : tone === 'soon' ? (lang === 'bn' ? 'মেয়াদ' : 'expiring') : (lang === 'bn' ? 'ইউনিট' : 'units')}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>
    </Screen>
  )
}

function CounterMode({ t, lang, onBack }) {
  const { state, claim, recordCheck } = useDemo()
  const [serial, setSerial] = useState('')
  const [result, setResult] = useState(null)

  function check() {
    const code = codeBySerial(serial)
    const r = evaluate(state, serial, code?.secret)
    if (r.verdict === VERDICT.VERIFIED || r.verdict === VERDICT.CLAIMED) {
      claim(r.serial, { area: 'Dhanmondi', district: 'Dhaka', shopId: SHOP_ID })
    }
    recordCheck({ serial, via: 'scan', verdict: r.verdict, product: r.product?.name })
    setResult(r)
  }

  return (
    <Screen title={t('counterMode')} onBack={onBack}>
      {result ? (
        <>
          <VerdictCard
            verdict={result.verdict}
            compact
            headline={
              result.verdict === VERDICT.VERIFIED ? t('vVerified')
              : result.verdict === VERDICT.CLAIMED ? t('vClaimed')
              : result.verdict === VERDICT.RECALLED ? t('vRecalled')
              : result.verdict === VERDICT.BANNED ? t('vBanned')
              : result.verdict === VERDICT.EARLY ? t('vEarly')
              : t('vCannot')
            }
            facts={result.product ? [{ label: t('batch'), value: result.batch?.id, mono: true }] : []}
          />
          <button onClick={() => { setResult(null); setSerial('') }} className="btn w-full mt-4">
            {lang === 'bn' ? 'পরের গ্রাহক' : 'Next customer'}
          </button>
        </>
      ) : (
        <>
          {/* The large QR a buyer scans from across the counter. */}
          <div className="panel px-5 py-6 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-tint)] px-3 py-1 text-[11px] font-semibold text-[var(--brand)] mb-4">
              <Icon name="shield" size={12} /> {lang === 'bn' ? 'দোকান কাউন্টার কোড' : 'Counter verification'}
            </span>
            <div className="rounded-[16px] border border-[var(--border)] bg-white p-4 shadow-sm">
              <QrBlock />
            </div>
            <p className={`mt-4 text-center leading-snug max-w-[26ch] ${lang === 'bn' ? 'font-bn text-[15px]' : 'text-[13.5px]'} text-[var(--text-2)]`}>
              {lang === 'bn' ? 'গ্রাহক এই কোড স্ক্যান করে নিজেই যাচাই করতে পারেন' : 'A buyer can scan this and check the product themselves'}
            </p>
          </div>

          <div className="mt-5">
            <label htmlFor="cserial" className={`t-label block mb-2 ${lang === 'bn' ? 'font-bn !text-[13px] !tracking-normal !normal-case' : ''}`}>
              {t('verifyForCustomer')}
            </label>
            <div className="flex gap-2">
              <input id="cserial" value={serial} onChange={(e) => setSerial(e.target.value)} placeholder="VFA-HB2611A-000101" className="field t-serial flex-1 min-w-0" spellCheck="false" />
              <button onClick={check} disabled={!serial.trim()} className="btn btn-primary h-[42px] px-4 shrink-0 rounded-[8px]">
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {seed.demoCodes.slice(0, 3).map((c) => (
                <button
                  key={c.serial}
                  onClick={() => setSerial(c.serial)}
                  className="t-serial text-[11px] px-3 py-1 rounded-full border border-[var(--border)] bg-white hover:border-[var(--brand)] transition-colors"
                >
                  {c.serial.slice(-6)}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </Screen>
  )
}

function QrBlock() {
  // A drawn QR-like block in the weave's vocabulary. Decorative, and labelled.
  const cells = []
  let s = 0x51d2c3
  for (let i = 0; i < 625; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    cells.push(s / 0xffffffff > 0.52 ? 1 : 0)
  }
  const corner = (x, y) => (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17)
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(25, 1fr)', width: 190, gap: 0 }} role="img" aria-label="Shop verification code">
      {cells.map((v, i) => {
        const x = i % 25, y = Math.floor(i / 25)
        const isCorner = corner(x, y)
        const on = isCorner
          ? (x % 25 < 7 || x > 17) && ((x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4)) || (x >= 18 && (x === 18 || x === 24 || y === 0 || y === 6 || (x >= 20 && x <= 22 && y >= 2 && y <= 4))))
          : v === 1
        return <span key={i} style={{ aspectRatio: '1', background: on ? 'var(--text)' : 'transparent' }} />
      })}
    </div>
  )
}

/* ------------------------------------------------------------- receive */

const INCOMING = [
  { productId: 'P01', batchId: 'HB-2611A', qty: 120, expiry: 'Nov 2028' },
  { productId: 'P02', batchId: 'HB-2611B', qty: 80, expiry: 'Nov 2028' },
  { productId: 'P05', batchId: 'NF-2612A', qty: 40, expiry: 'Dec 2028' },
]

function Receive({ t, lang, setTab }) {
  const { receiveStock } = useDemo()
  const [scanned, setScanned] = useState([])
  const [done, setDone] = useState(null)

  const total = scanned.reduce((a, l) => a + l.qty, 0)

  if (done) {
    return (
      <Screen title={t('receiveStock')}>
        <VerdictCard
          verdict="registered"
          compact
          headline={t('receiptConfirmed')}
          body={lang === 'bn' ? `${num(done, lang)}${t('codesActive')}` : `${done} ${t('codesActive')}`}
          facts={[{ label: lang === 'bn' ? 'দোকান' : 'Shop', value: 'Rupkotha Cosmetics' }]}
          actions={
            <>
              <button className="btn btn-primary flex-1" onClick={() => setTab('stock')}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{lang === 'bn' ? 'স্টক দেখুন' : 'View stock'}</span>
              </button>
              <button className="btn flex-1" onClick={() => { setDone(null); setScanned([]) }}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{lang === 'bn' ? 'আরও গ্রহণ' : 'Receive more'}</span>
              </button>
            </>
          }
        />
        <p className="mt-4 text-[12.5px] text-[var(--text-3)] leading-relaxed">
          {lang === 'bn'
            ? 'এই কোডগুলো এখন সক্রিয়। গ্রাহক স্ক্যান করলে যাচাই হবে। গ্রহণ না করলে কোড নিষ্ক্রিয় থাকত।'
            : 'Those codes are now claimable. Until a shop receives them, a claim returns Claimed before activation, which is how units that bypass the supply chain are caught.'}
        </p>
      </Screen>
    )
  }

  return (
    <Screen title={t('receiveStock')} bnTitle={lang === 'en' ? 'পণ্য গ্রহণ' : null}>
      <div
        className="rounded-[16px] border px-5 py-5 flex flex-col items-center"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: 'var(--border)',
          backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      >
        <img src="/how/2.webp" alt="" aria-hidden="true" className="h-20 w-auto object-contain select-none" />
        <p className={`mt-2.5 text-center font-medium ${lang === 'bn' ? 'font-bn text-[15px]' : 'text-[13.5px]'} text-[var(--text)]`} lang={lang}>
          {lang === 'bn' ? 'কার্টন বা ইউনিটের QR স্ক্যান করুন' : 'Scan the carton or unit QR'}
        </p>
        <p className="text-[11.5px] text-[var(--text-3)] mt-0.5">{lang === 'bn' ? 'পণ্য গ্রহণ করলে কোড সক্রিয় হবে' : 'Codes activate on arrival'}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {INCOMING.map((l) => {
          const added = scanned.some((s) => s.batchId === l.batchId)
          return (
            <button
              key={l.batchId}
              onClick={() => setScanned((s) => added ? s.filter((x) => x.batchId !== l.batchId) : [...s, l])}
              className="btn btn-sm"
              style={added ? { background: 'var(--brand-tint)', borderColor: 'var(--brand)', color: 'var(--brand)' } : undefined}
            >
              <Icon name={added ? 'check' : 'plus'} size={13} />
              <span className="t-serial text-[11.5px]">{l.batchId}</span>
            </button>
          )
        })}
      </div>

      <div className="panel mt-5">
        <div className="px-4 h-9 flex items-center justify-between warp-b" style={{ background: 'var(--surface-2)' }}>
          <h3 className="t-label !text-[var(--text-2)]">{lang === 'bn' ? 'স্ক্যান করা হয়েছে' : 'Scanned'}</h3>
          <span className="tnum text-[11.5px] text-[var(--text-3)]">{num(total, lang)}</span>
        </div>
        {scanned.length === 0 ? (
          <EmptyWeave label={lang === 'bn' ? 'এখনো কিছু স্ক্যান করা হয়নি।' : 'Nothing scanned yet.'} />
        ) : (
          <ul className="joined">
            {scanned.map((l) => {
              const p = productById(l.productId)
              return (
                <li key={l.batchId} className="px-4 py-3 flex items-center gap-3">
                  <ProductShot kind={p.image} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium truncate">{p.name}</span>
                    <span className="t-serial block text-[11px] text-[var(--text-3)] mt-0.5">{l.batchId}</span>
                  </span>
                  <span className="tnum text-[14px] font-semibold shrink-0">{num(l.qty, lang)}</span>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <button
        onClick={() => { receiveStock(SHOP_ID, scanned); setDone(total) }}
        disabled={scanned.length === 0}
        className="btn btn-primary btn-lg w-full mt-5"
      >
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('confirmReceipt')}</span>
      </button>
    </Screen>
  )
}

/* --------------------------------------------------------------- stock */

function Stock({ t, lang }) {
  const { state } = useDemo()
  const [filter, setFilter] = useState('all')
  const rows = state.shopStock[SHOP_ID] || []
  const shown = rows.filter((r) => filter === 'all' || expiryTone(r.expiry) === filter)
  const expiring = rows.filter((r) => expiryTone(r.expiry) !== 'ok')

  return (
    <Screen title={lang === 'bn' ? 'স্টক' : 'Stock'}>
      {expiring.length > 0 && (
        <div
          className={`mb-4 rounded-[12px] px-4 py-3 flex items-center gap-2.5 ${lang === 'bn' ? 'font-bn text-[14.5px]' : 'text-[13px]'}`}
          style={{ background: 'var(--warn-tint)', color: 'var(--warn)', border: '1px solid #ead4b0' }}
        >
          <Icon name="clock" size={16} className="shrink-0" />
          <span>{t('expiringSoon')}: <strong>{num(expiring.length, lang)}</strong></span>
        </div>
      )}

      <Tabs
        value={filter}
        onChange={setFilter}
        items={[
          { value: 'all', label: lang === 'bn' ? 'সব' : 'All', count: rows.length },
          { value: 'ok', label: lang === 'bn' ? 'ঠিক আছে' : 'In date' },
          { value: 'soon', label: lang === 'bn' ? 'মেয়াদ ঘনিয়ে' : 'Expiring' },
          { value: 'expired', label: lang === 'bn' ? 'শেষ' : 'Expired' },
        ]}
      />

      <ul className="panel joined mt-4">
        {shown.length === 0 && <li><EmptyWeave label={lang === 'bn' ? 'এই ফিল্টারে কিছু নেই।' : 'Nothing under this filter.'} /></li>}
        {shown.map((r) => {
          const p = productById(r.productId)
          const tone = expiryTone(r.expiry)
          const recalled = state.recalls.some((x) => x.batchId === r.batchId)
          return (
            <li key={r.batchId} className="px-4 py-3 flex items-center gap-3">
              <ProductShot kind={p.image} size={38} banned={recalled} />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium leading-snug">{p.name}</span>
                <span className="t-serial block text-[11px] text-[var(--text-3)] mt-1">{r.batchId}</span>
                <span className="mt-1.5 block">
                  <Chip tone={tone === 'ok' ? 'ok' : tone === 'soon' ? 'warn' : 'bad'} dot={false}>
                    {tone === 'ok' ? r.expiry : tone === 'soon' ? `${t('sExpiring')} ${r.expiry}` : t('sExpired')}
                  </Chip>
                </span>
              </span>
              <span className="text-right shrink-0">
                <span className="tnum text-[18px] font-semibold block leading-none">{num(r.qty, lang)}</span>
                <span className="t-label !text-[9.5px] mt-1 block">{lang === 'bn' ? 'ইউনিট' : 'units'}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </Screen>
  )
}

/* -------------------------------------------------------------- alerts */

function Alerts({ t, lang, alerts }) {
  return (
    <Screen title={lang === 'bn' ? 'সতর্কতা' : 'Alerts'}>
      {alerts.length === 0 ? (
        <EmptyWeave
          label={lang === 'bn' ? 'কোনো সতর্কতা নেই।' : 'No alerts right now.'}
          hint={lang === 'bn' ? 'নিষেধাজ্ঞা বা রিকল হলে এখানে সঙ্গে সঙ্গে দেখবেন।' : 'A ban or recall published by DGDA appears here at once.'}
        />
      ) : (
        <ul className="panel joined">
          {alerts.map((a, i) => <li key={i}><AlertItem {...a} /></li>)}
        </ul>
      )}
      <p className="mt-4 text-[12.5px] text-[var(--text-3)] leading-relaxed">
        {lang === 'bn'
          ? 'DGDA নিষেধাজ্ঞা প্রকাশ করলে তা এক ঘণ্টার মধ্যে প্রতিটি দোকানে পৌঁছায়।'
          : 'When DGDA publishes a ban it reaches every shop within the hour. Try story C from the portal page.'}
      </p>
    </Screen>
  )
}

/* ------------------------------------------------------------- profile */

function Profile({ t, lang }) {
  const shop = seed.shops.find((s) => s.id === SHOP_ID)
  const { state } = useDemo()
  const stock = state.shopStock[SHOP_ID] || []
  const scanned = stock.length
  const total = seed.products.filter((p) => p.coded).length

  return (
    <Screen title={lang === 'bn' ? 'প্রোফাইল' : 'Profile'}>
      <div className="panel">
        <div className="px-4 py-4 rule-b">
          <h2 className="text-[17px] font-semibold">{shop.name}</h2>
          <p className="text-[12.5px] text-[var(--text-3)] mt-1">{shop.area}, {shop.district}</p>
          <div className="mt-2.5"><Chip tone="ok">{t('sVerified')}</Chip></div>
        </div>
        <dl className="joined">
          <RowKV k={lang === 'bn' ? 'ক্রেতার যাচাই' : 'Buyer checks here'} v={num(shop.checks, lang)} />
          <RowKV k={lang === 'bn' ? 'অভিযোগ' : 'Complaints'} v={num(0, lang)} />
          <RowKV k={lang === 'bn' ? 'যোগদান' : 'Joined'} v="Mar 2026" />
        </dl>
      </div>

      <div className="panel mt-5">
        <div className="px-4 h-9 flex items-center warp-b" style={{ background: 'var(--surface-2)' }}>
          <h3 className={`t-label !text-[var(--text-2)] ${lang === 'bn' ? 'font-bn !text-[12.5px] !tracking-normal !normal-case' : ''}`}>{t('keepBadge')}</h3>
        </div>
        <div className="px-4 py-4">
          <ThreadBar value={scanned} max={total} tone={scanned >= total ? 'ok' : 'warn'} label={lang === 'bn' ? 'স্ক্যান করা পণ্য' : 'Products scanned in'} />
          <p className="text-[12.5px] text-[var(--text-3)] mt-3 leading-relaxed">
            {lang === 'bn'
              ? 'প্রতিটি কোডেড পণ্য গ্রহণের সময় স্ক্যান করলে ব্যাজ থাকে। না করলে পর্যালোচনায় যাবে।'
              : 'Scan every coded product in on receipt and the badge stays. Skip it and the shop moves to review.'}
          </p>
        </div>
      </div>
    </Screen>
  )
}

function RowKV({ k, v }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-2.5">
      <dt className="t-label !tracking-[0.1em]">{k}</dt>
      <dd className="tnum text-[13.5px] font-medium">{v}</dd>
    </div>
  )
}
