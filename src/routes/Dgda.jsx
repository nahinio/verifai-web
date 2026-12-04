import { useState, useMemo } from 'react'
import Icon from '../components/Icon'
import PortalShell, { Split } from '../components/PortalShell'
import ProductShot from '../components/ProductShot'
import DistrictMap, { MapLayers, LAYERS } from '../components/DistrictMap'
import { ThreadLine, Legend, BaselineBars, WarpColumns, SmallMultiples } from '../components/charts'
import { Panel, PanelHead, Figure, FigureRow, Table, Chip, AlertItem, Timeline, EmptyWeave, ThreadBar, toneFor } from '../components/ui'
import { useDemo, hash } from '../state/demo'
import { productById, brandById, shopById } from '../lib/verify'
import { num, pct, dateShort, timeShort, dateTime } from '../lib/format'
import seed from '../data/seed.json'

const NAV = [
  { id: 'overview', label: 'Overview', icon: 'gauge' },
  { id: 'map', label: 'Heat map', icon: 'map' },
  { section: 'Review' },
  { id: 'signals', label: 'Safety signals', icon: 'zap', alert: true },
  { id: 'clones', label: 'Clone hotspots', icon: 'alert' },
  { id: 'bans', label: 'Bans and recalls', icon: 'ban' },
  { section: 'Records' },
  { id: 'registry', label: 'Registry', icon: 'file' },
  { id: 'licensees', label: 'Licensees', icon: 'building' },
  { id: 'audit', label: 'Audit log', icon: 'lock' },
  { id: 'reports', label: 'Reports', icon: 'download' },
]

export default function Dgda() {
  const [page, setPage] = useState('overview')
  const { state } = useDemo()

  const nav = NAV.map((n) => {
    if (n.id === 'signals') return { ...n, count: 1, alert: true }
    if (n.id === 'clones') return { ...n, count: state.cloneAlerts.length }
    return n
  })

  const titles = {
    overview: ['Overview', 'National picture across all check channels. Synthetic demo figures.'],
    map: ['Heat map', 'Where checks, clones and harm are concentrated, by district.'],
    signals: ['Safety signals', 'Clusters of harm reports that exceed their baseline, waiting on a decision.'],
    clones: ['Clone hotspots', 'Duplicate claims ranked by brand, batch and district.'],
    bans: ['Bans and recalls', 'Publish a ban and it is live in every app within the minute.'],
    registry: ['Registry', 'Every registered cosmetic product and every banned one.'],
    licensees: ['Licensees', 'Brands, importers, distributors and shops, with codes issued against declared volumes.'],
    audit: ['Audit log', 'A hash chain. Every published decision is written here and cannot be altered quietly.'],
    reports: ['Reports', 'Monthly safety reporting.'],
  }

  return (
    <PortalShell role="dgda" nav={nav} page={page} onPage={setPage} title={titles[page][0]} wide={page === 'map'}>
      {page === 'overview' && <Overview setPage={setPage} />}
      {page === 'map' && <HeatMap />}
      {page === 'signals' && <Signals />}
      {page === 'clones' && <CloneHotspots />}
      {page === 'bans' && <Bans />}
      {page === 'registry' && <Registry />}
      {page === 'licensees' && <Licensees />}
      {page === 'audit' && <Audit />}
      {page === 'reports' && <Reports />}
    </PortalShell>
  )
}

/* ------------------------------------------------------------ overview */

