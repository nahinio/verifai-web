import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import PortalShell, { Split } from '../components/PortalShell'
import { WarpColumns, ThreadLine, Legend, CountedColumns } from '../components/charts'
import { Panel, PanelHead, Figure, FigureRow, Table, Chip, ThreadBar, EmptyWeave, toneFor } from '../components/ui'
import { useDemo } from '../state/demo'
import { taka, num, pct } from '../lib/format'
import seed from '../data/seed.json'

const NAV = [
  { id: 'overview', label: 'Overview', icon: 'gauge' },
  { section: 'Accounts' },
  { id: 'orgs', label: 'Organisations', icon: 'building' },
  { id: 'users', label: 'Users', icon: 'users' },
  { section: 'Operations' },
  { id: 'printers', label: 'Label orders and printers', icon: 'print' },
  { id: 'ai', label: 'AI quality', icon: 'sparkle' },
  { id: 'system', label: 'System', icon: 'layers' },
  { id: 'billing', label: 'Billing', icon: 'card' },
  { section: 'Demo' },
  { id: 'demo', label: 'Demo controls', icon: 'settings' },
]

export default function Admin() {
  const [page, setPage] = useState('overview')

  const titles = {
    overview: ['Overview', 'The platform at a glance. Every figure here is synthetic.'],
    orgs: ['Organisations', 'Brands, distributors and shops on the platform.'],
    users: ['Users', 'People with access, by role.'],
    printers: ['Label orders and printers', 'The print pipeline, and what each label costs against what it sells for.'],
    ai: ['AI quality', 'Model performance on a synthetic test set. These are not field numbers.'],
    system: ['System', 'Service health and spend.'],
    billing: ['Billing', 'Invoices across all brands.'],
    demo: ['Demo controls', 'Reset the shared state, or jump straight to a story.'],
  }

  return (
    <PortalShell role="admin" nav={NAV} page={page} onPage={setPage} title={titles[page][0]} >
      {page === 'overview' && <Overview setPage={setPage} />}
      {page === 'orgs' && <Orgs />}
      {page === 'users' && <Users />}
      {page === 'printers' && <Printers />}
      {page === 'ai' && <AiQuality />}
      {page === 'system' && <System />}
      {page === 'billing' && <Billing />}
      {page === 'demo' && <DemoControls />}
    </PortalShell>
  )
}

/* ------------------------------------------------------------ overview */

