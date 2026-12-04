import { useState } from 'react'
import Icon from '../components/Icon'
import PortalShell, { Split } from '../components/PortalShell'
import ProductShot from '../components/ProductShot'
import DistrictMap from '../components/DistrictMap'
import { ThreadLine, Legend, WarpColumns, SmallMultiples } from '../components/charts'
import { Panel, PanelHead, Figure, FigureRow, Table, Chip, AlertItem, Timeline, EmptyWeave, ThreadBar, toneFor } from '../components/ui'
import { useDemo } from '../state/demo'
import { productById, brandById, batchById, shopById } from '../lib/verify'
import { taka, num, pct, dateShort } from '../lib/format'
import seed from '../data/seed.json'

const BRAND_ID = 'B01'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'gauge' },
  { section: 'Catalogue' },
  { id: 'products', label: 'Products', icon: 'box' },
  { id: 'batches', label: 'Batches and codes', icon: 'grid' },
  { id: 'orders', label: 'Label orders', icon: 'print' },
  { section: 'Field' },
  { id: 'chain', label: 'Supply chain', icon: 'layers' },
  { id: 'clones', label: 'Clone alerts', icon: 'alert', alert: true },
  { id: 'complaints', label: 'Complaints', icon: 'message' },
  { id: 'recalls', label: 'Recalls', icon: 'recall' },
  { section: 'Account' },
  { id: 'billing', label: 'Billing', icon: 'card' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

export default function Brand() {
  const [page, setPage] = useState('dashboard')
  const { state } = useDemo()
  const brand = brandById(BRAND_ID)

  const nav = NAV.map((n) =>
    n.id === 'clones'
      ? { ...n, count: state.cloneAlerts.filter((a) => a.brandId === BRAND_ID).length, alert: state.cloneAlerts.some((a) => a.new && a.brandId === BRAND_ID) }
      : n,
  )

  const titles = {
    dashboard: ['Dashboard', `${brand.name}. Synthetic demo figures throughout.`],
    products: ['Products', 'Everything registered with DGDA under this importer licence.'],
    batches: ['Batches and codes', 'A batch may never exceed the quantity declared to customs, plus two per cent.'],
    orders: ['Label orders', 'Print files are issued once. A second download is refused.'],
    chain: ['Supply chain', 'Where each batch went, and how much of it has been activated by a shop.'],
    clones: ['Clone alerts', 'A serial claimed more than once. DGDA receives every one of these automatically.'],
    complaints: ['Complaints', 'Harm reports linked to your batches, with the reporter anonymised.'],
    recalls: ['Recalls', 'Withdraw a batch and tell every shop holding it, in one action.'],
    billing: ['Billing', 'Label invoices and the Pro plan.'],
    settings: ['Settings', 'Team, roles and API access.'],
  }

  return (
    <PortalShell role="brand" nav={nav} page={page} onPage={setPage} title={titles[page][0]} >
      {page === 'dashboard' && <Dashboard setPage={setPage} />}
      {page === 'products' && <Products />}
      {page === 'batches' && <Batches />}
      {page === 'orders' && <Orders />}
      {page === 'chain' && <Chain />}
      {page === 'clones' && <Clones />}
      {page === 'complaints' && <Complaints />}
      {page === 'recalls' && <Recalls />}
      {page === 'billing' && <Billing />}
      {page === 'settings' && <Settings />}
    </PortalShell>
  )
}

/* ----------------------------------------------------------- dashboard */

function Dashboard({ setPage }) {
  const { state } = useDemo()
  const brand = brandById(BRAND_ID)
  const s = seed.brandStats[BRAND_ID]
  const alerts = state.cloneAlerts.filter((a) => a.brandId === BRAND_ID)

  return (
    <div className="space-y-5">
      {/* Brand portal hero strip */}
      <div
        className="rounded-[18px] border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: 'var(--border)',
          backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.07) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          boxShadow: 'var(--sh-sm)',
        }}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-16 w-16 rounded-[14px] bg-[var(--surface-2)] border border-[var(--border)] grid place-items-center shrink-0">
            <img src="/flow/brand-cut.webp" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip" style={{ background: 'var(--blue-tint)', color: 'var(--blue)' }}>{brand.plan} plan</span>
              <span className="t-mono text-[11px] text-[var(--text-3)]">{brand.type} · {brand.city}</span>
            </div>
            <h2 className="t-head text-[20px] sm:text-[23px] mt-1.5 text-[var(--text)] truncate">{brand.name}</h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button type="button" onClick={() => setPage('batches')} className="btn btn-primary btn-sm rounded-full px-4">
            <Icon name="grid" size={14} /> Issue batch codes
          </button>
          <button type="button" onClick={() => setPage('clones')} className="btn btn-sm rounded-full px-4">
            <Icon name="alert" size={14} /> {alerts.length} clone alerts
          </button>
        </div>
      </div>

      <FigureRow cols={5}>
        <Figure value={num(s.labelsIssued)} label="Labels issued" note="Across 2 batches" />
        <Figure value={num(s.activated)} label="Activated by a shop" note={`${pct(72)} of issued`} />
        <Figure value={num(s.claimed)} label="Claimed by buyers" note={`${s.claimRate}% claim rate`} />
        <Figure value={num(alerts.length)} label="Clone alerts" note="Last 30 days" tone="bad" onClick={() => setPage('clones')} />
        <Figure value={num(s.complaints)} label="Complaints" note="Linked harm reports" tone="warn" onClick={() => setPage('complaints')} />
      </FigureRow>

      <Split
        rightWidth="400px"
        left={
          <div className="space-y-5">
            <Panel>
              <PanelHead title="Your batches, per day" meta="Seoul Glow only. Each series on its own scale" />
              <SmallMultiples
                data={seed.brandTrend}
                series={[
                  { k: 'claims', label: 'Claims per day', color: 'var(--brand)' },
                  { k: 'activated', label: 'Activated per day', color: 'var(--text-2)' },
                  { k: 'clones', label: 'Clone alerts, running', color: 'var(--danger)' },
                ]}
              />
              <p className="px-4 py-3 rule-t text-[11.5px] text-[var(--text-3)] leading-relaxed">
                Your own batches only, which is why these run well below the national figures the
                regulator sees.
              </p>
            </Panel>

            <Panel>
              <PanelHead title="Where clones are landing" meta="Claim collisions by district" />
              <div className="px-5 py-4">
                <DistrictMap layer="clones" height={330} />
              </div>
            </Panel>
          </div>
        }
        right={
          <Panel>
            <PanelHead title="Latest alerts" meta={`${alerts.length} open`} />
            <ul className="joined">
              {alerts.length === 0 && <li><EmptyWeave label="No clone alerts." /></li>}
              {alerts.map((a) => (
                <li key={a.id}>
                  <AlertItem
                    severity={a.severity}
                    title={`${a.serial} claimed twice`}
                    detail={`${a.first.area} on ${a.first.date}, then ${a.second.area} on ${a.second.date}`}
                    time={a.id}
                    onClick={() => setPage('clones')}
                  />
                </li>
              ))}
            </ul>
          </Panel>
        }
      />
    </div>
  )
}