function Overview({ setPage }) {
  const { state } = useDemo()
  const a = state.activity

  return (
    <div className="space-y-5">
      {/* DGDA National Regulator Banner */}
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
          <img
            src="/impact/dgda-logo.webp"
            alt="DGDA logo"
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover border border-[var(--border-strong)] bg-white p-0.5 shrink-0 shadow-sm"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip" style={{ background: 'var(--danger-tint)', color: 'var(--danger-strong)' }}>
                <span className="chip-dot" /> 3 decisions waiting
              </span>
              <span className="t-mono text-[11px] text-[var(--text-3)]">National Cosmetics Registry</span>
            </div>
            <h2 className="t-head text-[19px] sm:text-[22px] mt-1.5 text-[var(--text)]">
              Directorate General of Drug Administration
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button type="button" onClick={() => setPage('map')} className="btn btn-sm rounded-full px-4">
            <Icon name="map" size={14} /> Heat map
          </button>
          <button type="button" onClick={() => setPage('bans')} className="btn btn-primary btn-sm rounded-full px-4">
            <Icon name="ban" size={14} /> Bans &amp; recalls
          </button>
        </div>
      </div>

      {/* Full-width KPI row so metrics never squeeze inside Split.left */}
      <FigureRow cols={5}>
        <Figure value={num(a.totalChecks)} label="Checks, 30 days" note="QR, photo & SMS" />
        <Figure value={num(a.bannedDetected)} label="Banned detected" note="Stopped at counter" tone="bad" />
        <Figure value={num(a.cloneAlerts)} label="Clone alerts" note="Duplicate claims" tone="bad" onClick={() => setPage('clones')} />
        <Figure value={num(a.harmReports)} label="Harm reports" note="Bangla voice & text" tone="warn" onClick={() => setPage('signals')} />
        <Figure value={`${a.districtsActive} / ${a.districtsTotal}`} label="Districts active" note="Nationwide coverage" tone="ok" onClick={() => setPage('map')} />
      </FigureRow>

      <Split
        rightWidth="400px"
        left={
          <div className="space-y-5">
            <Panel>
              <div className="px-5 py-4 warp-b flex items-center justify-between gap-4" style={{ background: 'var(--danger-tint)' }}>
                <h2 className="text-[17px] font-semibold" style={{ color: 'var(--danger-strong)' }}>Waiting on you</h2>
                <span className="chip" style={{ background: '#fff', color: 'var(--danger-strong)' }}>3 decisions</span>
              </div>
              <ul className="joined">
                <li>
                  <AlertItem
                    severity="High" icon="zap"
                    title="Glowmax Pearl Night Cream, Narayanganj"
                    detail={`${seed.harmSpike.reports} reports in ${seed.harmSpike.days} days against a baseline of ${seed.harmSpike.baseline}. Not in the registry, no importer on record.`}
                    time="2 hr"
                    onClick={() => setPage('signals')}
                  />
                </li>
                <li>
                  <AlertItem
                    severity="High" icon="alert"
                    title="Clone cluster, batch HB-2611B"
                    detail="11 duplicate claims in Sylhet inside 7 days, most through one shop"
                    time="1 d"
                    onClick={() => setPage('clones')}
                  />
                </li>
                <li>
                  <AlertItem
                    severity="Medium" icon="building"
                    title="Aurora Derma Bangladesh"
                    detail="Issued 9,800 codes against 8,000 declared to customs"
                    time="3 d"
                    onClick={() => setPage('licensees')}
                  />
                </li>
              </ul>
            </Panel>

            <Panel>
              <PanelHead title="Daily rate" meta="Per day, sampled every four days. Each series on its own scale" />
              <SmallMultiples
                data={seed.trend}
                series={[
                  { k: 'checks', label: 'Checks per day', color: 'var(--brand)' },
                  { k: 'banned', label: 'Banned per day', color: 'var(--danger)' },
                  { k: 'harm', label: 'Harm reports per day', color: 'var(--warn)' },
                ]}
              />
              <p className="px-4 py-3 rule-t text-[11.5px] text-[var(--text-3)] leading-relaxed">
                These are daily rates. The row above carries thirty day totals, so the two do not compare
                directly.
              </p>
            </Panel>

          </div>
        }
        right={
          <Panel>
            <PanelHead title="Clone layer" action={<button className="btn btn-sm btn-ghost" onClick={() => setPage('map')}>Heat map <Icon name="arrowRight" size={13} /></button>} />
            <div className="px-5 py-4"><DistrictMap layer="clones" height={300} /></div>
            <p className="px-5 py-4 rule-t text-[12.5px] text-[var(--text-2)] leading-relaxed">
              Sylhet carries 27 of the 96 clone alerts on 9 per cent of the checks. Nobody filed a report
              to produce that figure: it is what ordinary shoppers claiming codes added up to.
            </p>
          </Panel>
        }
      />
    </div>
  )
}

/* ------------------------------------------------------------- heatmap */

