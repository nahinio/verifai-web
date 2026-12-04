/**
 * Placeholder product imagery, drawn rather than faked.
 *
 * Every one of these is a line drawing in the world's own technique: strokes
 * carry the form, SVG hatching carries the tone, and colour sits inside the
 * line as a flat dyed field. They are placeholders by intent, and each has a
 * generation prompt recorded in docs/PLACEHOLDER-IMAGES.md so the user can
 * drop a real photograph in without touching the layout.
 */

const CONTAINERS = {
  toner:        { w: 46, h: 96, neck: 16, cap: 12, shoulder: 8 },
  sunscreen:    { w: 38, h: 92, neck: 14, cap: 14, shoulder: 18 },
  moisturiser:  { w: 60, h: 54, neck: 34, cap: 10, shoulder: 4 },
  'cream-jar':  { w: 62, h: 48, neck: 40, cap: 9, shoulder: 3 },
  'cream-tube': { w: 40, h: 92, neck: 15, cap: 11, shoulder: 34 },
  gel:          { w: 58, h: 52, neck: 32, cap: 10, shoulder: 4 },
  facewash:     { w: 42, h: 94, neck: 14, cap: 13, shoulder: 26 },
  soap:         { w: 72, h: 46, neck: 72, cap: 0, shoulder: 0 },
}

export default function ProductShot({
  kind = 'toner',
  tone = '#8E9A8E',
  size = 120,
  banned = false,
  label,
  className = '',
}) {
  const c = CONTAINERS[kind] || CONTAINERS.toner
  const id = `hatch-${kind}-${banned ? 'b' : 'n'}`
  const stroke = banned ? 'var(--danger)' : 'var(--text)'
  const fill = banned ? 'var(--danger)' : tone

  const x = (100 - c.w) / 2
  const topY = 100 - c.h - 2
  const bodyTop = topY + c.cap + (c.shoulder ? 0 : 0)

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={label ? `Drawn placeholder of ${label}` : 'Drawn product placeholder'}
    >
      <defs>
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <line x1="0" y1="0" x2="0" y2="4" stroke={fill} strokeWidth="1.15" opacity="0.5" />
        </pattern>
      </defs>

      {/* shelf line */}
      <line x1="8" y1="98" x2="92" y2="98" stroke={stroke} strokeWidth="1.1" opacity="0.35" />

      {kind === 'soap' ? (
        <>
          <rect x={x} y={100 - c.h - 2} width={c.w} height={c.h} fill={`url(#${id})`} stroke={stroke} strokeWidth="1.5" />
          <rect x={x + 7} y={100 - c.h + 5} width={c.w - 14} height={c.h - 16} fill="var(--surface)" stroke={stroke} strokeWidth="1.1" />
          <line x1={x + 13} y1={100 - c.h + 16} x2={x + c.w - 13} y2={100 - c.h + 16} stroke={stroke} strokeWidth="1.1" />
          <line x1={x + 13} y1={100 - c.h + 22} x2={x + c.w - 20} y2={100 - c.h + 22} stroke={stroke} strokeWidth="1.1" opacity="0.6" />
        </>
      ) : (
        <>
          {/* cap */}
          <rect x={(100 - c.neck) / 2} y={topY} width={c.neck} height={c.cap} fill={fill} stroke={stroke} strokeWidth="1.5" />
          {/* shoulder */}
          {c.shoulder > 0 && (
            <path
              d={`M${(100 - c.neck) / 2} ${topY + c.cap} L${x} ${topY + c.cap + c.shoulder} L${x + c.w} ${topY + c.cap + c.shoulder} L${(100 + c.neck) / 2} ${topY + c.cap}z`}
              fill={`url(#${id})`} stroke={stroke} strokeWidth="1.5" strokeLinejoin="miter"
            />
          )}
          {/* body */}
          <rect
            x={x} y={topY + c.cap + c.shoulder} width={c.w} height={98 - (topY + c.cap + c.shoulder)}
            fill={`url(#${id})`} stroke={stroke} strokeWidth="1.5"
          />
          {/* label panel, where a real pack carries its registration number */}
          <rect
            x={x + 4} y={topY + c.cap + c.shoulder + 9} width={c.w - 8} height={Math.max(16, (98 - topY - c.cap - c.shoulder) * 0.42)}
            fill="var(--surface)" stroke={stroke} strokeWidth="1.1"
          />
          <line x1={x + 9} y1={topY + c.cap + c.shoulder + 17} x2={x + c.w - 9} y2={topY + c.cap + c.shoulder + 17} stroke={stroke} strokeWidth="1.2" />
          <line x1={x + 9} y1={topY + c.cap + c.shoulder + 22} x2={x + c.w - 14} y2={topY + c.cap + c.shoulder + 22} stroke={stroke} strokeWidth="1" opacity="0.55" />
        </>
      )}

      {banned && (
        <g stroke="var(--danger)" strokeWidth="2.6" strokeLinecap="square">
          <line x1="18" y1="18" x2="82" y2="82" />
          <line x1="82" y1="18" x2="18" y2="82" />
        </g>
      )}
    </svg>
  )
}

export { CONTAINERS }
