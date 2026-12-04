/**
 * Blueprint line art, drawn rather than sourced.
 *
 * One technique throughout: a 1.1px stroke in blueprint blue, flat tints
 * inside the line, 45 degree hatching for solid mass, monospace labels on
 * leader lines, and corner brackets. No gradients, no glass, no photography.
 */

const INK = '#3D63DD'
const INK_SOFT = '#9DB2F0'
const FILL = '#EDF1FD'
const FILL_2 = '#DCE5FB'

export function BlueprintFrame({ children, label, fig, viewBox = '0 0 1200 620', className = '', height }) {
  return (
    <figure className={`relative ${className}`} style={{ margin: 0 }}>
      <svg viewBox={viewBox} className="w-full h-auto" style={height ? { height } : undefined} role="img" aria-label={label}>
        <defs>
          <pattern id="bp-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="#E6EBF8" strokeWidth="0.8" />
          </pattern>
          <pattern id="bp-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke={INK_SOFT} strokeWidth="1.1" />
          </pattern>
          <pattern id="bp-hatch-dense" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="4.5" stroke={INK_SOFT} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bp-grid)" />
        {children}
      </svg>
      {fig && (
        <figcaption className="absolute left-0 top-0 t-mono text-[10px] tracking-[0.18em]" style={{ color: INK_SOFT, writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          {fig}
        </figcaption>
      )}
    </figure>
  )
}

/** A leader line with a monospace label, as a technical drawing annotates. */
export function Callout({ x, y, tx, ty, text, anchor = 'end', align = 'left' }) {
  // An elbow: out from the label, across, then into the part it points at.
  const mid = align === 'left' ? tx + (x - tx) * 0.62 : tx - (tx - x) * 0.62
  return (
    <g>
      <path d={`M${tx} ${ty} H${mid} V${y} H${x}`} stroke={INK} strokeWidth="1.1" fill="none" strokeLinejoin="round" />
      <path
        d={align === 'left' ? `M${x - 9} ${y - 4} L${x} ${y} L${x - 9} ${y + 4}z` : `M${x + 9} ${y - 4} L${x} ${y} L${x + 9} ${y + 4}z`}
        fill={INK}
      />
      <text
        x={anchor === 'end' ? tx - 10 : tx + 10}
        y={ty + 4}
        textAnchor={anchor}
        className="t-mono"
        fontSize="11.5"
        letterSpacing="0.1em"
        fill={INK}
      >
        {text}
      </text>
    </g>
  )
}

export function Crosshair({ x, y, size = 7, color = INK_SOFT }) {
  return (
    <g stroke={color} strokeWidth="1">
      <line x1={x - size} y1={y} x2={x + size} y2={y} />
      <line x1={x} y1={y - size} x2={x} y2={y + size} />
    </g>
  )
}

export function Corners({ x, y, w, h, len = 22 }) {
  return (
    <g stroke={INK_SOFT} strokeWidth="1.2" fill="none">
      <path d={`M${x} ${y + len} V${y} H${x + len}`} />
      <path d={`M${x + w - len} ${y} H${x + w} V${y + len}`} />
      <path d={`M${x + w} ${y + h - len} V${y + h} H${x + w - len}`} />
      <path d={`M${x + len} ${y + h} H${x} V${y + h - len}`} />
    </g>
  )
}

/* ====================================================================== */
/* The label, annotated. The product's whole mechanism in one drawing.    */
/* ====================================================================== */

export function LabelAnatomy({ className = '' }) {
  return (
    <BlueprintFrame
      className={className}
      viewBox="0 0 1200 600"
      fig="FIG_001"
      label="Technical drawing of a VerifAi security label, showing the QR code, the public serial, the scratch panel and the secret beneath it"
    >
      <Corners x={236} y={40} w={728} h={520} />

      {/* The label body */}
      <rect x={300} y={92} width={600} height={416} rx={18} fill="#fff" stroke={INK} strokeWidth="1.6" />
      <rect x={300} y={92} width={600} height={416} rx={18} fill="url(#bp-hatch)" opacity="0.28" />
      <rect x={318} y={110} width={564} height={380} rx={11} fill="#fff" stroke={INK_SOFT} strokeWidth="1" strokeDasharray="5 4" />

      {/* QR block */}
      <g>
        <rect x={352} y={146} width={168} height={168} rx={8} fill="#fff" stroke={INK} strokeWidth="1.4" />
        {qrCells().map(([cx, cy, s], i) => (
          <rect key={i} x={cx} y={cy} width={s} height={s} fill={INK} opacity={0.82} />
        ))}
      </g>

      {/* Serial, public */}
      <g>
        <rect x={556} y={150} width={300} height={54} rx={7} fill={FILL} stroke={INK} strokeWidth="1.2" />
        <text x={576} y={173} className="t-mono" fontSize="12" letterSpacing="0.14em" fill={INK_SOFT}>SERIAL</text>
        <text x={576} y={194} className="t-mono" fontSize="17" letterSpacing="0.07em" fill={INK} fontWeight="600">
          VFA-HB2611A-000101
        </text>
      </g>

      {/* Scratch panel */}
      <g>
        <rect x={556} y={222} width={300} height={92} rx={7} fill={FILL_2} stroke={INK} strokeWidth="1.4" />
        <rect x={556} y={222} width={300} height={92} rx={7} fill="url(#bp-hatch-dense)" opacity="0.5" />
        {/* a peeled corner, so the secret beneath is visible */}
        <path d="M856 222 L856 268 L800 222z" fill="#fff" stroke={INK} strokeWidth="1.3" />
        <path d="M856 222 L800 222 L843 252z" fill={FILL} stroke={INK} strokeWidth="1.1" />
        <text x={576} y={258} className="t-mono" fontSize="12" letterSpacing="0.14em" fill={INK}>SCRATCH</text>
        <text x={576} y={288} className="t-mono" fontSize="20" letterSpacing="0.1em" fill={INK} fontWeight="600">3KD-82M-QX7</text>
      </g>

      {/* Tamper seal strip */}
      <g>
        <rect x={352} y={338} width={504} height={44} rx={6} fill="#fff" stroke={INK} strokeWidth="1.3" strokeDasharray="7 5" />
        <text x={372} y={366} className="t-mono" fontSize="12.5" letterSpacing="0.16em" fill={INK_SOFT}>
          TAMPER SEAL / ONE-TIME CLAIM
        </text>
      </g>

      {/* Registration line */}
      <g>
        <line x1={352} y1={414} x2={856} y2={414} stroke={INK_SOFT} strokeWidth="1" />
        <text x={352} y={442} className="t-mono" fontSize="12" letterSpacing="0.1em" fill={INK_SOFT}>DGDA/COS/2025/01234</text>
        <text x={856} y={442} textAnchor="end" className="t-mono" fontSize="12" letterSpacing="0.1em" fill={INK_SOFT}>EXP 11/2028</text>
      </g>

      {/* Callouts */}
      <Callout x={352} y={230} tx={236} ty={190} text="QR CODE" />
      <Callout x={556} y={176} tx={236} ty={120} text="SERIAL, PUBLIC" />
      <Callout x={900} y={268} tx={1004} ty={214} text="SCRATCH PANEL" anchor="start" align="right" />
      <Callout x={900} y={290} tx={1004} ty={338} text="SECRET, ONE CLAIM" anchor="start" align="right" />
      <Callout x={352} y={360} tx={236} ty={430} text="TAMPER SEAL" />
      <Callout x={900} y={414} tx={1004} ty={470} text="DGDA REG. NUMBER" anchor="start" align="right" />

      <Crosshair x={300} y={92} />
      <Crosshair x={900} y={92} />
      <Crosshair x={300} y={508} />
      <Crosshair x={900} y={508} />

      <text x={1160} y={60} textAnchor="end" className="t-mono" fontSize="10.5" letterSpacing="0.2em" fill={INK_SOFT}>
        [ VERIFAI LABEL ]
      </text>
    </BlueprintFrame>
  )
}

function qrCells() {
  // A deterministic QR-like block, drawn not generated.
  const out = []
  const ox = 352 + 14
  const oy = 146 + 14
  const n = 14
  const s = 10
  let seed = 0x9e3779b9
  const finder = (gx, gy) => (gx < 4 && gy < 4) || (gx > n - 5 && gy < 4) || (gx < 4 && gy > n - 5)
  for (let gy = 0; gy < n; gy++) {
    for (let gx = 0; gx < n; gx++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const r = seed / 0xffffffff
      let on
      if (finder(gx, gy)) {
        const lx = gx < 4 ? gx : n - 1 - gx
        const ly = gy < 4 ? gy : n - 1 - gy
        on = lx === 0 || ly === 0 || (lx === 2 && ly === 2) || (lx === 2 && ly <= 2) || (ly === 2 && lx <= 2)
      } else {
        on = r > 0.52
      }
      if (on) out.push([ox + gx * s, oy + gy * s, s - 1.6])
    }
  }
  return out
}

/* ====================================================================== */
/* Three step drawings for the flow                                        */
/* ====================================================================== */

function StepFrame({ children, label }) {
  return (
    <svg viewBox="0 0 240 170" className="w-full h-auto" role="img" aria-label={label}>
      <defs>
        <pattern id="sg" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#EDF1FD" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="240" height="170" fill="url(#sg)" />
      {children}
    </svg>
  )
}

export function StepScan() {
  return (
    <StepFrame label="A phone scanning the QR code on a product">
      {/* product box */}
      <g>
        <rect x={26} y={44} width={74} height={100} rx={8} fill={FILL} stroke={INK} strokeWidth="1.4" />
        <rect x={26} y={44} width={74} height={100} rx={8} fill="url(#bp-hatch)" opacity="0.25" />
        <rect x={38} y={60} width={50} height={30} rx={4} fill="#fff" stroke={INK_SOFT} strokeWidth="1" />
        <rect x={44} y={102} width={38} height={28} rx={3} fill="#fff" stroke={INK} strokeWidth="1.2" />
        {[0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (
          ((i + j) % 2 === 0 || i === 0 || j === 3) ? <rect key={`${i}-${j}`} x={47 + i * 8} y={105 + j * 6} width={5} height={4} fill={INK} opacity="0.75" /> : null
        )))}
      </g>
      {/* phone */}
      <g>
        <rect x={132} y={26} width={82} height={132} rx={13} fill="#fff" stroke={INK} strokeWidth="1.6" />
        <rect x={140} y={40} width={66} height={104} rx={7} fill={FILL} stroke={INK_SOFT} strokeWidth="1" />
        <rect x={158} y={30} width={30} height={5} rx={2.5} fill={INK_SOFT} />
        {/* viewfinder corners */}
        <g stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M152 62 V54 H160" /><path d="M186 54 H194 V62" />
          <path d="M194 112 V120 H186" /><path d="M160 120 H152 V112" />
        </g>
        <line x1={152} y1={88} x2={194} y2={88} stroke={INK} strokeWidth="1.6" strokeDasharray="4 3" />
      </g>
      {/* beam */}
      <path d="M104 94 C116 94 118 88 128 88" stroke={INK_SOFT} strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
      <Crosshair x={120} y={20} size={5} />
    </StepFrame>
  )
}