function HeatMap() {
  const [layer, setLayer] = useState('banned')
  const [sel, setSel] = useState(null)
  const L = LAYERS[layer]

  return (
    <Split
      rightWidth="380px"
      left={
        <Panel>
          <div className="px-4 min-h-[52px] py-2.5 flex flex-wrap items-center justify-between gap-2 warp-b" style={{ background: 'var(--surface-2)' }}>
            <MapLayers value={layer} onChange={setLayer} />
            <span className="t-label hidden sm:block">Click a district</span>
          </div>
          <div className="px-5 py-5">
            <DistrictMap layer={layer} height={520} onSelect={setSel} selected={sel?.name} />
          </div>
        </Panel>
      }
      right={
        <div className="space-y-5">
          {sel ? (
            <Panel>
              <PanelHead title={sel.name} meta={sel.bn} />
              <dl className="joined">
                <KV k="All checks" v={num(sel.checks)} />
                <KV k="Banned detected" v={num(sel.banned)} tone="var(--danger)" />
                <KV k="Clone alerts" v={num(sel.clones)} tone="var(--danger)" />
                <KV k="Harm reports" v={num(sel.harm)} tone="var(--warn)" />
              </dl>
              <div className="px-5 py-4 rule-t">
                <ThreadBar value={sel.banned} max={sel.checks} tone="bad" label="Share of checks that hit a banned product" />
              </div>
              <div className="px-5 py-4 rule-t">
                <p className="t-label mb-2.5">Shops here</p>
                <ul className="space-y-2">
                  {seed.shops.filter((s) => s.district === sel.name).slice(0, 5).map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3">
                      <span className="text-[13px] truncate">{s.name}</span>
                      <Chip tone={toneFor(s.badge)} dot={false}>{s.badge}</Chip>
                    </li>
                  ))}
                  {seed.shops.filter((s) => s.district === sel.name).length === 0 && (
                    <li className="text-[12.5px] text-[var(--text-3)]">No registered shops in this district yet.</li>
                  )}
                </ul>
              </div>
            </Panel>
          ) : (
            <Panel><EmptyWeave label="Pick a district on the map." hint="Each block is sized by the active layer." /></Panel>
          )}

          <Panel>
            <PanelHead title={`Top districts, ${L.label.toLowerCase()}`} />
            <ul className="joined">
              {[...seed.districts].sort((x, y) => y[L.key] - x[L.key]).slice(0, 6).map((d, i) => (
                <li key={d.name} className="px-4 py-2.5 flex items-center gap-3">
                  <span className="t-serial text-[11px] text-[var(--text-3)] w-4 shrink-0">{i + 1}</span>
                  <button onClick={() => setSel(d)} className="text-[13px] flex-1 text-left truncate hover:underline">{d.name}</button>
                  <span className="tnum text-[13px] font-semibold shrink-0" style={{ color: L.color }}>{num(d[L.key])}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      }
    />
  )
}

function KV({ k, v, tone }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
      <dt className="t-label !tracking-[0.1em]">{k}</dt>
      <dd className="tnum text-[17px] font-semibold" style={tone ? { color: tone } : undefined}>{v}</dd>
    </div>
  )
}

/* ------------------------------------------------------------- signals */