function Overview({ setPage }) {
  const { state } = useDemo()
  const labels = seed.labelOrders.reduce((a, o) => a + o.qty, 0)
  const revenue = seed.labelOrders.reduce((a, o) => a + o.total, 0) + 10000

  return (
    <div className="space-y-5">
      {/* Platform Operations Hero Banner */}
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
            <img src="/how/1.webp" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip" style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}>
                <span className="chip-dot" /> 99.94% uptime
              </span>
              <span className="t-mono text-[11px] text-[var(--text-3)]">VerifAi Ops · Dhaka</span>
            </div>
            <h2 className="t-head text-[20px] sm:text-[23px] mt-1.5 text-[var(--text)]">
              Platform Command &amp; Registry Health
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button type="button" onClick={() => setPage('ai')} className="btn btn-sm rounded-full px-4">
            <Icon name="sparkle" size={14} /> AI quality
          </button>
          <button type="button" onClick={() => setPage('demo')} className="btn btn-primary btn-sm rounded-full px-4">
            <Icon name="settings" size={14} /> Demo controls
          </button>
        </div>
      </div>

      <FigureRow cols={5}>
        <Figure value={num(seed.orgs.length)} label="Organisations" note="4 brands, 3 distributors" />
        <Figure value={num(labels)} label="Labels issued" note="Across 3 orders" />
        <Figure value={taka(revenue)} label="Revenue this month" note="Labels plus Pro plans" tone="ok" />
        <Figure value={num(seed.shops.filter((s) => s.badge === 'Verified').length)} label="Active shops" note={`of ${seed.shops.length} registered`} />
        <Figure value="99.94%" label="Uptime, 30 days" note="One 12 minute incident" />
      </FigureRow>

      <Split
        rightWidth="380px"
        left={
          <Panel>
            <PanelHead title="Checks served per day" meta="Sampled every four days, all channels" />
            <div className="px-5 py-5">
              <CountedColumns data={seed.trend} valueKey="checks" rows={12} unitLabel="One cell is {unit} checks" />
            </div>
          </Panel>
        }
        right={
          <Panel>
            <PanelHead title="Channel mix" />
            <div className="px-5 py-5 space-y-4">
              <ThreadBar value={state.activity.claims} max={state.activity.totalChecks} tone="ok" label="Code claims" />
              <ThreadBar value={state.activity.photoChecks} max={state.activity.totalChecks} tone="neutral" label="Photo checks" />
              <ThreadBar value={state.activity.smsChecks} max={state.activity.totalChecks} tone="warn" label="SMS checks" />
            </div>
            <p className="px-5 py-4 rule-t text-[12.5px] text-[var(--text-3)] leading-relaxed">
              SMS is 8 per cent of volume and costs more per check than the other two together, and it is
              the only channel that reaches a phone with no data connection.
            </p>
          </Panel>
        }
      />

      <Split
        rightWidth="420px"
        left={
          <Panel>
            <PanelHead title="Recent platform activity" meta="From the audit chain" />
            <Table
              columns={[
                { key: 'seq', label: 'Seq', num: true },
                { key: 'event', label: 'Event' },
                { key: 'detail', label: 'Detail' },
                { key: 'actor', label: 'By' },
              ]}
              rows={[...state.audit].reverse().slice(0, 7)}
              rowKey={(r) => r.seq}
              renderCell={(r, k) => {
                if (k === 'seq') return <span className="text-[var(--text-3)]">{r.seq}</span>
                if (k === 'event') return <span className="font-medium">{r.event}</span>
                if (k === 'actor') return <Chip dot={false}>{r.actor}</Chip>
                return r[k]
              }}
            />
          </Panel>
        }
        right={
          <Panel>
            <PanelHead title="Shop badges" meta={`${seed.shops.length} registered`} />
            {/* Every shop is one cell. Standing is carried by the cell's ink and
                by where it sits in the run, not by a chip in a box. */}
            <div className="px-5 py-5">
              <div className="grid gap-[3px]" style={{ gridTemplateColumns: 'repeat(10, 1fr)' }} role="img"
                aria-label={`${seed.shops.length} shops: ${seed.shops.filter((s) => s.badge === 'Verified').length} verified, ${seed.shops.filter((s) => s.badge === 'Pending').length} pending, ${seed.shops.filter((s) => s.badge === 'Flagged').length} flagged`}>
                {[...seed.shops]
                  .sort((a, b) => ['Verified', 'Pending', 'Flagged'].indexOf(a.badge) - ['Verified', 'Pending', 'Flagged'].indexOf(b.badge))
                  .map((s) => (
                    <span
                      key={s.id}
                      title={`${s.name}, ${s.badge}`}
                      className="rounded-[3px]"
                      style={{
                        aspectRatio: '1',
                        background: s.badge === 'Verified' ? 'var(--brand)' : s.badge === 'Pending' ? 'var(--warn)' : 'var(--danger)',
                        outline: s.badge === 'Flagged' ? '1.5px solid var(--danger)' : 'none',
                        outlineOffset: s.badge === 'Flagged' ? 2 : 0,
                      }}
                    />
                  ))}
              </div>
              <dl className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                {[['Verified', 'var(--brand)'], ['Pending', 'var(--warn)'], ['Flagged', 'var(--danger)']].map(([badge, ink]) => (
                  <div key={badge} className="flex items-baseline gap-2">
                    <span className="h-[9px] w-[9px] self-center shrink-0" style={{ background: ink }} aria-hidden="true" />
                    <dd className="tnum text-[15px] font-semibold">{num(seed.shops.filter((s) => s.badge === badge).length)}</dd>
                    <dt className="text-[11.5px] text-[var(--text-3)]">{badge}</dt>
                  </div>
                ))}
              </dl>
              <p className="text-[12.5px] text-[var(--text-3)] mt-4 leading-relaxed">
                Two shops are flagged, both in Sylhet, and both appear in the clone clusters the regulator
                is working through.
              </p>
            </div>
          </Panel>
        }
      />
    </div>
  )
}

/* ---------------------------------------------------------------- orgs */

