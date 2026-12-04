import { useState } from 'react'
import Icon from './Icon'
import seed from '../data/seed.json'

/**
 * Interactive Bangladesh division & district map built over `/bd-divisions.webp`.
 * Supports zoom controls, layer color-coding, proportional hotspot halos,
 * and click/hover inspection without relying on external tile servers.
 */

const LAYERS = {
  banned: { key: 'banned', label: 'Banned checks', color: 'var(--danger-strong)', tint: 'rgba(178, 47, 35, 0.22)' },
  clones: { key: 'clones', label: 'Clones', color: 'var(--warn)', tint: 'rgba(174, 131, 71, 0.24)' },
  harm:   { key: 'harm',   label: 'Harm reports', color: '#D97706', tint: 'rgba(217, 119, 6, 0.22)' },
  checks: { key: 'checks', label: 'All checks', color: 'var(--brand)', tint: 'rgba(21, 128, 61, 0.22)' },
}

// Calibrated percentage positions matching `/bd-divisions.webp` (251x350)
const PIN_POS = {
  Rangpur:     { x: 31, y: 17 },
  Mymensingh:  { x: 49, y: 27 },
  Sylhet:      { x: 78, y: 29 },
  Bogura:      { x: 31, y: 32 },
  Rajshahi:    { x: 19, y: 41 },
  Gazipur:     { x: 52, y: 40 },
  Dhaka:       { x: 48, y: 47 },
  Narayanganj: { x: 55, y: 52 },
  Cumilla:     { x: 65, y: 57 },
  Khulna:      { x: 30, y: 70 },
  Barishal:    { x: 49, y: 72 },
  Chattogram:  { x: 80, y: 70 },
}

export default function DistrictMap({
  layer = 'banned',
  onSelect,
  selected,
  height = 400,
  districts = seed.districts,
  compact = false,
}) {
  const [hover, setHover] = useState(null)
  const [zoom, setZoom] = useState(1)
  const L = LAYERS[layer] || LAYERS.banned
  const max = Math.max(...districts.map((d) => d[L.key] || 0), 1)

  const activeName = hover || selected
  const activeDistrict = activeName ? districts.find((d) => d.name === activeName) : null

  return (
    <div
      className="relative overflow-hidden rounded-[14px] border border-[var(--border)] select-none flex items-center justify-center"
      style={{
        height,
        backgroundColor: '#FFFFFF',
        backgroundImage:
          'linear-gradient(to right, rgba(20, 23, 28, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 23, 28, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      role="img"
      aria-label={`Bangladesh district map, layer: ${L.label}`}
    >
      {/* Zoomable Bangladesh divisions canvas preserving exact 251:350 coordinate space */}
      <div
        className="relative h-[88%] max-w-[90%] transition-transform duration-200 ease-out"
        style={{
          aspectRatio: '251 / 350',
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <img
          src="/bd-divisions.webp"
          width={251}
          height={350}
          alt=""
          aria-hidden="true"
          className="block h-full w-full object-contain pointer-events-none"
          style={{ filter: 'drop-shadow(0 6px 14px rgba(20, 23, 28, 0.07))' }}
        />

        {districts.map((d) => {
          const pos = PIN_POS[d.name] || { x: d.x, y: d.y }
          const v = d[L.key] || 0
          const ratio = v / max
          const dotSize = compact ? Math.max(8, 7 + ratio * 7) : Math.max(10, 9 + ratio * 9)
          const haloSize = dotSize * 2.1
          const isSel = selected === d.name
          const isHov = hover === d.name
          const showLabel = !compact && (isSel || isHov || ratio > 0.55)

          return (
            <button
              key={d.name}
              type="button"
              onClick={() => onSelect?.(d)}
              onMouseEnter={() => setHover(d.name)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(d.name)}
              onBlur={() => setHover(null)}
              aria-label={`${d.name}: ${v} ${L.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none group"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: isSel || isHov ? 30 : Math.round(10 + ratio * 10),
                cursor: onSelect ? 'pointer' : 'default',
              }}
            >
              {/* Soft proportional hotspot halo */}
              <span
                className="block rounded-full transition-transform duration-200 group-hover:scale-125"
                style={{
                  width: haloSize,
                  height: haloSize,
                  background: L.tint,
                }}
              />
              {/* Crisp solid marker dot */}
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-transform duration-150 group-hover:scale-115"
                style={{
                  width: dotSize,
                  height: dotSize,
                  background: L.color,
                  boxShadow: isSel ? `0 0 0 2px var(--text)` : '0 2px 6px rgba(20, 23, 28, 0.22)',
                }}
              />
              {/* Compact district label pill */}
              {showLabel && (
                <span
                  className="pointer-events-none absolute left-1/2 bottom-[calc(100%+4px)] -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[var(--text)]"
                  style={{ boxShadow: '0 2px 8px rgba(20, 23, 28, 0.10)' }}
                >
                  {d.name}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Leaflet-style zoom controls */}
      {!compact && (
        <div
          className="absolute top-3 right-3 z-20 flex flex-col rounded-[10px] border border-[var(--border-strong)] bg-white overflow-hidden"
          style={{ boxShadow: 'var(--sh-sm)' }}
        >
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(1)))}
            aria-label="Zoom in"
            className="h-7 w-7 grid place-items-center text-[var(--text-2)] hover:bg-[var(--surface-3)] hover:text-[var(--text)] transition-colors border-b border-[var(--border)]"
          >
            <Icon name="plus" size={13} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.2).toFixed(1)))}
            aria-label="Zoom out"
            className="h-7 w-7 grid place-items-center text-[var(--text-2)] hover:bg-[var(--surface-3)] hover:text-[var(--text)] transition-colors border-b border-[var(--border)]"
          >
            <Icon name="minus" size={13} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            title="Reset view"
            className="h-7 w-7 grid place-items-center text-[var(--text-3)] hover:bg-[var(--surface-3)] hover:text-[var(--text)] transition-colors"
          >
            <Icon name="refresh" size={11} />
          </button>
        </div>
      )}

      {/* Floating inspector readout on hover or selection */}
      {activeDistrict && (
        <div
          className="pointer-events-none absolute left-3 bottom-3 z-30 rounded-[12px] border border-[var(--border-strong)] bg-white/95 px-3.5 py-2.5 min-w-[152px]"
          style={{ boxShadow: 'var(--sh)' }}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13px] font-semibold text-[var(--text)]">{activeDistrict.name}</span>
            <span className="font-bn text-[12px] text-[var(--text-3)]" lang="bn">{activeDistrict.bn}</span>
          </div>
          <div className="text-[10.5px] text-[var(--text-3)] mt-1">{L.label}</div>
          <div className="tnum text-[19px] font-semibold leading-none mt-1" style={{ color: L.color }}>
            {(activeDistrict[L.key] ?? 0).toLocaleString('en-IN')}
          </div>
        </div>
      )}

      {/* Subtle map scale / legend tag */}
      {!compact && (
        <div className="pointer-events-none absolute right-3 bottom-2.5 z-20 rounded-full bg-white/90 border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-3)]">
          Bangladesh · 8 divisions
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
            type="button"
            onClick={() => onChange(l.key)}
            className="h-8 px-3.5 rounded-full text-[13px] font-medium flex items-center gap-2 transition-all"
            style={{
              border: '1px solid',
              borderColor: active ? 'var(--text)' : 'var(--border)',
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