function Signals() {
  const { state, publishBan, dismissSignal, investigateSignal } = useDemo()
  const spike = seed.harmSpike
  const [decided, setDecided] = useState(null)
  const alreadyBanned = state.bans.some((b) => b.name === spike.product)

  const reports = state.harmReports.filter((r) => r.product === spike.product)
  const liveCount = Math.max(spike.reports, reports.length)

  return (
    <Split
      rightWidth="420px"
      left={
        <div className="space-y-5">
          <Panel style={{ borderColor: alreadyBanned ? 'var(--brand)' : '#f2c1bc' }}>
            <div
              className="px-5 py-4 warp-b flex flex-wrap items-center justify-between gap-4"
              style={{ background: alreadyBanned ? 'var(--brand-tint)' : 'var(--danger-tint)' }}
            >
              <div>
                <h2 className="text-[19px] font-semibold tracking-[-0.02em]" style={{ color: alreadyBanned ? 'var(--brand)' : 'var(--danger-strong)' }}>
                  {spike.product}
                </h2>
                <p className="text-[13px] text-[var(--text-2)] mt-1">{spike.district}, over the last {spike.days} days</p>
              </div>
              <span
                className="chip bg-white border"
                style={{
                  borderColor: alreadyBanned ? '#cce6d0' : '#f2c1bc',
                  color: alreadyBanned ? 'var(--brand)' : 'var(--danger-strong)',
                }}
              >
                <span className="chip-dot" />
                {alreadyBanned ? 'Banned' : 'Awaiting a decision'}
              </span>
            </div>

            <div className="px-5 py-5">
              <BaselineBars
                observed={liveCount}
                baseline={spike.baseline}
                label={`${liveCount} reports against a baseline of ${spike.baseline} for a product of this size. That is roughly ${Math.round(liveCount / spike.baseline)} times the expected rate.`}
              />
            </div>

            <div className="px-5 py-5 rule-t">
              <p className="t-label mb-3">Symptoms reported</p>
              <ul className="space-y-2.5 max-w-[460px]">
                {spike.symptoms.map((s) => (
                  <li key={s.name}>
                    <ThreadBar value={s.n} max={spike.symptoms[0].n} tone="warn" label={s.name} />
                  </li>
                ))}
              </ul>
            </div>

            {!alreadyBanned && !decided && (
              <div className="px-5 py-4 rule-t flex flex-wrap gap-2.5">
                <button className="btn btn-danger" onClick={() => {
                  publishBan({ name: spike.product, mercury: 97.4, authority: 'DGDA', date: 'Dec 2026', image: 'glowmax' })
                  setDecided('banned')
                }}>
                  Publish ban
                </button>
                <button className="btn" onClick={() => { investigateSignal(spike.product); setDecided('investigating') }}>Investigate</button>
                <button className="btn btn-ghost" onClick={() => { dismissSignal(spike.product); setDecided('dismissed') }}>Dismiss</button>
              </div>
            )}

            {(alreadyBanned || decided === 'banned') && (
              <div className="px-5 py-4 rule-t" style={{ background: 'var(--brand-tint)' }}>
                <p className="text-[13.5px] font-medium flex items-center gap-2" style={{ color: 'var(--brand)' }}>
                  <Icon name="check" size={16} strokeWidth={2.4} /> Live in all apps
                </p>
                <p className="text-[12.5px] text-[var(--text-2)] mt-1.5 leading-relaxed">
                  Published {dateTime(new Date())}. A buyer photographing this product now gets a Banned
                  verdict, and every shop has an alert on its shelf list. Try it in the buyer and shop apps.
                </p>
              </div>
            )}

            {decided === 'investigating' && (
              <div className="px-5 py-4 rule-t" style={{ background: 'var(--warn-tint)' }}>
                <p className="text-[13.5px] font-medium" style={{ color: 'var(--warn)' }}>Investigation opened and written to the audit log.</p>
              </div>
            )}
            {decided === 'dismissed' && (
              <div className="px-5 py-4 rule-t">
                <p className="text-[13.5px] text-[var(--text-2)]">Dismissed, and written to the audit log with your name against it.</p>
              </div>
            )}
          </Panel>

          <Panel>
            <PanelHead title="Sample reports" meta={`${reports.length} of ${liveCount}`} />
            <Table
              columns={[
                { key: 'id', label: 'Report' },
                { key: 'symptoms', label: 'Symptoms' },
                { key: 'durationWeeks', label: 'Used for', num: true },
                { key: 'boughtAt', label: 'Bought at' },
                { key: 'channel', label: 'Channel' },
                { key: 'status', label: 'Status' },
              ]}
              rows={reports}
              rowKey={(r) => r.id}
              empty="No reports on this product yet."
              renderCell={(r, k) => {
                if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
                if (k === 'symptoms') return <span className="text-[var(--text-2)]">{r.symptoms.join(', ')}</span>
                if (k === 'durationWeeks') return `${r.durationWeeks} wk`
                if (k === 'channel') return <Chip dot={false}>{r.channel}</Chip>
                if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
                return r[k]
              }}
            />
          </Panel>
        </div>
      }
      right={
        <div className="space-y-5">
          <Panel>
            <PanelHead title="The product" />
            <div className="px-5 py-6 flex flex-col items-center text-center">
              <ProductShot kind="cream-jar" banned={alreadyBanned} size={120} label={spike.product} />
              <p className="text-[15px] font-semibold mt-3">{spike.product}</p>
              <div className="mt-2">
                <Chip tone={alreadyBanned ? 'bad' : 'warn'} dot={false}>
                  {alreadyBanned ? 'Banned notice active' : 'Unregistered product'}
                </Chip>
              </div>
              <p className="text-[12.5px] text-[var(--text-3)] mt-2.5 leading-relaxed max-w-[34ch]">
                Not in the DGDA registry. Sold loose in markets, with no importer on record.
              </p>
            </div>
          </Panel>
          <Panel>
            <PanelHead title="Why this matters" />
            <p className="px-5 py-4 text-[13px] text-[var(--text-2)] leading-relaxed">
              Before VerifAi there was no national record of cosmetic harm in Bangladesh, so a cluster like
              this was invisible until a hospital noticed it. Thirty-seven people described the same
              symptoms from the same product in the same district, in their own words, in fourteen days.
            </p>
          </Panel>
        </div>
      }
    />
  )
}