function Orgs() {
  const [filter, setFilter] = useState('all')
  const rows = seed.orgs.filter((o) => filter === 'all' || o.kind.toLowerCase() === filter)

  return (
    <Panel>
      <PanelHead
        title="Organisations"
        meta={`${rows.length} shown`}
        action={
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="field h-8 text-[12.5px] w-[150px]">
            <option value="all">All types</option>
            <option value="brand">Brands</option>
            <option value="distributor">Distributors</option>
          </select>
        }
      />
      <Table
        columns={[
          { key: 'name', label: 'Organisation' },
          { key: 'kind', label: 'Type' },
          { key: 'plan', label: 'Plan' },
          { key: 'joined', label: 'Joined' },
          { key: 'status', label: 'Status' },
          { key: 'act', label: '' },
        ]}
        rows={rows}
        rowKey={(r) => r.id}
        renderCell={(r, k) => {
          if (k === 'name') return <span className="font-medium">{r.name}</span>
          if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
          if (k === 'act') return (
            <span className="flex gap-1.5 justify-end">
              <button className="btn btn-sm btn-ghost">{r.status === 'Suspended' ? 'Restore' : 'Suspend'}</button>
            </span>
          )
          return r[k]
        }}
      />
    </Panel>
  )
}

/* --------------------------------------------------------------- users */

function Users() {
  return (
    <Panel>
      <PanelHead
        title="Users"
        meta={`${seed.users.length} with access`}
        action={<button className="btn btn-sm"><Icon name="plus" size={13} /> Invite</button>}
      />
      <Table
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'role', label: 'Role' },
          { key: 'org', label: 'Organisation' },
          { key: 'last', label: 'Last active' },
        ]}
        rows={seed.users}
        rowKey={(r) => r.name}
        renderCell={(r, k) => {
          if (k === 'name') return <span className="font-medium">{r.name}</span>
          if (k === 'role') return <Chip dot={false}>{r.role}</Chip>
          return r[k]
        }}
      />
    </Panel>
  )
}

/* ------------------------------------------------------------ printers */

