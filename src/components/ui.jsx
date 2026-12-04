import { Children } from 'react'
import Icon from './Icon'

/* ---------- Status ----------------------------------------------------
   Status is carried by ground and weight on the weave, not by another
   coloured box nested inside a box.                                      */

const TONES = {
  ok:      { color: 'var(--brand)', bg: 'var(--brand-tint)' },
  bad:     { color: 'var(--danger)', bg: 'var(--danger-tint)' },
  warn:    { color: 'var(--warn)',  bg: 'var(--warn-tint)' },
  neutral: { color: 'var(--text-2)', bg: 'var(--surface-3)' },
  zari:    { color: 'var(--warn)',  bg: 'var(--warn-tint)' },
  info:    { color: 'var(--info)',  bg: 'var(--info-tint)' },
}

export function toneFor(word) {
  const w = String(word || '').toLowerCase()
  if (/(verified|active|registered|delivered|matched|paid|intact|live|resolved)/.test(w)) return 'ok'
  if (/(banned|recalled|flagged|clone|high|suspended|broken|overdue|due|short|critical)/.test(w)) return 'bad'
  if (/(pending|review|expiring|inactive|medium|printing|requested|transit|awaiting|undecided)/.test(w)) return 'warn'
  return 'neutral'
}

export function Chip({ children, tone, dot = true, className = '' }) {
  const t = TONES[tone || toneFor(children)] || TONES.neutral
  return (
    <span className={`chip ${className}`} style={{ color: t.color, background: t.bg }}>
      {dot && <span className="chip-dot" />}
      {children}
    </span>
  )
}

/* ---------- Panels ---------------------------------------------------- */

export function Panel({ children, className = '', soft = false, as: As = 'div', ...rest }) {
  return <As className={`${soft ? 'panel-soft' : 'panel'} ${className}`} {...rest}>{children}</As>
}

export function PanelHead({ title, meta, action, className = '' }) {
  return (
    <div className={`flex items-center justify-between gap-4 px-5 py-3.5 rule-b ${className}`}>
      <h3 className="t-sub text-[15px] !text-[var(--text)]">{title}</h3>
      <div className="flex items-center gap-3">
        {meta && <span className="text-[12.5px] text-[var(--text-3)] tnum hidden sm:block">{meta}</span>}
        {action}
      </div>
    </div>
  )
}

/* ---------- Figures ---------------------------------------------------
   A figure states its number, its name and its provenance. No trend arrow
   theatre: where a comparison exists it is written out.                   */

export function Figure({ value, label, note, tone, href, onClick }) {
  const t = tone ? TONES[tone] : null
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      onClick={onClick}
      className={`block text-left px-5 py-4 w-full ${onClick ? 'hover:bg-[var(--surface-2)] transition-colors' : ''}`}
    >
      <div className="t-label">{label}</div>
      <div className="tnum text-[26px] leading-none font-semibold tracking-[-0.03em] mt-2.5" style={t ? { color: t.color } : undefined}>
        {value}
      </div>
      {note && <div className="text-[12.5px] text-[var(--text-3)] mt-1.5 leading-snug">{note}</div>}
    </Tag>
  )
}

// Figures reflow rather than overlap. A 1px gap on the rule colour draws the
// hairlines, so they stay correct however the row wraps.
const FIG_COLS = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
}

export function FigureRow({ children, cols = 4, className = '' }) {
  return (
    <div className={`grid gap-4 ${FIG_COLS[cols] || FIG_COLS[4]} ${className}`}>
      {Children.toArray(children).map((child, i) => (
        <div key={i} className="card">{child}</div>
      ))}
    </div>
  )
}

/**
 * The quiet variant: figures carried on the warp rule itself rather than in a
 * panel of their own, for surfaces that lead with the work instead of leading
 * with their own numbers.
 */