/* --------------------------------------------------------- clone spots */

function CloneHotspots() {
  const { state } = useDemo()
  const ranked = useMemo(() => {
    const byDistrict = {}
    for (const a of state.cloneAlerts) {
      const key = `${a.second.district}|${a.batchId}|${a.brandId}`
      byDistrict[key] = byDistrict[key] || { district: a.second.district, batchId: a.batchId, brandId: a.brandId, n: 0, shops: new Set() }
      byDistrict[key].n += a.note ? 11 : 1
      a.shops.forEach((s) => byDistrict[key].shops.add(s))
    }
    return Object.values(byDistrict).sort((x, y) => y.n - x.n)
  }, [state.cloneAlerts])

  return (
    <Split
      rightWidth="360px"
      left={
        <Panel>
          <PanelHead title="Ranked hotspots" meta={`${ranked.length} clusters`} />
          <Table
            columns={[
              { key: 'district', label: 'District' },
              { key: 'brand', label: 'Brand' },
              { key: 'batchId', label: 'Batch' },
              { key: 'n', label: 'Duplicate claims', num: true },
              { key: 'shops', label: 'Shops involved' },
            ]}
            rows={ranked}
            rowKey={(r, i) => i}
            empty="No clone clusters."
            renderCell={(r, k) => {
              if (k === 'brand') return brandById(r.brandId)?.name
              if (k === 'batchId') return <span className="t-serial text-[12px]">{r.batchId}</span>
              if (k === 'n') return <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{num(r.n)}</span>
              if (k === 'shops') return (
                <span className="flex flex-wrap gap-1.5">
                  {[...r.shops].map((id) => {
                    const s = shopById(id)
                    return s ? <Chip key={id} tone={toneFor(s.badge)} dot={false}>{s.name}</Chip> : null
                  })}
                </span>
              )
              return r[k]
            }}
          />
        </Panel>
      }
      right={
        <Panel>
          <PanelHead title="Clone layer" />
          <div className="px-5 py-4"><DistrictMap layer="clones" height={280} /></div>
          <p className="px-5 py-4 rule-t text-[12.5px] text-[var(--text-2)] leading-relaxed">
            Sylhet carries 27 of the 96 clone alerts on 9 per cent of the checks. One shop,
            Zindabazar Beauty House, appears in most of them.
          </p>
        </Panel>
      }
    />
  )
}

/* ---------------------------------------------------------------- bans */

