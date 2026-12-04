/**
 * Charts drawn in the weave's own vocabulary: warp columns and a single
 * dyed line. No gradients, no rounded caps, no decorative sparkline filler.
 */

export function WarpColumns({ data, valueKey = 'checks', labelKey = 'd', height = 150, color = 'var(--brand)', highlightLast = true }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1)
  return (
    <div>
      <div className="flex items-end gap-[6px]" style={{ height }}>
        {data.map((d, i) => {
          const h = (d[valueKey] / max) * 100
          const last = highlightLast && i === data.length - 1
          return (
            <div key={d[labelKey]} className="flex-1 flex flex-col justify-end h-full group relative">
              <div
                className="w-full rounded-[4px] transition-[height] duration-700"
                style={{ height: `${h}%`, background: last ? color : 'var(--surface-3)' }}
              />
              <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-[11.5px] tnum opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-2 py-1 rounded-[6px]" style={{ background: 'var(--text)', color: '#fff' }}>
                {d[valueKey].toLocaleString('en-IN')}
              </span>
            </div>
          )
        })}
      </div>
      <div className="flex gap-[6px] mt-2">
        {data.map((d) => (
          <span key={d[labelKey]} className="flex-1 text-[10.5px] text-[var(--text-3)] text-center tnum truncate">{d[labelKey]}</span>
        ))}
      </div>
    </div>
  )
}

export function ThreadLine({ data, keys = [{ k: 'checks', color: 'var(--brand)' }], labelKey = 'd', height = 170 }) {
  const all = keys.flatMap((kk) => data.map((d) => d[kk.k]))
  const max = Math.max(...all, 1)
  const w = 100
  const h = 100
  const step = w / Math.max(data.length - 1, 1)

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ height, width: '100%' }} role="img" aria-label="Trend over the last 30 days">
        {[0, 25, 50, 75, 100].map((y) => (
          <line key={y} x1="0" y1={y} x2={w} y2={y} stroke="var(--border)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
        ))}
        {keys.map((kk) => {
          const pts = data.map((d, i) => `${i * step},${h - (d[kk.k] / max) * h * 0.92}`).join(' ')
          return <polyline key={kk.k} points={pts} fill="none" stroke={kk.color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
        })}
        {keys.map((kk) => data.map((d, i) => (
          <rect key={`${kk.k}-${i}`} x={i * step - 1} y={h - (d[kk.k] / max) * h * 0.92 - 1} width="2.6" height="2.6" fill={kk.color} vectorEffect="non-scaling-stroke" />
        )))}
      </svg>
      <div className="flex mt-2">
        {data.map((d) => <span key={d[labelKey]} className="flex-1 text-[10.5px] text-[var(--text-3)] text-center tnum">{d[labelKey]}</span>)}
      </div>
    </div>
  )
}

/**
 * Small multiples. Series of very different magnitudes (48,000 checks against
 * 37 harm reports) cannot share one axis without flattening the smaller ones
 * into the baseline, so each gets its own panel and its own scale, with the
 * range stated so nobody reads them as comparable heights.
 */
export function SmallMultiples({ data, series, labelKey = 'd', height = 92 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 joined-x">
      {series.map((s) => {
        const vals = data.map((d) => d[s.k])
        const max = Math.max(...vals, 1)
        const min = Math.min(...vals)
        const last = vals[vals.length - 1]
        const first = vals[0]
        const step = 100 / Math.max(data.length - 1, 1)
        const pts = data.map((d, i) => `${i * step},${100 - (d[s.k] / max) * 88}`).join(' ')
        const change = first ? Math.round(((last - first) / first) * 100) : 0
        return (
          <div key={s.k} className="px-4 py-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="t-label">{s.label}</span>
              <span className="tnum text-[11.5px]" style={{ color: s.color }}>
                {change > 0 ? '+' : ''}{change}%
              </span>
            </div>
            <p className="tnum text-[24px] font-semibold mt-2 leading-none" style={{ color: s.color }}>
              {last.toLocaleString('en-IN')}
            </p>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height, width: '100%' }} className="mt-3" role="img" aria-label={`${s.label}: ${min} to ${max} over the period, now ${last}`}>
              <line x1="0" y1="100" x2="100" y2="100" stroke="var(--border)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <polyline points={pts} fill="none" stroke={s.color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
              {data.map((d, i) => (
                <rect key={i} x={i * step - 0.9} y={100 - (d[s.k] / max) * 88 - 0.9} width="2.4" height="2.4" fill={s.color} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <p className="text-[10.5px] text-[var(--text-3)] mt-2 tnum">
              {min.toLocaleString('en-IN')} to {max.toLocaleString('en-IN')}, own scale
            </p>
          </div>
        )
      })}
    </div>
  )
}

export function Legend({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-[var(--text-3)]">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          <span className="h-[3px] w-[14px] rounded-full" style={{ background: i.color }} aria-hidden="true" />{i.label}
        </li>
      ))}
    </ul>
  )
}