/* ------------------------------------------------------------ products */

function Products() {
  const products = seed.products.filter((p) => p.brandId === BRAND_ID)
  const [adding, setAdding] = useState(false)
  const [reg, setReg] = useState('')
  const known = seed.products.some((p) => p.reg === reg.trim())

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead
          title="Registered products"
          meta={`${products.length} items`}
          action={<button className="btn btn-sm" onClick={() => setAdding((a) => !a)}><Icon name="plus" size={13} /> Add product</button>}
        />
        {adding && (
          <div className="px-5 py-5 rule-b" style={{ background: 'var(--surface-2)' }}>
            <label htmlFor="reg" className="t-label block mb-2">DGDA registration number</label>
            <div className="flex gap-2 max-w-[460px]">
              <input id="reg" value={reg} onChange={(e) => setReg(e.target.value)} placeholder="DGDA/COS/2026/00000" className="field t-serial flex-1" spellCheck="false" />
              <button className="btn btn-primary shrink-0" disabled={!reg.trim()}>Check registry</button>
            </div>
            {reg.trim() && (
              <p className="text-[12.5px] mt-2.5" style={{ color: known ? 'var(--brand)' : 'var(--danger)' }}>
                {known
                  ? 'Found in the registry. The product name and class will be filled from it.'
                  : 'Not found in the DGDA registry. A product cannot be coded until it is registered.'}
              </p>
            )}
          </div>
        )}
        <Table
          columns={[
            { key: 'name', label: 'Product' },
            { key: 'reg', label: 'DGDA registration' },
            { key: 'status', label: 'Status' },
            { key: 'coded', label: 'Coded' },
            { key: 'price', label: 'Price', num: true },
          ]}
          rows={products}
          rowKey={(r) => r.id}
          renderCell={(r, k) => {
            if (k === 'name') return (
              <span className="flex items-center gap-3">
                <ProductShot kind={r.image} size={30} />
                <span className="font-medium">{r.name}</span>
              </span>
            )
            if (k === 'reg') return <span className="t-serial text-[12px]">{r.reg}</span>
            if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
            if (k === 'coded') return r.coded ? <Icon name="check" size={16} className="text-[var(--brand)]" /> : <span className="text-[var(--text-3)]">No</span>
            if (k === 'price') return taka(r.price)
            return null
          }}
        />
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------- batches */

function Batches() {
  const { state, createBatch } = useDemo()
  const batches = state.batches.filter((b) => {
    const p = productById(b.productId)
    return p?.brandId === BRAND_ID
  })

  const [form, setForm] = useState({ productId: 'P01', id: 'HB-2612C', units: 25000, source: 'Bill of Entry' })
  const declared = 20000
  const cap = Math.floor(declared * 1.02)
  const over = Number(form.units) > cap

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Batches" meta={`${batches.length} on record`} />
        <Table
          columns={[
            { key: 'id', label: 'Batch' },
            { key: 'product', label: 'Product' },
            { key: 'units', label: 'Units', num: true },
            { key: 'dates', label: 'Manufactured / expires' },
            { key: 'status', label: 'Status' },
          ]}
          rows={batches}
          rowKey={(r) => r.id}
          renderCell={(r, k) => {
            if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
            if (k === 'product') return productById(r.productId)?.name
            if (k === 'units') return num(r.units)
            if (k === 'dates') return <span className="text-[var(--text-2)]">{r.mfg} / {r.expiry}</span>
            if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
            return null
          }}
        />
      </Panel>

      <Panel>
        <PanelHead title="Create a batch" meta="Capped at the declared quantity plus 2%" />
        <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px]">
          <Field label="Product">
            <select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} className="field">
              {seed.products.filter((p) => p.brandId === BRAND_ID).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Batch number">
            <input value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} className="field t-serial" spellCheck="false" />
          </Field>
          <Field label="Source document">
            <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className="field">
              <option>Bill of Entry</option>
              <option>Production record</option>
            </select>
          </Field>
          <Field label="Quantity" hint={`Declared to customs: ${num(declared)}. Cap: ${num(cap)}.`}>
            <input
              type="number"
              value={form.units}
              onChange={(e) => setForm({ ...form, units: e.target.value })}
              className="field t-serial"
              style={over ? { borderColor: 'var(--danger)', outline: '1px solid var(--danger)', outlineOffset: -2 } : undefined}
              aria-invalid={over}
              aria-describedby={over ? 'cap-error' : undefined}
            />
          </Field>
        </div>

        <div className="px-5 pb-5">
          <div className="max-w-[460px]">
            <ThreadBar value={Math.min(Number(form.units), cap * 1.4)} max={cap * 1.4} tone={over ? 'bad' : 'ok'} label={`${num(Number(form.units) || 0)} of ${num(cap)} allowed`} />
          </div>

          {over && (
            <div
              id="cap-error"
              className="mt-4 rounded-[12px] px-4 py-3 text-[13.5px] font-medium max-w-[560px] flex items-start gap-2.5"
              style={{ background: 'var(--danger-tint)', color: 'var(--danger-strong)', border: '1px solid #f2c1bc' }}
            >
              <Icon name="alert" size={17} className="shrink-0 mt-0.5" />
              <span>
                Blocked: exceeds the declared quantity plus 2 per cent. You declared {num(declared)} units to
                customs, so at most {num(cap)} labels can be issued. Raise the declaration first, or lower
                this batch.
              </span>
            </div>
          )}

          <button
            className="btn btn-primary mt-5"
            disabled={over}
            onClick={() => createBatch({
              id: form.id, productId: form.productId, units: Number(form.units),
              declared, mfg: 'Dec 2026', expiry: 'Dec 2028',
            })}
          >
            Create batch
          </button>
          <p className="text-[12.5px] text-[var(--text-3)] mt-3 max-w-prose leading-relaxed">
            This cap is what stops the most common fraud in label schemes: a genuine brand printing more
            codes than it has product, and selling the surplus into the grey market.
          </p>
        </div>
      </Panel>
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="t-label block mb-2">{label}</label>
      {children}
      {hint && <p className="text-[11.5px] text-[var(--text-3)] mt-1.5">{hint}</p>}
    </div>
  )
}