function Bans() {
  const { state, publishBan } = useDemo()
  const [form, setForm] = useState({ name: '', reason: '', mercury: '', authority: 'BSTI', date: 'Dec 2026' })
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Active bans" meta={`${state.bans.length} products`} />
        <Table
          columns={[
            { key: 'name', label: 'Product' },
            { key: 'mercury', label: 'Mercury, ppm', num: true },
            { key: 'authority', label: 'Authority' },
            { key: 'date', label: 'Published' },
            { key: 'source', label: 'Source' },
          ]}
          rows={state.bans}
          rowKey={(r) => r.name}
          renderCell={(r, k) => {
            if (k === 'name') return <span className="font-medium">{r.name}</span>
            if (k === 'mercury') return r.mercury != null ? <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{r.mercury}</span> : <span className="text-[var(--text-3)]">n/a</span>
            if (k === 'date') return r.reflagged ? `${r.date}, again ${r.reflagged}` : r.date
            if (k === 'source') return <Chip tone={r.published ? 'warn' : 'neutral'} dot={false}>{r.published ? 'This session' : 'Public notice'}</Chip>
            return r[k]
          }}
        />
      </Panel>

      <Panel>
        <PanelHead title="Recalls" meta={`${state.recalls.length} active`} />
        <Table
          columns={[
            { key: 'batchId', label: 'Batch' },
            { key: 'product', label: 'Product' },
            { key: 'reason', label: 'Reason' },
            { key: 'shops', label: 'Shops notified', num: true },
          ]}
          rows={state.recalls}
          rowKey={(r) => r.batchId}
          renderCell={(r, k) => {
            if (k === 'batchId') return <span className="t-serial font-medium">{r.batchId}</span>
            if (k === 'product') return productById(r.productId)?.name || r.productName
            if (k === 'shops') return num(r.shops || 0)
            return r[k]
          }}
        />
      </Panel>

      <Panel>
        <PanelHead title="Publish a ban" />
        <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px]">
          <F label="Product name">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Glowmax Pearl Night Cream" className="field" />
          </F>
          <F label="Reason">
            <input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Mercury above the permitted limit" className="field" />
          </F>
          <F label="Mercury, ppm" hint="Leave blank if not measured">
            <input value={form.mercury} onChange={(e) => setForm({ ...form, mercury: e.target.value })} className="field t-serial" />
          </F>
          <F label="Authority and date">
            <div className="flex gap-2">
              <select value={form.authority} onChange={(e) => setForm({ ...form, authority: e.target.value })} className="field flex-1">
                <option>BSTI</option><option>DGDA</option>
              </select>
              <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="field flex-1" />
            </div>
          </F>
        </div>
        <div className="px-5 pb-5">
          {confirming && (
            <div className="panel-sunk rounded-[12px] px-4 py-4 mb-4 max-w-[560px]" style={{ borderColor: '#f2c1bc', background: 'var(--danger-tint)' }}>
              <p className="text-[13.5px] font-semibold flex items-center gap-2" style={{ color: 'var(--danger-strong)' }}>
                <Icon name="alert" size={16} /> Confirm publication
              </p>
              <p className="text-[13px] text-[var(--text-2)] mt-2 leading-relaxed">
                Publishing puts <strong>{form.name || 'this product'}</strong> in front of every buyer, shop
                and distributor in the country within the minute, and writes the decision into the audit
                chain against your name. It cannot be quietly removed.
              </p>
            </div>
          )}
          <div className="flex gap-2.5">
            <button className="btn" onClick={() => setConfirming(true)} disabled={!form.name.trim()}>Review</button>
            <button
              className="btn btn-danger"
              disabled={!confirming || !form.name.trim()}
              onClick={() => {
                publishBan({ ...form, mercury: form.mercury ? Number(form.mercury) : null })
                setConfirming(false)
                setForm({ name: '', reason: '', mercury: '', authority: 'BSTI', date: 'Dec 2026' })
              }}
            >
              Publish ban
            </button>
          </div>
        </div>
      </Panel>
    </div>
  )
}

function F({ label, hint, children }) {
  return (
    <div>
      <label className="t-label block mb-2">{label}</label>
      {children}
      {hint && <p className="text-[11.5px] text-[var(--text-3)] mt-1.5">{hint}</p>}
    </div>
  )
}

/* ------------------------------------------------------------ registry */