export function StepPhoto() {
  return (
    <StepFrame label="A label being read by the camera, with the registration number extracted">
      <g>
        <rect x={24} y={34} width={96} height={110} rx={8} fill="#fff" stroke={INK} strokeWidth="1.5" />
        <rect x={24} y={34} width={96} height={30} rx={8} fill={FILL_2} stroke={INK} strokeWidth="1.2" />
        <text x={36} y={54} className="t-mono" fontSize="9.5" letterSpacing="0.1em" fill={INK}>LABEL</text>
        {[76, 90, 104, 118].map((y, i) => (
          <line key={y} x1={36} y1={y} x2={i % 2 ? 94 : 108} y2={y} stroke={INK_SOFT} strokeWidth="2.4" strokeLinecap="round" />
        ))}
        {/* scan sweep */}
        <rect x={24} y={86} width={96} height={3} fill={INK} opacity="0.5" />
      </g>
      {/* extracted field */}
      <g>
        <path d="M126 92 H150" stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M150 92 l-7 -4 v8z" fill={INK} />
        <rect x={152} y={62} width={80} height={60} rx={7} fill={FILL} stroke={INK} strokeWidth="1.4" />
        <text x={162} y={82} className="t-mono" fontSize="9" letterSpacing="0.12em" fill={INK_SOFT}>FOUND</text>
        <text x={162} y={98} className="t-mono" fontSize="9.5" fill={INK} fontWeight="600">DGDA/COS/</text>
        <text x={162} y={111} className="t-mono" fontSize="9.5" fill={INK} fontWeight="600">2025/01234</text>
      </g>
      <Crosshair x={132} y={30} size={5} />
    </StepFrame>
  )
}

