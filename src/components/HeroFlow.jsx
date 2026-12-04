import { Link } from 'react-router-dom'

const NODES = {
  brand: {
    title: 'Brand',
    sub: 'Coded packs',
    img: '/flow/brand-cut.webp',
    iw: 220,
    ih: 191,
    to: '/brand',
    tone: 'var(--brand)',
    w: 'w-[86px] lg:w-[106px]',
  },
  importer: {
    title: 'Importer',
    sub: 'Customs reg',
    img: '/flow/importer-cut.webp',
    iw: 220,
    ih: 202,
    to: '/brand',
    tone: 'var(--blue)',
    w: 'w-[86px] lg:w-[106px]',
  },
  distributor: {
    title: 'Supply Chain',
    sub: 'Carton scan',
    img: '/flow/distributor-cut.webp',
    iw: 220,
    ih: 216,
    to: '/distributor',
    tone: 'var(--brand)',
    w: 'w-[86px] lg:w-[106px]',
  },
  regulator: {
    title: 'Regulator',
    sub: 'DGDA',
    img: '/flow/regulator-cut.webp',
    iw: 220,
    ih: 210,
    to: '/dgda',
    tone: 'var(--blue)',
    w: 'w-[86px] lg:w-[106px]',
  },
  user: {
    title: 'Buyer',
    sub: 'Scan & claim',
    img: '/flow/user-cut.webp',
    iw: 188,
    ih: 207,
    to: '/buyer',
    tone: 'var(--brand)',
    w: 'w-[78px] lg:w-[94px]',
  },
}

/* Exact isometric grid math (core 1320 x 360, spilling full-bleed on wide screens) */
const X0 = -205
const Y0 = 180
const UX = 170
const UY = 86
const VX = 170
const VY = -86

function pt(i, j) {
  return [X0 + i * UX + j * VX, Y0 + i * UY + j * VY]
}

