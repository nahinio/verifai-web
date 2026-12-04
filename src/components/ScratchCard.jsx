import { useEffect, useRef, useState } from 'react'

/**
 * The scratch panel. A serial is public; the secret under this foil is
 * claimable exactly once, so revealing it is a physical act the interface
 * has to honour. Canvas, because scratching is the point.
 */
export default function ScratchCard({ secret, onRevealed, label, hint }) {
  const canvasRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const drawing = useRef(false)
  const cleared = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)

    // Brass foil, ruled like the rest of the world.
    ctx.fillStyle = '#C9CFC9'
    ctx.fillRect(0, 0, rect.width, rect.height)
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'
    ctx.lineWidth = 1
    for (let x = 0; x < rect.width; x += 6) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, rect.height); ctx.stroke()
    }
    ctx.fillStyle = 'rgba(32,38,32,0.5)'
    ctx.font = '600 11px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText((label || 'SCRATCH HERE').toUpperCase(), rect.width / 2, rect.height / 2 + 4)
    ctx.globalCompositeOperation = 'destination-out'
  }, [])

  function pos(e) {
    const rect = canvasRef.current.getBoundingClientRect()
    const p = e.touches?.[0] || e
    return { x: p.clientX - rect.left, y: p.clientY - rect.top }
  }

  function scratch(e) {
    if (!drawing.current || revealed) return
    e.preventDefault?.()
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = pos(e)
    ctx.beginPath()
    ctx.arc(x, y, 17, 0, Math.PI * 2)
    ctx.fill()
    cleared.current += 1
    if (cleared.current > 26) reveal()
  }

  function reveal() {
    if (revealed) return
    setRevealed(true)
    onRevealed?.(secret)
  }

  return (
    <div>
      <div className="relative h-[76px] select-none overflow-hidden rounded-[10px]" style={{ border: '1px solid var(--border-strong)', background: 'var(--surface)' }}>
        <div className="absolute inset-0 grid place-items-center">
          <span className="t-serial text-[22px] font-semibold tracking-[0.08em]">{secret}</span>
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full cursor-grab touch-none"
            onMouseDown={() => { drawing.current = true }}
            onMouseUp={() => { drawing.current = false }}
            onMouseLeave={() => { drawing.current = false }}
            onMouseMove={scratch}
            onTouchStart={(e) => { drawing.current = true; scratch(e) }}
            onTouchEnd={() => { drawing.current = false }}
            onTouchMove={scratch}
          />
        )}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-[12.5px] text-[var(--text-3)]">{hint}</p>
        {!revealed && (
          <button type="button" onClick={reveal} className="text-[12.5px] underline text-[var(--text-2)] shrink-0">
            Reveal
          </button>
        )}
      </div>
    </div>
  )
}
