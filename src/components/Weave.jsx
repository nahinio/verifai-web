import { useEffect, useRef, useState } from 'react'

/**
 * The mechanism, drawn.
 *
 * Each cell is one thread: one check landing somewhere in Bangladesh. Cells
 * fill as claims arrive. One cell strikes alarm red when a second claim lands
 * on a thread that was already taken, which is the whole product in one
 * gesture. This is the page's single authored motion, not a decorative loop:
 * it runs once through a composed sequence and then holds.
 */

const DISTRICTS = ['Dhaka', 'Chattogram', 'Sylhet', 'Narayanganj', 'Gazipur', 'Rajshahi', 'Khulna', 'Cumilla', 'Barishal', 'Rangpur', 'Mymensingh', 'Bogura']

// A stable pseudo-random so the woven ground is the same on every render and
// never flickers between a server-rendered and a client-rendered pass.
function seededFill(total, collisionAt) {
  const cells = Array(total).fill(0)
  let s = 0x2f6e2b1
  for (let i = 0; i < total; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    const r = s / 0xffffffff
    if (i === collisionAt) continue
    if (r > 0.935) cells[i] = 2
    else if (r > 0.42) cells[i] = 1
  }
  return cells
}

export default function Weave({ cols = 18, rows = 14, collisionAt = 112, onCollision, compact = false }) {
  const total = cols * rows
  // The last thirty days are already woven when the page arrives, so the
  // field never reads as a missing element. Live claims land on top of it.
  // The collision is already struck on arrival: alert CA-0096 happened on
  // 1 December, so it is history, not something the page waits to perform.
  const [cells, setCells] = useState(() => {
    const c = seededFill(total, collisionAt)
    c[collisionAt] = 3
    return c
  })
  const [struck, setStruck] = useState(false)
  const [now, setNow] = useState(null)
  const timers = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setCells((c) => { const next = [...c]; next[collisionAt] = 3; return next })
      setStruck(true)
      setNow({ index: collisionAt, district: 'Sylhet', at: Date.now() })
      return
    }

    // The empty threads still open, in arrival order: new claims landing now.
    const open = []
    const base = seededFill(total, collisionAt)
    for (let i = 0; i < total; i++) if (base[i] === 0 && i !== collisionAt) open.push(i)
    for (let i = open.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[open[i], open[j]] = [open[j], open[i]]
    }
    const landing = open.slice(0, Math.floor(open.length * 0.45))

    landing.forEach((idx, n) => {
      const progress = n / Math.max(landing.length, 1)
      const delay = 260 + Math.pow(progress, 0.7) * 2200
      timers.current.push(setTimeout(() => {
        setCells((c) => { const next = [...c]; next[idx] = n % 11 === 0 ? 2 : 1; return next })
        // The running position: the thread that just landed, and where.
        setNow({ index: idx, district: DISTRICTS[(idx * 7) % DISTRICTS.length], at: Date.now() })
      }, delay))
    })

    timers.current.push(setTimeout(() => {
      setStruck(true)
      onCollision?.()
    }, 2600))

    return () => { timers.current.forEach(clearTimeout); timers.current = [] }
  }, [total, collisionAt, onCollision])

  const filled = cells.filter((c) => c > 0).length

  return (
    <div>
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))`, gap: compact ? 2 : 3 }}
        role="img"
        aria-label={`Live weave of checks landing across Bangladesh. ${filled} of ${total} threads claimed, one thread claimed twice.`}
      >
        {cells.map((v, i) => (
          <span
            key={i}
            className="block"
            style={{
              aspectRatio: '1',
              background:
                v === 0 ? 'rgba(21,24,27,0.055)'
                : v === 1 ? 'var(--brand)'
                : v === 2 ? 'var(--warn)'
                : 'var(--danger)',
              outline: v === 3 ? '1.5px solid var(--danger)'
                : now?.index === i ? '1.5px solid var(--text)' : 'none',
              outlineOffset: v === 3 ? '3px' : now?.index === i ? '2px' : '0',
              transition: 'background 260ms cubic-bezier(0.16,1,0.3,1), outline-offset 420ms cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        ))}
      </div>
      {/* The running position. The ticker always says where now is. */}
      <p className="mt-3 flex items-center gap-2 text-[11.5px] text-[var(--text-3)] tnum" aria-live="off">
        <span className="h-[7px] w-[7px] shrink-0" style={{ background: now ? 'var(--text)' : 'var(--surface-3)' }} aria-hidden="true" />
        {now ? (
          <>
            <span className="font-medium text-[var(--text-2)]">Now</span>
            <span>{now.district}</span>
            <span className="text-[var(--text-3)]">
              thread {String(now.index).padStart(3, '0')}
            </span>
          </>
        ) : (
          <span className="text-[var(--text-3)]">Waiting for the next claim</span>
        )}
      </p>
      <p className="sr-only">
        {struck ? 'A second claim has landed on a thread that was already taken.' : 'Threads are filling.'}
      </p>
    </div>
  )
}

export function WeaveLegend({ lang = 'en' }) {
  const items = lang === 'bn'
    ? [['var(--brand)', 'একবার দাবিকৃত'], ['var(--warn)', 'প্রথম দাবিদার'], ['var(--danger)', 'একই সুতায় দ্বিতীয় দাবি']]
    : [['var(--brand)', 'Claimed once'], ['var(--warn)', 'Verified first claim'], ['var(--danger)', 'Second claim, same thread']]
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-[var(--text-3)]">
      {items.map(([c, label]) => (
        <li key={label} className="flex items-center gap-2">
          <span className="h-[9px] w-[9px] shrink-0" style={{ background: c }} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  )
}

export { DISTRICTS }