function blockPoly(i, j, pad = 0.068) {
  const corners = [
    pt(i + pad, j + pad),
    pt(i + pad, j + 1 - pad),
    pt(i + 1 - pad, j + 1 - pad),
    pt(i + 1 - pad, j + pad),
  ]
  return corners.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

function roadPath(coords, r = 0.14) {
  const pts = coords.map(([i, j]) => pt(i, j))
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let k = 1; k < pts.length - 1; k++) {
    const [x0, y0] = pts[k - 1]
    const [x1, y1] = pts[k]
    const [x2, y2] = pts[k + 1]
    const ax = x1 + (x0 - x1) * r
    const ay = y1 + (y0 - y1) * r
    const bx = x1 + (x2 - x1) * r
    const by = y1 + (y2 - y1) * r
    d += ` L ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`
  }
  const last = pts[pts.length - 1]
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`
  return d
}

// Fill the entire wide viewport (from ultrawide left to ultrawide right) with uniform isometric blocks
// extending gently below y=360 so the Hero tiles fade cleanly behind the HowItWorks header
const ALL_BLOCKS = (() => {
  const list = []
  for (let i = -6; i <= 14; i++) {
    for (let j = -10; j <= 11; j++) {
      const [cx, cy] = pt(i + 0.5, j + 0.5)
      if (cx >= -900 && cx <= 2220 && cy >= -110 && cy <= 700) {
        list.push([i, j])
      }
    }
  }
  return list
})()

const BLOCK_FILL = {
  '0,1': '#EAF5EC', // Brand
  '1,0': '#E9F2FC', // Importer
  '2,2': '#EEF1F3', // Distributor
  '3,4': '#E9F2FC', // Regulator
  '4,3': '#EAF5EC', // Buyer
  '1,1': '#F1F5F1',
  '3,2': '#F1F5F1',
}

function MapNode({ node }) {
  return (
    <Link
      to={node.to}
      aria-label={`${node.title}: ${node.sub}`}
      className="group pointer-events-auto relative flex flex-col items-center focus-visible:outline-none"
    >
      <img
        src={node.img}
        alt={node.title}
        width={node.iw}
        height={node.ih}
        className={`${node.w} h-auto block select-none transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]`}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />

      {/* Always-visible minimal label pill tucked cleanly inside the block */}
      <span
        className="-mt-1 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] leading-tight transition-colors duration-200 group-hover:border-[var(--brand)] flex items-center gap-1.5"
        style={{ boxShadow: 'var(--sh-sm)' }}
      >
        <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: node.tone }} />
        <span className="font-semibold text-[var(--text)]">{node.title}</span>
        <span className="hidden xl:inline text-[var(--text-3)]">· {node.sub}</span>
      </span>
    </Link>
  )
}

/**
 * Full-bleed isometric supply-chain landscape.
 * The 5 entities stay anchored inside their dedicated 1320x360 center blocks
 * while surrounding isometric parcels fill wide screens edge-to-edge.
 */
export function HeroLandscape() {
  const routeBrand = roadPath([[1, 1.5], [1, 2], [2, 2]])
  const routeImporter = roadPath([[1.5, 1], [2, 1], [2, 2]])
  const routeMainSupply = roadPath([[2, 2], [3, 2], [3, 3]])
  const routeToBuyer = roadPath([[3, 3], [4, 3], [4, 3.5]])
  const routeToReg = roadPath([[3, 3], [3, 4], [3.5, 4]])

  const [bEdgeX, bEdgeY] = pt(1, 1.5)
  const [iEdgeX, iEdgeY] = pt(1.5, 1)
  const [mergeX, mergeY] = pt(2, 2)
  const [distStopX, distStopY] = pt(3, 3)
  const [regInX, regInY] = pt(3.5, 4)
  const [buyerEdgeX, buyerEdgeY] = pt(4, 3.5)

  return (
    <div className="relative w-full overflow-x-clip">
      {/* Desktop / Tablet Isometric Landscape (>= 768px) */}
      <div className="hidden md:block relative w-full max-w-[1320px] mx-auto aspect-[1320/360]">
        {/* Artwork window is twice the node box so the isometric field reaches both
            viewport edges. Same aspect ratio, so scale and alignment are unchanged. */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[200%]">
        <svg
          viewBox="-660 0 2640 360"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Allow isometric parcels to extend below y=360 so they blend seamlessly into HowItWorks */}
            <clipPath id="map-band">
              <rect x="-1200" y="0" width="3720" height="640" />
            </clipPath>
          </defs>

          <g clipPath="url(#map-band)">
            {/* Full-bleed background rect extending beyond 1320px */}
            <rect x="-1200" y="0" width="3720" height="640" fill="var(--bg)" />

            {/* Uniform isometric parcels filling wide screens completely */}
            {ALL_BLOCKS.map(([i, j]) => {
              const key = `${i},${j}`
              return (
                <polygon
                  key={key}
                  points={blockPoly(i, j, 0.068)}
                  fill={BLOCK_FILL[key] || '#F3F4F3'}
                />
              )
            })}

            {/* Minimal dashed lines strictly along white road centerlines */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path
                d={routeBrand}
                stroke="#15803D"
                strokeWidth="1.9"
                strokeDasharray="5 6"
                strokeOpacity="0.8"
              />
              <path
                d={routeImporter}
                stroke="#3D63DD"
                strokeWidth="1.9"
                strokeDasharray="5 6"
                strokeOpacity="0.8"
              />
              <path
                d={routeMainSupply}
                stroke="#14171C"
                strokeWidth="1.95"
                strokeDasharray="5 6"
                strokeOpacity="0.75"
              />
              <path
                d={routeToBuyer}
                stroke="#15803D"
                strokeWidth="1.95"
                strokeDasharray="5 6"
                strokeOpacity="0.82"
              />
              <path
                d={routeToReg}
                stroke="#3D63DD"
                strokeWidth="1.75"
                strokeDasharray="4 6"
                strokeOpacity="0.7"
              />
            </g>

            {/* Clean junction & block-edge dots */}
            <circle cx={bEdgeX} cy={bEdgeY} r="3.5" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.8" />
            <circle cx={iEdgeX} cy={iEdgeY} r="3.5" fill="#FFFFFF" stroke="#3D63DD" strokeWidth="1.8" />
            <circle cx={mergeX} cy={mergeY} r="5" fill="#15803D" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx={distStopX} cy={distStopY} r="4" fill="#FFFFFF" stroke="#14171C" strokeWidth="2" />
            <circle cx={regInX} cy={regInY} r="3.5" fill="#FFFFFF" stroke="#3D63DD" strokeWidth="1.8" />
            <circle cx={buyerEdgeX} cy={buyerEdgeY} r="5" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.4" />
          </g>
        </svg>
        </div>

        {/* Full-bleed top soft fade + upper-center pocket behind the Verify bar */}
        <div
          className="pointer-events-none absolute -inset-x-[1100px] top-0 h-[76px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--bg) 8%, rgba(251,251,250,0.7) 48%, rgba(251,251,250,0) 100%)',
          }}
          aria-hidden="true"
        />

        {/* 5 Larger Isometric Nodes anchored cleanly inside their dedicated plots */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hover:z-40" style={{ left: '10.23%', top: '26.11%' }}>
          <MapNode node={NODES.brand} />
        </div>

        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hover:z-40" style={{ left: '10.23%', top: '73.89%' }}>
          <MapNode node={NODES.importer} />
        </div>

        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hover:z-40" style={{ left: '48.86%', top: '50.00%' }}>
          <MapNode node={NODES.distributor} />
        </div>

        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hover:z-40" style={{ left: '87.50%', top: '26.11%' }}>
          <MapNode node={NODES.regulator} />
        </div>

        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hover:z-40" style={{ left: '87.50%', top: '73.89%' }}>
          <MapNode node={NODES.user} />
        </div>
      </div>

      {/* Mobile Compact Isometric Map (< 768px) */}
      <div className="md:hidden px-4 pb-8 pt-2">
        <div
          className="relative rounded-[16px] border border-[var(--border)] overflow-hidden p-4"
          style={{ background: '#FFFFFF' }}
        >
          <svg
            viewBox="0 0 360 170"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polygon points="-20,55 140,-10 220,30 60,95" fill="#F2F4F3" />
            <polygon points="150,105 340,20 390,60 200,145" fill="#EAF5EC" />
            <polygon points="-20,135 90,85 150,125 40,185" fill="#E9F2FC" />
            <path d="M 62 52 L 142 86 L 62 122" fill="none" stroke="#15803D" strokeWidth="1.6" strokeDasharray="4 5" />
            <path d="M 142 86 L 235 55 L 302 112" fill="none" stroke="#14171C" strokeWidth="1.6" strokeDasharray="4 5" />
            <circle cx="142" cy="86" r="4" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 grid grid-cols-3 gap-3 items-center justify-items-center py-2">
            {[NODES.brand, NODES.distributor, NODES.regulator, NODES.importer, NODES.user].map((n, i) => (
              <Link
                key={n.title}
                to={n.to}
                className={`group relative flex flex-col items-center ${i === 3 ? 'col-start-1' : i === 4 ? 'col-start-3' : ''}`}
              >
                <img src={n.img} alt={n.title} width={n.iw} height={n.ih} className="w-16 h-16 object-contain" loading="eager" decoding="async" />
                <span
                  className="mt-1 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text)]"
                >
                  {n.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