export function StepReport() {
  return (
    <StepFrame label="A spoken report becoming a structured record">
      {/* mic */}
      <g>
        <rect x={38} y={48} width={26} height={44} rx={13} fill={FILL_2} stroke={INK} strokeWidth="1.5" />
        <path d="M30 84 a21 21 0 0 0 42 0" fill="none" stroke={INK} strokeWidth="1.5" />
        <line x1={51} y1={105} x2={51} y2={118} stroke={INK} strokeWidth="1.5" />
        <line x1={38} y1={118} x2={64} y2={118} stroke={INK} strokeWidth="1.5" />
      </g>
      {/* waveform */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const h = [10, 22, 15, 30, 18, 26, 12, 20][i]
          return <line key={i} x1={88 + i * 9} y1={84 - h / 2} x2={88 + i * 9} y2={84 + h / 2} opacity={0.35 + (i % 3) * 0.22} />
        })}
      </g>
      {/* record */}
      <g>
        <path d="M166 84 H178" stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
        <path d="M178 84 l-7 -4 v8z" fill={INK} />
        <rect x={180} y={44} width={54} height={80} rx={7} fill="#fff" stroke={INK} strokeWidth="1.4" />
        <rect x={180} y={44} width={54} height={18} rx={7} fill={FILL} stroke={INK} strokeWidth="1.1" />
        <text x={188} y={57} className="t-mono" fontSize="8.5" letterSpacing="0.1em" fill={INK}>R-0412</text>
        {[76, 88, 100, 112].map((y, i) => (
          <line key={y} x1={189} y1={y} x2={i % 2 ? 216 : 226} y2={y} stroke={INK_SOFT} strokeWidth="2.2" strokeLinecap="round" />
        ))}
      </g>
      <Crosshair x={150} y={32} size={5} />
    </StepFrame>
  )
}

