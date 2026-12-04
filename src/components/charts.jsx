import { useId, useState } from 'react'

/**
 * Clean architectural data visualisations for Brand, DGDA and Admin portals.
 * Uses crisp percentage-positioned HTML markers so points never distort,
 * subtle area tints, dashed reference grids and interactive hover readouts.
 */

function smoothPath(points) {
  if (!points.length) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx.toFixed(2)} ${p0.y.toFixed(2)}, ${cx.toFixed(2)} ${p1.y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`
  }
  return d
}

export function WarpColumns({
  data,
  valueKey = 'checks',
  labelKey = 'd',
  height = 160,
  color = 'var(--brand)',
  highlightLast = true,
}) {
  const [hoverIdx, setHoverIdx] = useState(null)
  const max = Math.max(...data.map((d) => d[valueKey]), 1)

  return (
    <div>
      <div className="pt-8">
        <div className="relative flex items-end gap-2" style={{ height }}>
          {/* Dashed reference gridlines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {[100, 66, 33, 0].map((pct) => (
              <div key={pct} className="w-full border-t border-dashed border-[var(--border)]" />
            ))}
          </div>

          {data.map((d, i) => {
            const h = Math.max(4, (d[valueKey] / max) * 100)
            const last = highlightLast && i === data.length - 1
            const active = hoverIdx === i
            const tipPos =
              i === 0
                ? 'left-0'
                : i === data.length - 1
                  ? 'right-0'
                  : 'left-1/2 -translate-x-1/2'
            return (
              <div
                key={d[labelKey]}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                className="relative z-10 flex-1 flex flex-col justify-end h-full group cursor-default"
              >
                <div
                  className="w-full rounded-t-[6px] rounded-b-[2px] transition-all duration-200"
                  style={{
                    height: `${h}%`,
                    background: last || active ? color : '#CBE0D1',
                    opacity: hoverIdx !== null && !active && !last ? 0.72 : 1,
                  }}
                />
                {active && (
                  <div
                    className={`pointer-events-none absolute -top-7 ${tipPos} z-20 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold tnum shadow-md`}
                    style={{ background: 'var(--text)', color: '#fff' }}
                  >
                    {d[labelKey]} · {d[valueKey].toLocaleString('en-IN')}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex gap-2 mt-2.5">
        {data.map((d, i) => (
          <span
            key={d[labelKey]}
            className="flex-1 text-[10.5px] text-center tnum truncate transition-colors"
            style={{
              color: hoverIdx === i ? 'var(--text)' : 'var(--text-3)',
              fontWeight: hoverIdx === i ? 600 : 400,
            }}
          >
            {d[labelKey]}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ThreadLine({
  data,
  keys = [{ k: 'checks', color: 'var(--brand)' }],
  labelKey = 'd',
  height = 180,
}) {
  const [hoverIdx, setHoverIdx] = useState(null)
  const uid = useId().replace(/:/g, '')
  const all = keys.flatMap((kk) => data.map((d) => d[kk.k]))
  const max = Math.max(...all, 1)
  const padTop = 18
  const padBottom = 6
  const usable = 100 - padTop - padBottom

  const toPts = (key) =>
    data.map((d, i) => ({
      x: (i / Math.max(data.length - 1, 1)) * 100,
      y: padTop + (1 - d[key] / max) * usable,
    }))

  const primary = keys[0]
  const primaryPts = toPts(primary.k)
  const areaD = primaryPts.length
    ? `${smoothPath(primaryPts)} L ${primaryPts[primaryPts.length - 1].x} 100 L ${primaryPts[0].x} 100 Z`
    : ''

  return (
    <div>
      <div className="relative w-full" style={{ height }}>
        {/* Y-axis scale hints */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between text-[10px] tnum text-[var(--text-3)]" aria-hidden="true">
          <span className="-mt-1.5">{max.toLocaleString('en-IN')}</span>
          <span>{Math.round(max / 2).toLocaleString('en-IN')}</span>
          <span>0</span>
        </div>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
          role="img"
          aria-label="Trend over the last 30 days"
        >
          <defs>
            <linearGradient id={`tl-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={primary.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={primary.color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {[padTop, padTop + usable * 0.5, 100 - padBottom].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {areaD && <path d={areaD} fill={`url(#tl-grad-${uid})`} />}

          {keys.map((kk) => (
            <path
              key={kk.k}
              d={smoothPath(toPts(kk.k))}
              fill="none"
              stroke={kk.color}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Non-distorted HTML hover targets & crisp circular points */}
        {data.map((d, i) => {
          const leftPct = (i / Math.max(data.length - 1, 1)) * 100
          const active = hoverIdx === i
          return (
            <div
              key={d[labelKey]}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              className="absolute inset-y-0 -translate-x-1/2 w-7 cursor-default"
              style={{ left: `${leftPct}%` }}
            >
              {active && (
                <span
                  className="pointer-events-none absolute inset-y-2 left-1/2 -translate-x-1/2 w-[1px]"
                  style={{ background: 'var(--border-strong)' }}
                />
              )}
              {keys.map((kk) => {
                const topPct = padTop + (1 - d[kk.k] / max) * usable
                return (
                  <span
                    key={kk.k}
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-transform duration-150"
                    style={{
                      top: `${topPct}%`,
                      width: active ? 10 : 7,
                      height: active ? 10 : 7,
                      background: kk.color,
                      boxShadow: active ? '0 2px 8px rgba(20,23,28,0.2)' : 'none',
                    }}
                  />
                )
              })}
              {active && (
                <div
                  className={`pointer-events-none absolute top-0 ${
                    i <= 1
                      ? 'left-2'
                      : i >= data.length - 2
                        ? 'right-2'
                        : 'left-1/2 -translate-x-1/2'
                  } z-20 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold tnum shadow-md`}
                  style={{ background: 'var(--text)', color: '#fff' }}
                >
                  {d[labelKey]} · {d[primary.k].toLocaleString('en-IN')}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex justify-between mt-2.5">
        {data.map((d, i) => (
          <span
            key={d[labelKey]}
            className="text-[10.5px] tnum transition-colors"
            style={{
              color: hoverIdx === i ? 'var(--text)' : 'var(--text-3)',
              fontWeight: hoverIdx === i ? 600 : 400,
            }}
          >
            {d[labelKey]}
          </span>
        ))}
      </div>
    </div>
  )
}

export function SmallMultiples({ data, series, labelKey = 'd', height = 96 }) {
  const [hover, setHover] = useState(null)
  const uid = useId().replace(/:/g, '')

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
      {series.map((s) => {
        const vals = data.map((d) => d[s.k])
        const max = Math.max(...vals, 1)
        const min = Math.min(...vals)
        const last = vals[vals.length - 1]
        const first = vals[0]
        const change = first ? Math.round(((last - first) / first) * 100) : 0
        const hoveredIdx = hover?.key === s.k ? hover.idx : null
        const displayVal = hoveredIdx != null ? vals[hoveredIdx] : last
        const displayDate = hoveredIdx != null ? data[hoveredIdx][labelKey] : 'Latest'

        const padTop = 12
        const padBottom = 8
        const usable = 100 - padTop - padBottom
        const pts = data.map((d, i) => ({
          x: (i / Math.max(data.length - 1, 1)) * 100,
          y: padTop + (1 - d[s.k] / max) * usable,
        }))
        const lineD = smoothPath(pts)
        const areaD = pts.length ? `${lineD} L ${pts[pts.length - 1].x} 100 L ${pts[0].x} 100 Z` : ''

        return (
          <div key={s.k} className="px-4 py-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="t-label truncate">{s.label}</span>
              <span
                className="tnum text-[11px] font-semibold px-1.5 py-0.5 rounded-full shrink-0"
                style={{ background: 'var(--surface-3)', color: s.color }}
              >
                {change > 0 ? '+' : ''}{change}%
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="tnum text-[24px] font-semibold leading-none" style={{ color: s.color }}>
                {displayVal.toLocaleString('en-IN')}
              </p>
              <span className="t-mono text-[10.5px] text-[var(--text-3)]">{displayDate}</span>
            </div>

            <div className="relative mt-3 w-full" style={{ height }}>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full overflow-visible"
                role="img"
                aria-label={`${s.label}: ${min} to ${max} over the period, now ${last}`}
              >
                <defs>
                  <linearGradient id={`sm-${uid}-${s.k}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity="0.18" />
                    <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[padTop + usable * 0.5, 100 - padBottom].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="100"
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}

                {areaD && <path d={areaD} fill={`url(#sm-${uid}-${s.k})`} />}
                <path
                  d={lineD}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                />
              </svg>

              {/* Crisp circular points + hover targets */}
              {pts.map((p, idx) => {
                const active = hoveredIdx === idx
                const isLast = hoveredIdx == null && idx === pts.length - 1
                return (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setHover({ key: s.k, idx })}
                    onMouseLeave={() => setHover(null)}
                    aria-label={`${data[idx][labelKey]}: ${vals[idx]}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 grid place-items-center focus-visible:outline-none"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <span
                      className="rounded-full border-2 border-white transition-transform duration-150"
                      style={{
                        width: active || isLast ? 9 : 6,
                        height: active || isLast ? 9 : 6,
                        background: s.color,
                        opacity: active || isLast ? 1 : 0.65,
                        boxShadow: active ? '0 2px 6px rgba(20,23,28,0.22)' : 'none',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between text-[10.5px] text-[var(--text-3)] mt-2 tnum">
              <span>{min.toLocaleString('en-IN')} – {max.toLocaleString('en-IN')}</span>
              <span>Own scale</span>
            </div>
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
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: i.color }} aria-hidden="true" />{i.label}
        </li>
      ))}
    </ul>
  )
}

/** Observed against baseline. The epidemiological read the regulator needs. */
export function BaselineBars({ observed, baseline, label, height = 128 }) {
  const max = Math.max(observed, baseline, 1) * 1.15
  const obsH = Math.max(12, (observed / max) * 76)
  const baseH = Math.max(8, (baseline / max) * 76)
  const ratio = Math.max(1, Math.round(observed / Math.max(baseline, 1)))

  return (
    <div className="flex flex-col sm:flex-row sm:items-end gap-6">
      <div className="relative flex items-end gap-5 shrink-0 w-[190px]" style={{ height }}>
        {/* Baseline threshold dashed line */}
        <div
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[var(--border-strong)]"
          style={{ bottom: `calc(${baseH}% + 22px)` }}
          aria-hidden="true"
        />

        <div className="flex-1 flex flex-col justify-end h-full">
          <span className="tnum text-[22px] font-semibold leading-none mb-1.5" style={{ color: 'var(--danger-strong)' }}>
            {observed}
          </span>
          <div
            className="w-full rounded-t-[8px] rounded-b-[3px] transition-all duration-300"
            style={{ height: `${obsH}%`, background: 'var(--danger-strong)' }}
          />
          <span className="t-label mt-2 !text-[10.5px]">Observed</span>
        </div>

        <div className="flex-1 flex flex-col justify-end h-full">
          <span className="tnum text-[20px] font-semibold leading-none mb-1.5 text-[var(--text-3)]">
            {baseline}
          </span>
          <div
            className="w-full rounded-t-[8px] rounded-b-[3px] transition-all duration-300"
            style={{ height: `${baseH}%`, background: 'var(--surface-3)', border: '1px solid var(--border-strong)' }}
          />
          <span className="t-label mt-2 !text-[10.5px]">Baseline</span>
        </div>
      </div>

      {label && (
        <div className="flex-1 space-y-2 pb-1">
          <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style={{ background: 'var(--danger-tint)', color: 'var(--danger-strong)' }}
          >
            {ratio}× baseline rate
          </span>
          <p className="text-[13px] text-[var(--text-2)] leading-relaxed">{label}</p>
        </div>
      )}
    </div>
  )
}

export function CountedColumns({ data, valueKey = 'checks', labelKey = 'd', rows = 12, color = 'var(--brand)', unitLabel }) {
  const [hoverIdx, setHoverIdx] = useState(null)
  const max = Math.max(...data.map((d) => d[valueKey]), 1)
  const unit = Math.ceil(max / rows)

  return (
    <div>
      <div className="pt-8">
        <div className="flex items-end gap-2" style={{ height: rows * 13 }}>
          {data.map((d, i) => {
            const lit = Math.max(1, Math.round(d[valueKey] / unit))
            const last = i === data.length - 1
            const active = hoverIdx === i
            const tipPos =
              i === 0
                ? 'left-0'
                : i === data.length - 1
                  ? 'right-0'
                  : 'left-1/2 -translate-x-1/2'
            return (
              <div
                key={d[labelKey]}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                className="flex-1 flex flex-col justify-end gap-[2px] group relative cursor-default"
              >
                {active && (
                  <span
                    className={`pointer-events-none absolute -top-7 ${tipPos} text-[11px] font-semibold tnum whitespace-nowrap px-2 py-0.5 rounded-full z-20 shadow-md`}
                    style={{ background: 'var(--text)', color: '#fff' }}
                  >
                    {d[labelKey]} · {d[valueKey].toLocaleString('en-IN')}
                  </span>
                )}
              {Array.from({ length: rows }).map((_, r) => {
                const on = r >= rows - lit
                return (
                  <span
                    key={r}
                    className="block w-full transition-colors duration-150"
                    style={{
                      height: 11,
                      borderRadius: 3,
                      background: on ? (last || active ? color : '#B9D6C0') : 'var(--surface-3)',
                    }}
                  />
                )
              })}
            </div>
          )
        })}
        </div>
      </div>
      <div className="flex gap-2 mt-2.5">
        {data.map((d, i) => (
          <span
            key={d[labelKey]}
            className="flex-1 text-[10.5px] text-center tnum truncate"
            style={{
              color: hoverIdx === i ? 'var(--text)' : 'var(--text-3)',
              fontWeight: hoverIdx === i ? 600 : 400,
            }}
          >
            {d[labelKey]}
          </span>
        ))}
      </div>
      {unitLabel && <p className="text-[11px] text-[var(--text-3)] mt-2">{unitLabel.replace('{unit}', unit.toLocaleString('en-IN'))}</p>}
    </div>
  )
}