function Printers() {
  const { state } = useDemo()
  const stages = ['Requested', 'Printing', 'Delivered']

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Order pipeline" />
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          {stages.map((s) => {
            const rows = state.labelOrders.filter((o) => o.status === s)
            return (
              <div key={s} className="min-h-[180px]">
                <div className="px-4 h-10 flex items-center justify-between rule-b">
                  <span className="t-label">{s}</span>
                  <span className="tnum text-[12px] text-[var(--text-3)]">{rows.length}</span>
                </div>
                <ul className="joined">
                  {rows.length === 0 && <li className="px-4 py-6 text-[12.5px] text-[var(--text-3)] text-center">Nothing at this stage</li>}
                  {rows.map((o) => (
                    <li key={o.id} className="px-4 py-3">
                      <p className="t-serial text-[12.5px] font-medium">{o.id}</p>
                      <p className="text-[12px] text-[var(--text-2)] mt-1">{seed.brands.find((b) => b.id === o.brandId)?.name}</p>
                      <p className="text-[11.5px] text-[var(--text-3)] mt-1 tnum">{num(o.qty)} labels · {taka(o.total)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Panel>

      <Split
        rightWidth="400px"
        left={
          <Panel>
            <PanelHead title="Printer partners" meta="2 approved" />
            <Table
              columns={[
                { key: 'name', label: 'Printer' },
                { key: 'city', label: 'City' },
                { key: 'orders', label: 'Orders', num: true },
                { key: 'labels', label: 'Labels', num: true },
                { key: 'status', label: 'Status' },
              ]}
              rows={[
                { name: 'Dhaka Secure Print', city: 'Dhaka', orders: 2, labels: 35000, status: 'Active' },
                { name: 'Chattogram Labelworks', city: 'Chattogram', orders: 1, labels: 8000, status: 'Active' },
              ]}
              rowKey={(r) => r.name}
              renderCell={(r, k) => {
                if (k === 'name') return <span className="font-medium">{r.name}</span>
                if (k === 'labels') return num(r.labels)
                if (k === 'status') return <Chip tone="ok" dot={false}>{r.status}</Chip>
                return r[k]
              }}
            />
          </Panel>
        }
        right={
          <Panel>
            <PanelHead title="Unit economics" meta="Per coded label" />
            <dl className="joined">
              <Line k="Printed cost" v="৳0.85" />
              <Line k="Price to brand" v="৳1.80" />
              <Line k="Margin" v="৳0.95" tone="var(--brand)" />
            </dl>
            <div className="px-5 py-4 rule-t">
              <ThreadBar value={0.85} max={1.8} tone="warn" label="Cost as a share of price" />
              <p className="text-[12.5px] text-[var(--text-3)] mt-3 leading-relaxed">
                The margin funds the registry, which is why buyers, shops and the regulator never pay.
              </p>
            </div>
          </Panel>
        }
      />
    </div>
  )
}

function Line({ k, v, tone }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-5 py-3">
      <dt className="t-label !tracking-[0.1em]">{k}</dt>
      <dd className="tnum text-[18px] font-semibold" style={tone ? { color: tone } : undefined}>{v}</dd>
    </div>
  )
}

/* ------------------------------------------------------------------ ai */

function AiQuality() {
  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Evaluation" meta="Synthetic test set, not field performance" />
        <div className="px-5 py-5 space-y-5 max-w-[620px]">
          {seed.aiQuality.map((m) => (
            <ThreadBar
              key={m.metric}
              value={m.value}
              tone={m.metric.includes('False') ? (m.value === 0 ? 'ok' : 'bad') : m.value >= 85 ? 'ok' : 'warn'}
              label={m.metric}
            />
          ))}
        </div>
        <p className="px-5 py-4 rule-t text-[12.5px] text-[var(--text-3)] leading-relaxed max-w-prose">
          False banned verdicts are held at zero by design, not by tuning: a ban verdict comes from the
          registry matching a name, never from the model's own judgement. The model can fail to recognise a
          product, and then the verdict is Cannot verify, which is the safe direction to fail in.
        </p>
      </Panel>

      <Panel>
        <PanelHead title="What each number means" />
        <Table
          columns={[
            { key: 'metric', label: 'Metric' },
            { key: 'value', label: 'Result', num: true },
            { key: 'note', label: 'Caveat' },
          ]}
          rows={seed.aiQuality}
          rowKey={(r) => r.metric}
          renderCell={(r, k) => {
            if (k === 'metric') return <span className="font-medium">{r.metric}</span>
            if (k === 'value') return `${r.value}%`
            if (k === 'note') return <Chip tone="warn" dot={false}>{r.note}</Chip>
            return r[k]
          }}
        />
      </Panel>
    </div>
  )
}

/* -------------------------------------------------------------- system */

function System() {
  return (
    <div className="space-y-5">
      <FigureRow cols={5}>
        <Figure value="118 ms" label="API latency, p95" note="Target under 250 ms" tone="ok" />
        <Figure value="0.04%" label="Error rate" note="Mostly malformed serials" tone="ok" />
        <Figure value={num(seed.activity.smsChecks)} label="SMS sent" note="30 days" />
        <Figure value={num(seed.activity.photoChecks)} label="OCR calls" note="30 days" />
        <Figure value={taka(214000)} label="Infrastructure cost" note="This month" tone="warn" />
      </FigureRow>
      <Panel>
        <PanelHead title="Load" meta="Checks per day, all channels" />
        <div className="px-5 py-5">
          <ThreadLine
            data={seed.trend}
            keys={[{ k: 'checks', color: 'var(--brand)' }]}
            height={190}
          />
          <div className="mt-4"><Legend items={[{ label: 'Checks served', color: 'var(--brand)' }]} /></div>
        </div>
      </Panel>
    </div>
  )
}

/* ------------------------------------------------------------- billing */

function Billing() {
  const outstanding = seed.invoices.filter((i) => i.status === 'Due').reduce((a, i) => a + i.amount, 0)
  return (
    <div className="space-y-5">
      <FigureRow cols={3}>
        <Figure value={taka(outstanding)} label="Outstanding" note="Across all brands" tone="bad" />
        <Figure value={taka(seed.invoices.reduce((a, i) => a + i.amount, 0))} label="Invoiced this month" />
        <Figure value={num(2)} label="Brands on Pro" note="৳5,000 each per month" />
      </FigureRow>
      <Panel>
        <PanelHead title="Invoices" meta={`${seed.invoices.length} issued`} />
        <Table
          columns={[
            { key: 'id', label: 'Invoice' },
            { key: 'brand', label: 'Brand' },
            { key: 'desc', label: 'For' },
            { key: 'amount', label: 'Amount', num: true },
            { key: 'due', label: 'Due' },
            { key: 'status', label: 'Status' },
          ]}
          rows={seed.invoices}
          rowKey={(r) => r.id}
          renderCell={(r, k) => {
            if (k === 'id') return <span className="t-serial font-medium">{r.id}</span>
            if (k === 'brand') return seed.brands.find((b) => b.id === r.brandId)?.name
            if (k === 'amount') return taka(r.amount)
            if (k === 'status') return <Chip tone={toneFor(r.status)} dot={false}>{r.status}</Chip>
            return r[k]
          }}
        />
      </Panel>
    </div>
  )
}

/* -------------------------------------------------------- demo control */

const STORIES = [
  { icon: 'scan', name: 'Copy caught', to: '/buyer', hint: 'Scan 000101, claim it, then scan 000042 and claim that too.', tint: 'var(--danger-tint)', color: 'var(--danger-strong)' },
  { icon: 'camera', name: 'Banned at the counter', to: '/buyer', hint: 'Photo check, then pick the Noor Whitening Cream sample.', tint: 'var(--warn-tint)', color: 'var(--warn)' },
  { icon: 'mic', name: 'Harm to ban in one minute', to: '/dgda', hint: 'Safety signals, then publish the ban on Glowmax.', tint: 'var(--brand-tint)', color: 'var(--brand)' },
  { icon: 'box', name: 'A brand cannot overprint', to: '/brand', hint: 'Batches and codes, then create 25,000 against 20,000 declared.', tint: 'var(--blue-tint)', color: 'var(--blue)' },
  { icon: 'shield', name: 'Records cannot be changed', to: '/dgda', hint: 'Audit log, verify the chain, then switch on Tamper and verify again.', tint: 'var(--tile-lav)', color: 'var(--tile-lav-ink)' },
]

function DemoControls() {
  const { state, reset } = useDemo()
  const navigate = useNavigate()

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHead title="Shared demo state" meta="Stored in this browser only" />
        <dl className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[var(--border)]">
          <Figure value={num(state.cloneAlerts.length)} label="Clone alerts" />
          <Figure value={num(state.bans.length)} label="Bans in force" />
          <Figure value={num(state.harmReports.length)} label="Harm reports" />
          <Figure value={num(state.audit.length)} label="Audit entries" />
        </dl>
        <div className="px-5 py-4 rule-t flex flex-wrap items-center gap-3">
          <button className="btn btn-danger" onClick={reset}>
            <Icon name="refresh" size={14} /> Reset demo data
          </button>
          <p className="text-[12.5px] text-[var(--text-3)] max-w-prose leading-relaxed">
            This puts every portal back to the seeded state. It affects this browser only, and nothing
            leaves it: the whole demo runs on a static frontend with no backend.
          </p>
        </div>
      </Panel>

      <Panel>
        <PanelHead title="Quick actions" meta="Each one runs across portals" />
        <ul className="joined">
          {STORIES.map((s) => (
            <li key={s.name} className="px-5 py-3.5 flex flex-wrap items-center gap-4 hover:bg-[var(--surface-2)] transition-colors">
              <span
                className="h-9 w-9 rounded-[10px] grid place-items-center shrink-0"
                style={{ background: s.tint, color: s.color }}
              >
                <Icon name={s.icon} size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold">{s.name}</span>
                <span className="block text-[12.5px] text-[var(--text-3)] mt-0.5">{s.hint}</span>
              </span>
              <button className="btn btn-sm shrink-0" onClick={() => navigate(s.to)}>
                Open {s.to} <Icon name="arrowRight" size={13} />
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelHead title="Demo banner" />
        <p className="px-5 py-4 text-[13px] text-[var(--text-2)] leading-relaxed max-w-prose">
          The banner stays on in every surface, deliberately. Every figure in this build except the banned
          product list and the four sourced statistics on the home page is invented, and a jury should
          never have to guess which is which.
        </p>
      </Panel>
    </div>
  )
}
