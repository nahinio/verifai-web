import { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from 'react'
import seed from '../data/seed.json'

const KEY = 'verifai.demo.v1'
const LANG_KEY = 'verifai.lang.v1'

/* ---------- hash chain ------------------------------------------------ */
// A small, deterministic hash. Enough to demonstrate a tamper-evident chain
// in a frontend-only build, and honest about being a demo.
function hash(str) {
  let h1 = 0x811c9dc5
  let h2 = 0x01000193
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0
    h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0
  }
  return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).slice(0, 16)
}

function chainOf(entries) {
  let prev = '0000000000000000'
  return entries.map((e, i) => {
    const seq = 1000 + i
    const h = hash(`${seq}|${e.event}|${e.detail}|${e.ts}|${prev}`)
    const row = { seq, ...e, prev, hash: h }
    prev = h
    return row
  })
}

/* ---------- initial state -------------------------------------------- */
function freshState() {
  const now = Date.now()
  const codes = {}
  for (const c of seed.codes) {
    codes[c.serial] = { state: c.state, claims: c.claims.map((x) => ({ ...x })) }
  }
  const entries = seed.auditSeed.map((e, i) => ({
    ...e,
    ts: new Date(now - (seed.auditSeed.length - i) * 3.6e6).toISOString(),
    actor: 'DGDA Dhaka',
  }))
  return {
    version: 1,
    startedAt: now,
    codes,
    bans: seed.banned.map((b) => ({ ...b, published: false })),
    recalls: [{ batchId: 'NA-2609B', productId: 'P06', reason: 'Contamination in batch', date: '20 Nov 2026', regions: ['All districts'], units: 12000, shops: 11 }],
    cloneAlerts: seed.cloneAlerts.map((a) => ({ ...a, new: false })),
    harmReports: seed.harmReports.map((r) => ({ ...r })),
    batches: seed.batches.map((b) => ({ ...b })),
    labelOrders: seed.labelOrders.map((o) => ({ ...o })),
    shopStock: JSON.parse(JSON.stringify(seed.stock)),
    activity: { ...seed.activity },
    history: [],
    audit: chainOf(entries),
    tampered: false,
    pendingReceipt: [],
    toasts: [],
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return freshState()
    const parsed = JSON.parse(raw)
    if (parsed?.version !== 1) return freshState()
    return { ...freshState(), ...parsed, toasts: [] }
  } catch {
    return freshState()
  }
}

/* ---------- context --------------------------------------------------- */
const Ctx = createContext(null)