function Registry() {
  const { state } = useDemo()
  const [q, setQ] = useState('')
  const rows = useMemo(() => {
    const products = seed.products.map((p) => ({
      name: p.name, reg: p.reg, holder: brandById(p.brandId)?.name,
      status: state.recalls.some((r) => r.productId === p.id) ? 'Recalled' : p.status, coded: p.coded,
    }))
    const bans = state.bans.map((b) => ({ name: b.name, reg: null, holder: 'Not registered', status: 'Banned', coded: false }))
    const all = [...products, ...bans]
    const needle = q.trim().toLowerCase()
    return needle ? all.filter((r) => r.name.toLowerCase().includes(needle) || (r.reg || '').toLowerCase().includes(needle)) : all
  }, [q, state.bans, state.recalls])

  return (
    <Panel>
      <PanelHead
        title="Product registry"
        meta={`${rows.length} records`}
        action={
          <div className="relative">
            <Icon name="search" size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or registration" className="field h-8 pl-8 text-[12.5px] w-[250px]" />
          </div>
        }
      />
      <Table
        columns={[
          { key: 'name', label: 'Product' },
          { key: 'reg', label: 'Registration' },
          { key: 'holder', label: 'Licence holder' },
          { key: 'status', label: 'Status' },
          { key: 'coded', label: 'Coded' },
        ]}
        rows={rows}
        rowKey={(r, i) => `${r.name}-${i}`}
        empty="Nothing matches that search."
        renderCell={(r, k) => {
          if (k === 'name') return <span className="font-medium">{r.name}</span>
          if (k === 'reg') return r.reg ? <span className="t-serial text-[12px]">{r.reg}</span> : <span className="text-[var(--text-3)]">None</span>
          if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
          if (k === 'coded') return r.coded ? <Icon name="check" size={16} className="text-[var(--brand)]" /> : <span className="text-[var(--text-3)]">No</span>
          return r[k]
        }}
      />
    </Panel>
  )
}

/* ----------------------------------------------------------- licensees */

function Licensees() {
  return (
    <Panel>
      <PanelHead title="Licensees" meta={`${seed.licensees.length} on record`} />
      <Table
        columns={[
          { key: 'name', label: 'Licensee' },
          { key: 'kind', label: 'Type' },
          { key: 'declared', label: 'Declared', num: true },
          { key: 'issued', label: 'Codes issued', num: true },
          { key: 'flag', label: 'Flag' },
        ]}
        rows={seed.licensees}
        rowKey={(r) => r.id}
        renderCell={(r, k) => {
          if (k === 'name') return <span className="font-medium">{r.name}</span>
          if (k === 'declared') return r.declared ? num(r.declared) : <span className="text-[var(--text-3)]">n/a</span>
          if (k === 'issued') return r.issued
            ? <span style={r.flag ? { color: 'var(--warn)', fontWeight: 600 } : undefined}>{num(r.issued)}</span>
            : <span className="text-[var(--text-3)]">n/a</span>
          if (k === 'flag') return r.flag ? <Chip tone="warn" dot={false}>{r.flag}</Chip> : <span className="text-[var(--text-3)] text-[12px]">Clear</span>
          return r[k]
        }}
      />
      <p className="px-5 py-3.5 rule-t text-[12.5px] text-[var(--text-3)] leading-relaxed max-w-prose">
        Codes issued above a declared volume is the single clearest signal of a legitimate brand feeding the
        grey market. The cap blocks it at the point of issue; this table catches what the cap was raised to allow.
      </p>
    </Panel>
  )
}

/* --------------------------------------------------------------- audit */