/* -------------------------------------------------------------- orders */

function Orders() {
  const { state, markDownloaded } = useDemo()
  const orders = state.labelOrders.filter((o) => o.brandId === BRAND_ID)
  const [qty, setQty] = useState(20000)
  const [printer, setPrinter] = useState('Dhaka Secure Print')

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Order labels" />
        <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[860px]">
          <Field label="Quantity">
            <input type="number" value={qty} onChange={(e) => setQty(+e.target.value)} className="field t-serial" />
          </Field>
          <Field label="Printer">
            <select value={printer} onChange={(e) => setPrinter(e.target.value)} className="field">
              <option>Dhaka Secure Print</option>
              <option>Chattogram Labelworks</option>
            </select>
          </Field>
          <Field label="Price" hint="৳1.80 per coded label">
            <p className="tnum text-[26px] font-semibold tracking-[-0.025em] pt-1">{taka(qty * 1.8)}</p>
          </Field>
        </div>
        <div className="px-5 pb-5">
          <button className="btn btn-primary">Place order</button>
        </div>
      </Panel>

      <Panel>
        <PanelHead title="Orders" meta={`${orders.length} on record`} />
        <Table
          columns={[
            { key: 'id', label: 'Order' },
            { key: 'batch', label: 'Batch' },
            { key: 'qty', label: 'Labels', num: true },
            { key: 'total', label: 'Total', num: true },
            { key: 'printer', label: 'Printer' },
            { key: 'status', label: 'Status' },
            { key: 'file', label: 'Print file' },
          ]}
          rows={orders}
          rowKey={(r) => r.id}
          renderCell={(r, k) => {
            if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
            if (k === 'batch') return <span className="t-serial text-[12px]">{r.batchId}</span>
            if (k === 'qty') return num(r.qty)
            if (k === 'total') return taka(r.total)
            if (k === 'printer') return r.printer
            if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
            if (k === 'file') {
              return r.downloaded ? (
                <span className="flex items-center gap-1.5 text-[12px] text-[var(--text-3)]">
                  <Icon name="lock" size={13} /> Issued once already
                </span>
              ) : (
                <button className="btn btn-sm" onClick={() => markDownloaded(r.id)}>
                  <Icon name="download" size={13} /> Download
                </button>
              )
            }
            return null
          }}
        />
        <p className="px-5 py-3.5 rule-t text-[12.5px] text-[var(--text-3)] leading-relaxed max-w-prose">
          A print file carries every serial and secret in the batch, so it is issued exactly once and the
          download is written into the audit log. Losing it means reordering the batch.
        </p>
      </Panel>
    </div>
  )
}