export function FigureStrip({ items, cols = 5, className = '' }) {
  return (
    <dl className={`grid gap-x-6 gap-y-4 ${FIG_COLS[cols] || FIG_COLS[4]} ${className}`}>
      {items.map((f) => (
        <div key={f.label}>
          <dt className="t-label">{f.label}</dt>
          <dd className="tnum text-[20px] font-semibold leading-none tracking-[-0.028em] mt-2" style={f.tone ? { color: f.tone } : undefined}>
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- Table ----------------------------------------------------- */

export function Table({ columns, rows, renderCell, onRowClick, empty = 'Nothing here yet.', rowKey }) {
  if (!rows.length) return <EmptyWeave label={empty} />
  return (
    <div className="overflow-x-auto">
      <table className="wtable">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} className={c.num ? 'text-right' : ''} style={c.width ? { width: c.width } : undefined}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={rowKey ? rowKey(r, i) : i}
              onClick={onRowClick ? () => onRowClick(r) : undefined}
              className={onRowClick ? 'cursor-pointer' : ''}
            >
              {columns.map((c) => (
                <td key={c.key} className={c.num ? 'num t-mono text-[12.5px]' : ''}>{renderCell(r, c.key, i)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ---------- Empty state: unlit cells, not an apology ------------------ */

export function EmptyWeave({ label, hint, action }) {
  return (
    <div className="px-6 py-10 text-center">
      <span className="inline-grid place-items-center h-11 w-11 rounded-full mb-3" style={{ background: 'var(--surface-3)', color: 'var(--text-3)' }} aria-hidden="true">
        <Icon name="box" size={20} />
      </span>
      <p className="text-[14px] font-medium text-[var(--text-2)]">{label}</p>
      {hint && <p className="text-[13px] text-[var(--text-3)] mt-1.5 max-w-[40ch] mx-auto leading-relaxed">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* ---------- Alert row ------------------------------------------------- */

export function AlertItem({ severity = 'Medium', title, detail, time, onClick, icon = 'alert' }) {
  const tone = toneFor(severity)
  const t = TONES[tone]
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-5 py-4 flex gap-3 hover:bg-[var(--surface-2)] transition-colors"
    >
      <span className="shrink-0 h-8 w-8 rounded-full grid place-items-center" style={{ background: t.bg, color: t.color }}>
        <Icon name={icon} size={16} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-[14px] font-medium leading-snug">{title}</span>
          {time && <span className="text-[12px] text-[var(--text-3)] shrink-0 tnum">{time}</span>}
        </span>
        {detail && <span className="block text-[13px] text-[var(--text-2)] mt-1 leading-snug">{detail}</span>}
      </span>
    </button>
  )
}

/* ---------- Timeline: the claim history of one serial ------------------ */

export function Timeline({ items }) {
  return (
    <ol className="relative pl-5">
      <span className="absolute left-[3.5px] top-3 bottom-3 w-px" style={{ background: 'var(--border)' }} aria-hidden="true" />
      {items.map((it, i) => (
        <li key={i} className="relative py-2">
          <span
            className="absolute -left-5 top-[10px] h-[8px] w-[8px] rounded-full"
            style={{ background: it.tone === 'bad' ? 'var(--danger)' : it.tone === 'zari' ? 'var(--warn)' : 'var(--brand)' }}
            aria-hidden="true"
          />
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[13.5px]" style={it.tone === 'bad' ? { color: 'var(--danger)', fontWeight: 500 } : undefined}>{it.label}</span>
            <span className="text-[12.5px] text-[var(--text-3)] shrink-0 tnum">{it.meta}</span>
          </div>
          {it.note && <p className="text-[12px] text-[var(--text-3)] mt-0.5">{it.note}</p>}
        </li>
      ))}
    </ol>
  )
}

/* ---------- Progress along the weave ---------------------------------- */

export function ThreadBar({ value, max = 100, tone = 'ok', label }) {
  const pctv = Math.max(0, Math.min(100, (value / max) * 100))
  const t = TONES[tone]
  return (
    <div>
      {label && <div className="flex justify-between text-[13px] text-[var(--text-2)] mb-2"><span>{label}</span><span className="tnum font-medium">{Math.round(pctv)}%</span></div>}
      <div className="h-[7px] w-full rounded-full overflow-hidden" style={{ background: 'var(--surface-3)' }}>
        <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pctv}%`, background: t.color }} />
      </div>
    </div>
  )
}

/* ---------- Tabs ------------------------------------------------------ */

export function Tabs({ items, value, onChange, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`} role="tablist">
      {items.map((it) => {
        const active = it.value === value
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(it.value)}
            className="px-4 h-9 rounded-full text-[13.5px] font-medium transition-all whitespace-nowrap"
            style={{
              background: active ? 'var(--text)' : 'var(--surface)',
              color: active ? '#fff' : 'var(--text-2)',
              border: '1px solid',
              borderColor: active ? 'var(--text)' : 'var(--border)',
            }}
          >
            {it.label}
            {it.count != null && <span className="ml-1.5 tnum opacity-60">{it.count}</span>}
          </button>
        )
      })}
    </div>
  )
}

export { TONES }