function Audit() {
  const { state, toggleTamper } = useDemo()
  const [verified, setVerified] = useState(null)

  // Recompute the chain exactly as a verifier would, honouring the tamper toggle.
  const { rows, breakAt } = useMemo(() => {
    const out = []
    let prev = '0000000000000000'
    let broke = null
    state.audit.forEach((e, i) => {
      const detail = state.tampered && i === 42 % state.audit.length ? `${e.detail} (altered)` : e.detail
      const recomputed = hash(`${e.seq}|${e.event}|${detail}|${e.ts}|${prev}`)
      const ok = recomputed === e.hash
      if (!ok && broke === null) broke = e.seq
      out.push({ ...e, detail, recomputed, ok: broke === null || e.seq < broke })
      prev = e.hash
    })
    return { rows: out, breakAt: broke }
  }, [state.audit, state.tampered])

  return (
    <div className="space-y-5">
      <Panel>
        <div className="px-5 py-4 warp-b flex flex-wrap items-center justify-between gap-4" style={{ background: 'var(--surface-2)' }}>
          <div className="flex flex-wrap items-center gap-2.5">
            <button className="btn btn-sm btn-primary" onClick={() => setVerified(breakAt ? 'broken' : 'intact')}>
              <Icon name="shield" size={14} /> Verify chain
            </button>
            <label className="flex items-center gap-2 text-[12.5px] cursor-pointer select-none">
              <input type="checkbox" checked={state.tampered} onChange={() => { toggleTamper(); setVerified(null) }} className="accent-[var(--danger)]" />
              Tamper with a record
            </label>
          </div>
          <span className="t-label">{rows.length} entries</span>
        </div>

        {verified && (
          <div
            className="px-5 py-4 warp-b flex items-start gap-3"
            style={{ background: verified === 'intact' ? 'var(--brand-tint)' : 'var(--danger-tint)' }}
          >
            <Icon
              name={verified === 'intact' ? 'check' : 'alert'}
              size={19}
              strokeWidth={2.2}
              style={{ color: verified === 'intact' ? 'var(--brand)' : 'var(--danger)' }}
              className="shrink-0 mt-0.5"
            />
            <div>
              <p className="text-[14.5px] font-semibold" style={{ color: verified === 'intact' ? 'var(--brand)' : 'var(--danger)' }}>
                {verified === 'intact' ? 'Chain intact' : `Chain broken at entry ${breakAt}`}
              </p>
              <p className="text-[13px] text-[var(--text-2)] mt-1 leading-relaxed max-w-prose">
                {verified === 'intact'
                  ? 'Every entry hashes to the value recorded in the next one. Nothing has been altered since it was written.'
                  : 'The stored hash for that entry no longer matches a hash of its own contents, so every entry after it is unverifiable. A record cannot be changed without announcing itself.'}
              </p>
            </div>
          </div>
        )}

        <Table
          columns={[
            { key: 'seq', label: 'Seq', num: true },
            { key: 'event', label: 'Event' },
            { key: 'detail', label: 'Detail' },
            { key: 'actor', label: 'By' },
            { key: 'ts', label: 'When' },
            { key: 'prev', label: 'Previous hash' },
            { key: 'hash', label: 'Hash' },
          ]}
          rows={rows}
          rowKey={(r) => r.seq}
          renderCell={(r, k) => {
            if (k === 'seq') return <span className={r.ok ? '' : 'font-semibold'} style={r.ok ? undefined : { color: 'var(--danger)' }}>{r.seq}</span>
            if (k === 'event') return <span className="font-medium">{r.event}</span>
            if (k === 'detail') return <span style={r.ok ? undefined : { color: 'var(--danger)' }}>{r.detail}</span>
            if (k === 'ts') return <span className="text-[var(--text-2)]">{dateShort(r.ts)}, {timeShort(r.ts)}</span>
            if (k === 'prev') return <span className="t-serial text-[11px] text-[var(--text-3)]">{r.prev}</span>
            if (k === 'hash') return (
              <span className="t-serial text-[11px]" style={r.ok ? undefined : { color: 'var(--danger)', fontWeight: 600 }}>
                {r.ok ? r.hash : r.recomputed}
              </span>
            )
            return r[k]
          }}
        />
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------- reports */

function Reports() {
  const { state } = useDemo()
  const a = state.activity
  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="November 2026 Safety Report" meta="Generated from the records above" />
        <div className="px-5 py-5">
          <FigureRow cols={4}>
            <Figure value={num(a.totalChecks)} label="Checks" />
            <Figure value={num(a.bannedDetected)} label="Banned detected" tone="bad" />
            <Figure value={num(a.harmReports)} label="Harm reports" tone="warn" />
            <Figure value={num(a.cloneAlerts)} label="Clone alerts" tone="bad" />
          </FigureRow>
          <div className="mt-5">
            <WarpColumns data={seed.trend} valueKey="checks" height={160} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button className="btn"><Icon name="download" size={14} /> Export PDF</button>
            <button className="btn"><Icon name="download" size={14} /> Export CSV</button>
            <span className="self-center text-[12px] text-[var(--text-3)]">Export is not wired up in this demo build.</span>
          </div>
        </div>
      </Panel>
    </div>
  )
}