export function DemoProvider({ children }) {
  const [state, setState] = useState(load)
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem(LANG_KEY) || null } catch { return null }
  })
  const writing = useRef(false)

  // Persist, and let other portals open in other tabs see it.
  useEffect(() => {
    try {
      writing.current = true
      const { toasts, ...persist } = state
      localStorage.setItem(KEY, JSON.stringify(persist))
    } catch { /* storage unavailable: the demo still runs in memory */ }
    finally { writing.current = false }
  }, [state])

  useEffect(() => {
    function onStorage(e) {
      if (e.key === KEY && e.newValue && !writing.current) {
        try { setState((s) => ({ ...JSON.parse(e.newValue), toasts: s.toasts })) } catch { /* ignore */ }
      }
      if (e.key === LANG_KEY) setLangState(e.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setLang = useCallback((v) => {
    setLangState(v)
    try { localStorage.setItem(LANG_KEY, v) } catch { /* ignore */ }
  }, [])

  const toast = useCallback((text) => {
    const id = Math.random().toString(36).slice(2)
    setState((s) => ({ ...s, toasts: [...s.toasts, { id, text }] }))
    setTimeout(() => setState((s) => ({ ...s, toasts: s.toasts.filter((t) => t.id !== id) })), 4200)
  }, [])

  const api = useMemo(() => makeApi(setState, toast), [toast])

  const value = useMemo(
    () => ({ state, lang, setLang, toast, ...api, seed }),
    [state, lang, setLang, toast, api],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useDemo() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useDemo must be used inside DemoProvider')
  return v
}

/* ---------- actions --------------------------------------------------- */
function appendAudit(s, event, detail, actor = 'System') {
  const last = s.audit[s.audit.length - 1]
  const seq = last ? last.seq + 1 : 1000
  const ts = new Date().toISOString()
  const prev = last ? last.hash : '0000000000000000'
  return [...s.audit, { seq, event, detail, ts, actor, prev, hash: hash(`${seq}|${event}|${detail}|${ts}|${prev}`) }]
}

function makeApi(setState, toast) {
  return {
    /* Verification: the one-time claim. */
    claim(serial, { area = 'Dhanmondi', district = 'Dhaka', shopId = 'S01' } = {}) {
      let outcome = null
      setState((s) => {
        const code = s.codes[serial]
        if (!code) return s
        const at = new Date().toISOString()
        const claim = { at, district, area, shopId }
        const first = code.claims.length === 0
        const next = { ...s, codes: { ...s.codes, [serial]: { ...code, state: 'claimed', claims: [...code.claims, claim] } } }
        next.activity = { ...s.activity, totalChecks: s.activity.totalChecks + 1, claims: s.activity.claims + 1 }
        if (!first) {
          const id = `CA-${String(97 + s.cloneAlerts.filter((a) => a.id.startsWith('CA-')).length - 2).padStart(4, '0')}`
          const prior = code.claims[0]
          const alert = {
            id, serial, batchId: serialBatch(serial), brandId: 'B01', severity: 'High',
            first: { area: prior.area, district: prior.district, date: fmtShort(prior.at) },
            second: { area, district, date: fmtShort(at) },
            shops: [prior.shopId, shopId], notified: true, new: true,
          }
          next.cloneAlerts = [alert, ...s.cloneAlerts]
          next.activity = { ...next.activity, cloneAlerts: s.activity.cloneAlerts + 1 }
          next.audit = appendAudit(s, 'Clone alert raised', `${id}, serial ${serial.slice(-6)}`, 'VerifAi')
          outcome = 'clone'
        } else {
          outcome = 'first'
        }
        return next
      })
      return outcome
    },

    recordCheck(entry) {
      setState((s) => ({
        ...s,
        history: [{ ...entry, at: new Date().toISOString() }, ...s.history].slice(0, 60),
        activity: {
          ...s.activity,
          totalChecks: s.activity.totalChecks + 1,
          photoChecks: entry.via === 'photo' ? s.activity.photoChecks + 1 : s.activity.photoChecks,
          smsChecks: entry.via === 'sms' ? s.activity.smsChecks + 1 : s.activity.smsChecks,
          bannedDetected: entry.verdict === 'banned' ? s.activity.bannedDetected + 1 : s.activity.bannedDetected,
        },
      }))
    },

    /* DGDA publishes a ban: it reaches every app at once. */
    publishBan(entry) {
      setState((s) => {
        if (s.bans.some((b) => b.name.toLowerCase() === entry.name.toLowerCase() && b.published !== false)) return s
        const ban = { ...entry, published: true, publishedAt: new Date().toISOString() }
        return {
          ...s,
          bans: [ban, ...s.bans],
          activity: { ...s.activity, bannedDetected: s.activity.bannedDetected },
          audit: appendAudit(s, 'Ban published', `${entry.name}, ${entry.authority} ${entry.date}`, 'DGDA Dhaka'),
        }
      })
      toast(`Ban published. ${entry.name} is live in all apps.`)
    },

    publishRecall(entry) {
      setState((s) => ({
        ...s,
        recalls: [{ ...entry, publishedAt: new Date().toISOString() }, ...s.recalls],
        audit: appendAudit(s, 'Recall published', `${entry.batchId}, ${entry.productName || entry.productId}`, 'Brand'),
      }))
      toast(`Recall published for batch ${entry.batchId}.`)
    },

    dismissSignal(product) {
      setState((s) => ({ ...s, audit: appendAudit(s, 'Safety signal dismissed', product, 'DGDA Dhaka') }))
      toast('Signal dismissed and logged.')
    },
    investigateSignal(product) {
      setState((s) => ({ ...s, audit: appendAudit(s, 'Investigation opened', product, 'DGDA Dhaka') }))
      toast('Investigation opened and logged.')
    },

    /* A shop receiving stock is what makes codes claimable. */
    receiveStock(shopId, lines) {
      setState((s) => {
        const codes = { ...s.codes }
        for (const key of Object.keys(codes)) {
          if (codes[key].state === 'inactive' && lines.some((l) => key.includes(l.batchId.replace('-', '')))) {
            codes[key] = { ...codes[key], state: 'active' }
          }
        }
        const stock = { ...s.shopStock }
        const cur = [...(stock[shopId] || [])]
        for (const l of lines) {
          const i = cur.findIndex((x) => x.productId === l.productId && x.batchId === l.batchId)
          if (i >= 0) cur[i] = { ...cur[i], qty: cur[i].qty + l.qty }
          else cur.push({ ...l })
        }
        stock[shopId] = cur
        const units = lines.reduce((a, l) => a + l.qty, 0)
        return {
          ...s, codes, shopStock: stock, pendingReceipt: [],
          audit: appendAudit(s, 'Stock received', `${shopId} confirmed ${units} units active`, 'Shop'),
        }
      })
    },

    fileHarmReport(report) {
      const id = `R-2026-${String(413 + Math.floor(Math.random() * 6)).padStart(4, '0')}`
      setState((s) => ({
        ...s,
        harmReports: [{ id, ...report, status: 'awaiting review' }, ...s.harmReports],
        activity: { ...s.activity, harmReports: s.activity.harmReports + 1 },
        audit: appendAudit(s, 'Harm report filed', `${id}, ${report.district}`, 'Buyer'),
      }))
      return id
    },

    createBatch(batch) {
      setState((s) => ({
        ...s,
        batches: [{ ...batch, status: 'Created' }, ...s.batches],
        audit: appendAudit(s, 'Batch created', `${batch.id}, ${batch.units.toLocaleString('en-IN')} units`, 'Brand'),
      }))
      toast(`Batch ${batch.id} created.`)
    },

    markDownloaded(orderId) {
      setState((s) => ({
        ...s,
        labelOrders: s.labelOrders.map((o) => (o.id === orderId ? { ...o, downloaded: true } : o)),
        audit: appendAudit(s, 'Print file issued', `${orderId}, one-time download`, 'Brand'),
      }))
    },

    toggleTamper() {
      setState((s) => ({ ...s, tampered: !s.tampered }))
    },

    reset() {
      setState(() => {
        const f = freshState()
        try { localStorage.setItem(KEY, JSON.stringify(f)) } catch { /* ignore */ }
        return f
      })
      toast('Demo data reset.')
    },
  }
}

/* ---------- helpers --------------------------------------------------- */
function serialBatch(serial) {
  const m = /^VFA-([A-Z]{2})(\d{4})([A-Z])-/.exec(serial)
  return m ? `${m[1]}-${m[2]}${m[3]}` : 'unknown'
}
function fmtShort(iso) {
  const d = new Date(iso)
  return `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`
}

export { hash, serialBatch, fmtShort }
