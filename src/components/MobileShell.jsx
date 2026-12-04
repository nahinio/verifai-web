import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Icon from './Icon'
import { useDemo } from '../state/demo'
import { Mark, LangToggle, ROLES } from './chrome'

const FRAME_W = 390
const FRAME_H = 844
const BEZEL = 11

/**
 * Mobile apps run full screen below 768px, and inside a phone on wider
 * screens. The phone scales down to whatever height the window actually has,
 * so it is always fully visible without scrolling the page.
 */
export default function MobileShell({ role, children, tabs, tab, onTab, sidePanel }) {
  const { lang, setLang } = useDemo()
  const roleDef = ROLES.find((r) => r.id === role)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    function fit() {
      const avail = window.innerHeight - 64
      setScale(Math.min(1, Math.max(0.52, avail / (FRAME_H + BEZEL * 2))))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const app = (
    <AppFrame tabs={tabs} tab={tab} onTab={onTab} lang={lang}>
      {children}
    </AppFrame>
  )

  return (
    <>
      {/* Phone */}
      <div className="md:hidden h-[100dvh] overflow-hidden">{app}</div>

      {/* Desktop: the device, scaled to fit, with a small panel beside it */}
      <div
        className="hidden md:flex h-screen overflow-hidden items-center justify-center gap-10 px-8 relative"
        style={{ background: 'var(--bg)' }}
      >
        <div
          className="hero-tile-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <Device scale={scale} className="z-10">{app}</Device>

        <aside className="relative z-10 w-[272px] shrink-0 flex flex-col gap-3">
          <Link to="/" className="inline-flex"><Mark size={27} /></Link>
          <div
            className="rounded-[16px] border p-4"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--sh-sm)' }}
          >
            <div
              className="rounded-[12px] border p-3 flex items-center gap-3"
              style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
            >
              <span className="h-11 w-11 rounded-[10px] grid place-items-center shrink-0 bg-white border border-[var(--border)] overflow-hidden">
                <img src={roleDef?.img} alt="" aria-hidden="true" className="h-9 w-9 object-contain" />
              </span>
              <div className="min-w-0">
                <p className="t-label">Viewing</p>
                <p className="text-[15px] font-semibold mt-0.5 truncate">{roleDef?.name.en} app</p>
                <p className="text-[12px] text-[var(--text-3)] truncate">{roleDef?.user}</p>
              </div>
            </div>
            <div className="mt-3.5 pt-3.5 rule-t flex items-center justify-between">
              <span className="t-label">Language</span>
              <LangToggle lang={lang} setLang={setLang} size="sm" />
            </div>
          </div>
          <Link to="/portal" className="btn w-full justify-between rounded-[12px]">
            Switch role <Icon name="arrowRight" size={15} />
          </Link>
          {sidePanel}
        </aside>
      </div>
    </>
  )
}

/**
 * The app itself: a blank top inset where the device's own clock and battery
 * live, the screen, and the tab bar. Shared by the real apps and by the
 * phone shown on the landing page, so the two can never drift apart.
 */
function AppFrame({ children, tabs, tab, onTab, lang, device = false }) {
  return (
    <div className="flex h-full flex-col bg-[var(--bg)] overflow-hidden">
      <StatusBar device={device} />
      <div className="flex-1 min-h-0 scroll-y">{children}</div>
      {tabs && <TabBar tabs={tabs} value={tab} onChange={onTab} lang={lang} device={device} />}
    </div>
  )
}