/* --------------------------------------------------------------- chain */

function Chain() {
  const chain = seed.supplyChain['HB-2611A']
  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Batch HB-2611A" meta={`${num(chain.units)} units issued`} />
        <div className="px-5 py-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 md:gap-0 items-stretch">
            <Node title="Seoul Glow Imports BD" sub="Brand" value={num(chain.units)} unit="issued" />
            <Arrow />
            <div className="panel-sunk">
              <div className="px-4 py-3 rule-b">
                <p className="t-label">Distributors</p>
              </div>
              <ul className="joined">
                {chain.legs.map((l) => (
                  <li key={l.to} className="px-4 py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[13px]">{seed.distributors.find((d) => d.id === l.to)?.name}</span>
                    <span className="tnum text-[13px] font-semibold">{num(l.units)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Arrow />
            <Node title={`${chain.shops} shops`} sub="Retail" value={pct(chain.activation)} unit="activated" tone="var(--brand)" />
          </div>

          <div className="mt-7 max-w-[560px]">
            <ThreadBar value={chain.activation} tone="ok" label="Units activated by a shop" />
            <p className="text-[12.5px] text-[var(--text-3)] mt-3 leading-relaxed">
              The {pct(100 - chain.activation)} not yet activated is stock still in transit or sitting in a
              back room. A unit claimed while still inactive is a unit that never passed through a shop.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  )
}

function Node({ title, sub, value, unit, tone }) {
  return (
    <div className="panel-sunk px-4 py-4 flex flex-col justify-center">
      <p className="t-label">{sub}</p>
      <p className="text-[15px] font-semibold mt-1.5 leading-snug">{title}</p>
      <p className="tnum text-[24px] font-semibold mt-3 leading-none" style={tone ? { color: tone } : undefined}>{value}</p>
      <p className="text-[11.5px] text-[var(--text-3)] mt-1">{unit}</p>
    </div>
  )
}

function Arrow() {
  return (
    <div className="hidden md:grid place-items-center px-3" aria-hidden="true">
      <Icon name="arrowRight" size={18} className="text-[var(--text-3)]" />
    </div>
  )
}

/* -------------------------------------------------------------- clones */

function Clones() {
  const { state } = useDemo()
  const alerts = state.cloneAlerts.filter((a) => a.brandId === BRAND_ID)
  const [open, setOpen] = useState(alerts[0]?.id || null)
  const active = alerts.find((a) => a.id === open)

  return (
    <Split
      rightWidth="440px"
      left={
        <Panel>
          <PanelHead title="Alerts" meta={`${alerts.length} open`} />
          <Table
            columns={[
              { key: 'id', label: 'Alert' },
              { key: 'serial', label: 'Serial' },
              { key: 'batch', label: 'Batch' },
              { key: 'severity', label: 'Severity' },
              { key: 'where', label: 'Second claim' },
            ]}
            rows={alerts}
            rowKey={(r) => r.id}
            onRowClick={(r) => setOpen(r.id)}
            empty="No clone alerts. Claim the same code twice in the buyer app to raise one."
            renderCell={(r, k) => {
              if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
              if (k === 'serial') return <span className="t-serial text-[12px]">{r.serial}</span>
              if (k === 'batch') return <span className="t-serial text-[12px]">{r.batchId}</span>
              if (k === 'severity') return <Chip tone={toneFor(r.severity)} dot={false}>{r.severity}</Chip>
              if (k === 'where') return `${r.second.area}, ${r.second.district}`
              return null
            }}
          />
        </Panel>
      }
      right={
        active ? (
          <Panel>
            <PanelHead title={active.id} meta={active.severity} />
            <div className="px-5 py-5 cutface">
              <p className="t-serial text-[15px] font-semibold">{active.serial}</p>
              {active.note && <p className="text-[12.5px] text-[var(--text-2)] mt-2 leading-snug">{active.note}</p>}
              <div className="mt-4">
                <Timeline
                  items={[
                    { label: `Claimed in ${active.first.area}, ${active.first.district}`, meta: active.first.date },
                    { label: `Claimed again in ${active.second.area}, ${active.second.district}`, meta: active.second.date, tone: 'bad' },
                    { label: 'Sent to DGDA automatically', meta: active.second.date },
                  ]}
                />
              </div>
            </div>
            <div className="px-5 py-4 rule-t">
              <p className="t-label mb-2.5">Shops involved</p>
              <ul className="space-y-2">
                {active.shops.map((id) => {
                  const s = shopById(id)
                  if (!s) return null
                  return (
                    <li key={id} className="flex items-center justify-between gap-3">
                      <span className="text-[13px]">{s.name}, {s.area}</span>
                      <Chip tone={toneFor(s.badge)} dot={false}>{s.badge}</Chip>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="px-5 py-4 rule-t">
              <DistrictMap layer="clones" height={200} compact />
            </div>
            <div className="px-5 py-4 rule-t">
              <button className="btn w-full justify-between" disabled>
                Notify DGDA <span className="text-[11.5px] text-[var(--text-3)]">Sent automatically</span>
              </button>
            </div>
          </Panel>
        ) : (
          <Panel><EmptyWeave label="Pick an alert to open it." /></Panel>
        )
      }
    />
  )
}

/* ---------------------------------------------------------- complaints */

function Complaints() {
  const { state } = useDemo()
  const mine = state.harmReports.filter((r) => seed.products.some((p) => p.brandId === BRAND_ID && p.name === r.product))

  return (
    <Panel>
      <PanelHead title="Linked harm reports" meta={`${mine.length} linked`} />
      <Table
        columns={[
          { key: 'id', label: 'Report' },
          { key: 'product', label: 'Product' },
          { key: 'symptoms', label: 'Symptoms' },
          { key: 'district', label: 'District' },
          { key: 'weeks', label: 'Used for', num: true },
          { key: 'status', label: 'Status' },
        ]}
        rows={mine}
        rowKey={(r) => r.id}
        empty="No harm reports linked to your batches."
        renderCell={(r, k) => {
          if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
          if (k === 'product') return r.product
          if (k === 'symptoms') return <span className="text-[var(--text-2)]">{r.symptoms.join(', ')}</span>
          if (k === 'district') return r.district
          if (k === 'weeks') return `${r.durationWeeks} wk`
          if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
          return null
        }}
      />
      <p className="px-5 py-3.5 rule-t text-[12.5px] text-[var(--text-3)] leading-relaxed max-w-prose">
        Reporters are anonymous to you. You see the product, the district, the symptoms and how long it was
        used, which is everything needed to investigate a batch and nothing that identifies a person.
      </p>
    </Panel>
  )
}

/* ------------------------------------------------------------- recalls */

function Recalls() {
  const { state, publishRecall } = useDemo()
  const [form, setForm] = useState({ productId: 'P02', batchId: 'HB-2611B', region: 'All districts', reason: '' })
  const [preview, setPreview] = useState(false)

  const affectedShops = seed.shops.filter((s) => form.region === 'All districts' || s.district === form.region).length
  const affectedUnits = batchById(form.batchId)?.units || 0

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Published recalls" meta={`${state.recalls.length} active`} />
        <Table
          columns={[
            { key: 'batchId', label: 'Batch' },
            { key: 'product', label: 'Product' },
            { key: 'reason', label: 'Reason' },
            { key: 'units', label: 'Units', num: true },
            { key: 'shops', label: 'Shops', num: true },
            { key: 'date', label: 'Published' },
          ]}
          rows={state.recalls}
          rowKey={(r) => r.batchId}
          renderCell={(r, k) => {
            if (k === 'batchId') return <span className="t-serial font-medium">{r.batchId}</span>
            if (k === 'product') return productById(r.productId)?.name || r.productName
            if (k === 'reason') return r.reason
            if (k === 'units') return num(r.units || 0)
            if (k === 'shops') return num(r.shops || 0)
            if (k === 'date') return r.date || dateShort(r.publishedAt)
            return null
          }}
        />
      </Panel>

      <Panel>
        <PanelHead title="Create a recall" />
        <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px]">
          <Field label="Product">
            <select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} className="field">
              {seed.products.filter((p) => p.brandId === BRAND_ID).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Batch">
            <select value={form.batchId} onChange={(e) => setForm({ ...form, batchId: e.target.value })} className="field t-serial">
              {seed.batches.map((b) => <option key={b.id} value={b.id}>{b.id}</option>)}
            </select>
          </Field>
          <Field label="Region">
            <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className="field">
              <option>All districts</option>
              {seed.districts.map((d) => <option key={d.name}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="Reason">
            <input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Contamination found in batch testing" className="field" />
          </Field>
        </div>
        <div className="px-5 pb-5">
          {preview && (
            <div className="panel-sunk px-4 py-4 mb-4 max-w-[560px]">
              <p className="t-label mb-2.5">This recall will reach</p>
              <dl className="grid grid-cols-2 gap-4">
                <div><dd className="tnum text-[24px] font-semibold">{num(affectedShops)}</dd><dt className="t-label mt-1">Shops</dt></div>
                <div><dd className="tnum text-[24px] font-semibold">{num(affectedUnits)}</dd><dt className="t-label mt-1">Units in the field</dt></div>
              </dl>
              <p className="text-[12.5px] text-[var(--text-2)] mt-3.5 leading-relaxed">
                Every shop holding this batch gets an alert, and a buyer who scans one of these units is told
                not to use it.
              </p>
            </div>
          )}
          <div className="flex gap-2.5">
            <button className="btn" onClick={() => setPreview(true)}>Preview</button>
            <button
              className="btn btn-danger"
              disabled={!preview || !form.reason.trim()}
              onClick={() => {
                publishRecall({ ...form, regions: [form.region], units: affectedUnits, shops: affectedShops, date: '4 Dec 2026', productName: productById(form.productId)?.name })
                setPreview(false)
              }}
            >
              Publish recall
            </button>
          </div>
        </div>
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------- billing */

function Billing() {
  const invoices = seed.invoices.filter((i) => i.brandId === BRAND_ID)
  const due = invoices.filter((i) => i.status === 'Due').reduce((a, i) => a + i.amount, 0)

  return (
    <div className="space-y-5">
      <FigureRow cols={3}>
        <Figure value={taka(due)} label="Outstanding" note="1 invoice due" tone={due ? 'bad' : 'ok'} />
        <Figure value="Pro" label="Plan" note="৳5,000 per month" />
        <Figure value="bKash" label="Payment method" note="Ending 4417" />
      </FigureRow>
      <Panel>
        <PanelHead title="Invoices" meta={`${invoices.length} on record`} />
        <Table
          columns={[
            { key: 'id', label: 'Invoice' },
            { key: 'desc', label: 'For' },
            { key: 'amount', label: 'Amount', num: true },
            { key: 'due', label: 'Due' },
            { key: 'status', label: 'Status' },
          ]}
          rows={invoices}
          rowKey={(r) => r.id}
          renderCell={(r, k) => {
            if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
            if (k === 'amount') return taka(r.amount)
            if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
            return r[k]
          }}
        />
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------ settings */

function Settings() {
  const team = seed.users.filter((u) => u.org === 'Seoul Glow Imports BD')
  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Team" meta={`${team.length} members`} action={<button className="btn btn-sm"><Icon name="plus" size={13} /> Invite</button>} />
        <Table
          columns={[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'last', label: 'Last active' }]}
          rows={team}
          rowKey={(r) => r.name}
          renderCell={(r, k) => (k === 'name' ? <span className="font-medium">{r.name}</span> : r[k])}
        />
      </Panel>
      <Panel>
        <PanelHead title="API access" meta="Pro plan" />
        <div className="px-5 py-5">
          <label className="t-label block mb-2">API key</label>
          <div className="flex gap-2 max-w-[560px]">
            <input readOnly value="vfa_live_8f2c••••••••••••••••••••4b71" className="field t-serial flex-1" />
            <button className="btn shrink-0"><Icon name="refresh" size={14} /> Rotate</button>
          </div>
          <p className="text-[12.5px] text-[var(--text-3)] mt-3 max-w-prose leading-relaxed">
            Read access to your own batches, claims and clone alerts. There is no write endpoint: codes are
            issued only through a label order, which is what keeps the cap enforceable.
          </p>
        </div>
      </Panel>
    </div>
  )
}
