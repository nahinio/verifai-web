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
    <div className="flex h-full flex-col bg-[var(--bg)] overflow-hidden">
      <StatusBar lang={lang} />
      <div className="flex-1 min-h-0 scroll-y">{children}</div>
      {tabs && <TabBar tabs={tabs} value={tab} onChange={onTab} lang={lang} />}
    </div>
  )

  return (
    <>
      {/* Phone */}
      <div className="md:hidden h-[100dvh] overflow-hidden">{app}</div>

      {/* Desktop: the device, scaled to fit, with a small panel beside it */}
      <div className="hidden md:flex h-screen overflow-hidden items-center justify-center gap-8 px-8" style={{ background: 'var(--bg-2)' }}>
        <div
          style={{
            width: (FRAME_W + BEZEL * 2) * scale,
            height: (FRAME_H + BEZEL * 2) * scale,
          }}
        >
          <div
            style={{
              width: FRAME_W + BEZEL * 2,
              height: FRAME_H + BEZEL * 2,
              padding: BEZEL,
              background: '#101210',
              borderRadius: 48,
              boxShadow: '0 24px 60px rgba(20,23,20,0.22), 0 4px 14px rgba(20,23,20,0.12)',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <div className="h-full w-full overflow-hidden" style={{ borderRadius: 38 }}>{app}</div>
          </div>
        </div>

        <aside className="w-[246px] shrink-0 flex flex-col gap-3">
          <Link to="/" className="inline-flex"><Mark size={20} /></Link>
          <div className="card p-4">
            <p className="t-label">Viewing</p>
            <p className="text-[15px] font-semibold mt-1">{roleDef?.name.en} app</p>
            <p className="text-[12.5px] text-[var(--text-3)] mt-0.5">{roleDef?.user}</p>
            <div className="mt-3.5 pt-3.5 rule-t flex items-center justify-between">
              <span className="t-label">Language</span>
              <LangToggle lang={lang} setLang={setLang} size="sm" />
            </div>
          </div>
          <Link to="/portal" className="btn w-full justify-between">
            Switch role <Icon name="arrowRight" size={15} />
          </Link>
          {sidePanel}
        </aside>
      </div>
    </>
  )
}

function StatusBar({ lang }) {
  return (
    <div className="shrink-0 flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold tnum" style={{ background: 'var(--bg)' }}>
      <span>{lang === 'bn' ? '৯:৪১' : '9:41'}</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.3" y="5" width="3" height="6" rx="1" /><rect x="8.6" y="2.6" width="3" height="8.4" rx="1" /><rect x="12.9" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="14" height="7" rx="1.8" fill="currentColor" /><path d="M20.3 4v3a2 2 0 0 0 0-3z" fill="currentColor" opacity="0.4" /></svg>
      </span>
    </div>
  )
}

function TabBar({ tabs, value, onChange, lang }) {
  return (
    <nav className="shrink-0 rule-t px-2 pb-2 pt-1.5" style={{ background: 'var(--surface)' }} aria-label="Sections">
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
    </nav>
  )
}

export function Screen({ title, bnTitle, children, action, onBack, pad = true }) {
  return (
    <div>
      {(title || onBack) && (
        <header className="px-5 pt-3 pb-3 sticky top-0 z-10" style={{ background: 'var(--bg)' }}>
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