/** The hardware: bezel, corner radius and shadow, scaled as one piece. */
function Device({ scale, children, className = '', frameH = FRAME_H }) {
  return (
    <div
      className={`relative ${className}`}
      style={{ width: (FRAME_W + BEZEL * 2) * scale, height: (frameH + BEZEL * 2) * scale }}
    >
      <div
        style={{
          width: FRAME_W + BEZEL * 2,
          height: frameH + BEZEL * 2,
          padding: 8,
          background: 'linear-gradient(145deg, #252A32 0%, #15181D 100%)',
          borderRadius: 46,
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 28px 70px rgba(20,23,28,0.22), 0 6px 18px rgba(20,23,28,0.10)',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <div className="h-full w-full overflow-hidden ring-1 ring-white/10" style={{ borderRadius: 38 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

/**
 * One of the apps shown as a phone inside a wider page, at any scale. The
 * frame, the status inset and the tab bar are the same components the real
 * apps use, so a marketing shot is the product, not a drawing of it.
 */
export function PhoneMock({ scale = 0.7, frameH, tabs, tab, onTab, lang = 'en', children, className = '' }) {
  return (
    <Device scale={scale} frameH={frameH} className={className}>
      <AppFrame tabs={tabs} tab={tab} onTab={onTab} lang={lang} device>
        {children}
      </AppFrame>
    </Device>
  )
}

function StatusBar({ device = false }) {
  return (
    <div
      className="shrink-0 relative h-[30px] md:h-[34px]"
      style={{ background: 'var(--bg)' }}
      aria-hidden="true"
    >
      <span
        className={`${device ? 'block' : 'hidden md:block'} absolute left-1/2 -translate-x-1/2 top-2.5 h-[18px] w-[76px] rounded-full bg-[#181B20]`}
      />
    </div>
  )
}

function TabBar({ tabs, value, onChange, lang, device = false }) {
  return (
    <nav className="shrink-0 rule-t px-2.5 pt-1.5 pb-1.5" style={{ background: 'var(--surface)' }} aria-label="Sections">
      <ul className="flex">
        {tabs.map((tb) => {
          const on = tb.id === value
          return (
            <li key={tb.id} className="flex-1">
              <button
                onClick={() => onChange(tb.id)}
                aria-current={on ? 'page' : undefined}
                className="w-full flex flex-col items-center gap-1 py-1.5 rounded-[10px] transition-colors"
                style={{ color: on ? 'var(--brand)' : 'var(--text-3)', background: on ? 'var(--brand-tint)' : 'transparent' }}
              >
                <span className="relative">
                  <Icon name={tb.icon} size={20} strokeWidth={on ? 2.2 : 1.8} />
                  {tb.badge ? (
                    <span className="absolute -right-1 -top-0.5 h-[6px] w-[6px] rounded-full" style={{ background: 'var(--danger)' }} aria-hidden="true" />
                  ) : null}
                </span>
                <span className={`text-[10.5px] font-medium leading-none ${lang === 'bn' ? 'font-bn text-[11.5px]' : ''}`}>{tb.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className={`${device ? 'flex' : 'hidden md:flex'} justify-center pt-1.5`} aria-hidden="true">
        <span className="h-[4px] w-[108px] rounded-full bg-black/15" />
      </div>
    </nav>
  )
}

export function Screen({ title, bnTitle, children, action, onBack, pad = true }) {
  return (
    <div>
      {(title || onBack) && (
        <header
          className="px-5 pt-2.5 pb-3 sticky top-0 z-10 border-b border-transparent"
          style={{
            background: 'rgba(251, 251, 250, 0.92)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <div className="flex items-center gap-2.5">
            {onBack && (
              <button onClick={onBack} className="shrink-0 -ml-1.5 h-8 w-8 grid place-items-center rounded-full hover:bg-[var(--surface-3)] transition-colors" aria-label="Back">
                <Icon name="arrowLeft" size={18} />
              </button>
            )}
            <div className="min-w-0 flex-1">
              {title && <h1 className="t-head text-[20px] truncate">{title}</h1>}
              {bnTitle && <p className="font-bn text-[13px] text-[var(--text-3)] truncate" lang="bn">{bnTitle}</p>}
            </div>
            {action}
          </div>
        </header>
      )}
      <div className={pad ? 'px-5 pb-6' : 'pb-6'}>{children}</div>
    </div>
  )
}