/** The dashed connector between steps, as in a process diagram. */
export function StepConnector({ flip = false }) {
  return (
    <svg viewBox="0 0 120 40" className="w-full h-10" aria-hidden="true">
      <path
        d={flip ? 'M4 10 C36 10 36 30 60 30 C84 30 84 10 116 10' : 'M4 30 C36 30 36 10 60 10 C84 10 84 30 116 30'}
        fill="none"
        stroke={INK_SOFT}
        strokeWidth="1.8"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ====================================================================== */
/* Small inline drawings used inside bento cells                           */
/* ====================================================================== */

export function MiniChain() {
  return (
    <svg viewBox="0 0 260 96" className="w-full h-auto" role="img" aria-label="Brand to distributor to shop to buyer">
      {['BRAND', 'DIST', 'SHOP', 'BUYER'].map((n, i) => (
        <g key={n}>
          <rect x={8 + i * 64} y={30} width={50} height={34} rx={7} fill={i === 3 ? FILL_2 : '#fff'} stroke={INK} strokeWidth="1.3" />
          <text x={33 + i * 64} y={51} textAnchor="middle" className="t-mono" fontSize="9" letterSpacing="0.08em" fill={INK}>{n}</text>
          {i < 3 && <path d={`M${58 + i * 64} 47 H${72 + i * 64}`} stroke={INK_SOFT} strokeWidth="1.4" strokeDasharray="3 3" />}
        </g>
      ))}
      <Crosshair x={130} y={14} size={4} />
    </svg>
  )
}

export function MiniCollision() {
  return (
    <svg viewBox="0 0 260 110" className="w-full h-auto" role="img" aria-label="One serial claimed in two districts">
      <circle cx={62} cy={44} r={15} fill={FILL} stroke={INK} strokeWidth="1.4" />
      <circle cx={198} cy={44} r={15} fill="#FDECEC" stroke="#CC3B30" strokeWidth="1.4" />
      <path d="M77 44 H183" stroke={INK_SOFT} strokeWidth="1.4" strokeDasharray="5 4" />
      <path d="M130 30 v28" stroke="#CC3B30" strokeWidth="1.6" />
      <path d="M124 36 l12 -12 M124 24 l12 12" stroke="#CC3B30" strokeWidth="1.8" strokeLinecap="round" />
      <text x={62} y={78} textAnchor="middle" className="t-mono" fontSize="9" fill={INK}>DHAKA</text>
      <text x={62} y={92} textAnchor="middle" className="t-mono" fontSize="8.5" fill={INK_SOFT}>28 NOV</text>
      <text x={198} y={78} textAnchor="middle" className="t-mono" fontSize="9" fill="#CC3B30">SYLHET</text>
      <text x={198} y={92} textAnchor="middle" className="t-mono" fontSize="8.5" fill={INK_SOFT}>1 DEC</text>
    </svg>
  )
}

export { INK, INK_SOFT, FILL, FILL_2 }
