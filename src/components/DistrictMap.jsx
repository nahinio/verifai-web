import { useState } from 'react'
import seed from '../data/seed.json'

/**
 * Bangladesh, drawn as a warp field rather than a cartographic map: districts
 * sit at their real relative positions on the national grid, and each one is a
 * block of threads whose weight carries the layer's value. A pale geographic
 * outline keeps it readable as a country.
 */

// A simplified Bangladesh silhouette: the north-west panhandle, the Sylhet
// bulge north-east, the Chittagong strip running south-east, and the delta
// coast along the bottom. Generalised, and only ever a backdrop for the data.
const OUTLINE = 'M33 3 L39 7 L44 5 L47 11 L53 9 L57 14 L55 20 L60 22 L64 19 L68 23 L74 20 L79 22 L86 20 L88 26 L84 31 L79 33 L76 39 L71 42 L72 48 L69 54 L72 59 L70 65 L74 70 L79 74 L82 82 L81 93 L76 96 L72 90 L70 81 L65 78 L59 82 L52 84 L45 86 L38 84 L31 85 L25 81 L21 74 L19 66 L21 58 L18 50 L20 42 L17 35 L21 28 L19 21 L24 15 L27 8 Z'

// A collision is alarm red wherever it appears, on the landing weave and on
// every map, because it is one event with one meaning. Banned detections take
// the warp ink: they are a standing fact of the registry, not a live strike.
const LAYERS = {
  banned: { key: 'banned', label: 'Banned checks', color: 'var(--danger)' },
  clones: { key: 'clones', label: 'Clones', color: 'var(--warn)' },
  harm:   { key: 'harm',   label: 'Harm reports', color: 'var(--warn)' },
  checks: { key: 'checks', label: 'All checks', color: 'var(--brand)' },
}

export default function DistrictMap({ layer = 'banned', onSelect, selected, height = 400, districts = seed.districts, compact = false }) {
  const [hover, setHover] = useState(null)
  const L = LAYERS[layer] || LAYERS.banned
  const max = Math.max(...districts.map((d) => d[L.key] || 0), 1)

  return (
    <div className="relative" style={{ height }}>
      <svg viewBox="0 0 110 100" className="h-full w-full" role="img" aria-label={`Bangladesh district map, layer: ${L.label}`}>
        <defs>
          <pattern id="warpfield" width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="M0 0V3M0 0H3" stroke="rgba(20,23,20,0.07)" strokeWidth="0.3" fill="none" />
          </pattern>
        </defs>
        <path d={OUTLINE} fill="url(#warpfield)" stroke="var(--border)" strokeWidth="0.5" />
        {districts.map((d) => {
          const v = d[L.key] || 0
          const w = Math.max(3.2, Math.sqrt(v / max) * 11)
          const isSel = selected === d.name
          const isHov = hover === d.name
          return (
            <g key={d.name}>
              <rect
                x={d.x - w / 2} y={d.y - w / 2} width={w} height={w}
                rx="0.8"
                fill={L.color}
                fillOpacity={isSel || isHov ? 0.95 : 0.22 + (v / max) * 0.6}
                stroke={isSel ? 'var(--text)' : 'none'} strokeWidth="0.6"
                style={{ cursor: onSelect ? 'pointer' : 'default', transition: 'fill-opacity 180ms' }}
                onMouseEnter={() => setHover(d.name)}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect?.(d)}
              />
              {!compact && (isSel || isHov || v / max > 0.45) && (
                <text x={d.x} y={d.y - w / 2 - 1.6} textAnchor="middle" fontSize="2.7" fill="var(--text-2)" fontWeight="500">
                  {d.name}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {hover && (
        <div
          className="pointer-events-none absolute left-3 bottom-3 card px-3 py-2"
          style={{ minWidth: 140 }}
        >
          <div className="text-[12.5px] font-semibold">{hover}</div>
          <div className="t-label mt-1 !text-[10px]">{L.label}</div>
          <div className="tnum text-[18px] font-semibold mt-0.5" style={{ color: L.color }}>
            {(districts.find((d) => d.name === hover)?.[L.key] ?? 0).toLocaleString('en-IN')}
          </div>
        </div>
      )}
    </div>
  )
}

export function MapLayers({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.values(LAYERS).filter((l) => l.key !== 'checks').map((l) => {
        const active = value === l.key
        return (
          <button
            key={l.key}
            onClick={() => onChange(l.key)}
            className="h-8 px-3.5 rounded-full text-[13px] font-medium flex items-center gap-2 transition-all"
            style={{
              border: '1px solid', borderColor: active ? 'var(--text)' : 'var(--border)',
              background: active ? 'var(--text)' : 'var(--surface)',
              color: active ? '#fff' : 'var(--text-2)',
            }}
          >
            <span className="h-[8px] w-[8px] rounded-full" style={{ background: l.color }} aria-hidden="true" />
            {l.label}
          </button>
        )
      })}
    </div>
  )
}

export { LAYERS }