/** Observed against baseline. The epidemiological read the regulator needs. */
export function BaselineBars({ observed, baseline, label, height = 110 }) {
  const max = Math.max(observed, baseline) * 1.15
  return (
    <div className="flex items-end gap-6" style={{ height }}>
      <div className="flex-1 flex flex-col justify-end h-full">
        <span className="tnum text-[20px] font-semibold" style={{ color: 'var(--danger)' }}>{observed}</span>
        <div className="rounded-[5px]" style={{ height: `${(observed / max) * 70}%`, background: 'var(--danger)' }} />
        <span className="t-label mt-2 !text-[10px]">Observed</span>
      </div>
      <div className="flex-1 flex flex-col justify-end h-full">
        <span className="tnum text-[20px] font-semibold text-[var(--text-3)]">{baseline}</span>
        <div className="rounded-[5px]" style={{ height: `${(baseline / max) * 70}%`, background: 'var(--surface-3)' }} />
        <span className="t-label mt-2 !text-[10px]">Baseline</span>
      </div>
      {label && <div className="flex-[2] text-[12.5px] text-[var(--text-2)] leading-relaxed self-end pb-1">{label}</div>}
    </div>
  )
}

/**
 * Counted cells. The world is built on counting threads, so a magnitude on a
 * working screen is drawn as a stack of cells rather than a solid bar: you can
 * read the value off the grid the way a weaver reads a motif off the warp.
 */
export function CountedColumns({ data, valueKey = 'checks', labelKey = 'd', rows = 12, color = 'var(--brand)', unitLabel }) {
  const max = Math.max(...data.map((d) => d[valueKey]), 1)
  const unit = Math.ceil(max / rows)
  return (
    <div>
      <div className="flex items-end gap-2" style={{ height: rows * 13 }}>
        {data.map((d, i) => {
          const lit = Math.max(1, Math.round(d[valueKey] / unit))
          const last = i === data.length - 1
          return (
            <div key={d[labelKey]} className="flex-1 flex flex-col justify-end gap-[2px] group relative">
              <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] tnum opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-1.5 py-0.5 z-10"
                style={{ background: 'var(--text)', color: 'var(--surface)' }}>
                {d[valueKey].toLocaleString('en-IN')}
              </span>
              {Array.from({ length: rows }).map((_, r) => {
                const on = r >= rows - lit
                return (
                  <span
                    key={r}
                    className="block w-full"
                    style={{ height: 11, borderRadius: 3, background: on ? (last ? color : '#C2DBC7') : 'var(--surface-3)' }}
                  />
                )
              })}
            </div>
          )
        })}
      </div>
      <div className="flex gap-2 mt-2">
        {data.map((d) => (
          <span key={d[labelKey]} className="flex-1 text-[10.5px] text-[var(--text-3)] text-center tnum truncate">{d[labelKey]}</span>
        ))}
      </div>
      {unitLabel && <p className="text-[10.5px] text-[var(--text-3)] mt-2">{unitLabel.replace('{unit}', unit.toLocaleString('en-IN'))}</p>}
    </div>
  )
}
