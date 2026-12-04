import { Link } from 'react-router-dom'
import { useState } from 'react'
import Icon from './Icon'
import { useDemo } from '../state/demo'
import { Mark, LangToggle, DemoBanner, RoleSwitcher, ResetButton, ROLES } from './chrome'

export default function PortalShell({ role, nav, page, onPage, children, title, subtitle, actions, wide = false }) {
  const { lang, setLang } = useDemo()
  const [open, setOpen] = useState(false)
  const roleDef = ROLES.find((r) => r.id === role)
  const current = nav.find((n) => n.id === page)

  return (
    <div className="min-h-screen lg:flex" style={{ background: 'var(--bg)' }}>
      {/* Sidebar */}
      <nav
        className={`${open ? 'fixed inset-y-0 left-0 z-50 w-[252px]' : 'hidden'} lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[252px] shrink-0 rule-r`}
        style={{ background: 'var(--surface)' }}
        aria-label="Sections"
      >
        <div className="h-full flex flex-col">
          <div className="h-16 px-4 flex items-center justify-between shrink-0 rule-b">
            <Link to="/"><Mark size={27} /></Link>
            <button onClick={() => setOpen(false)} className="lg:hidden h-8 w-8 grid place-items-center rounded-full hover:bg-[var(--surface-3)]" aria-label="Close menu">
              <Icon name="close" size={17} />
            </button>
          </div>

          <div className="px-3 pt-3 pb-2">
            <div
              className="rounded-[12px] border px-3 py-2.5 flex items-center gap-3"
              style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
            >
              <span className="h-10 w-10 rounded-[10px] grid place-items-center shrink-0 overflow-hidden bg-white border border-[var(--border)]">
                <img
                  src={roleDef?.img}
                  alt=""
                  aria-hidden="true"
                  className={role === 'dgda' ? 'h-full w-full object-cover rounded-[10px]' : 'h-8 w-8 object-contain'}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="t-label !text-[10.5px]">{roleDef?.name.en}</p>
                <p className="text-[13px] font-semibold text-[var(--text)] mt-0.5 truncate">{roleDef?.user}</p>
              </div>
            </div>
          </div>

          <ul className="flex-1 scroll-y px-3 pb-3">
            {nav.map((n) =>
              n.section ? (
                <li key={n.section} className="px-2 pt-4 pb-1.5">
                  <span className="t-label !text-[10.5px] uppercase tracking-wider">{n.section}</span>
                </li>
              ) : (
                <li key={n.id}>
                  <button
                    onClick={() => { onPage(n.id); setOpen(false) }}
                    aria-current={n.id === page ? 'page' : undefined}
                    className="w-full text-left flex items-center gap-2.5 px-2.5 h-9 rounded-[8px] text-[13.5px] transition-colors mb-0.5"
                    style={{
                      background: n.id === page ? 'var(--brand-tint)' : 'transparent',
                      color: n.id === page ? 'var(--brand)' : 'var(--text-2)',
                      fontWeight: n.id === page ? 600 : 450,
                    }}
                  >
                    <Icon name={n.icon} size={16} className="shrink-0" />
                    <span className="truncate flex-1">{n.label}</span>
                    {n.count != null && <span className="tnum text-[12px] opacity-70">{n.count}</span>}
                    {n.alert && <span className="h-[6px] w-[6px] rounded-full shrink-0" style={{ background: 'var(--danger)' }} aria-hidden="true" />}
                  </button>
                </li>
              ),
            )}
          </ul>

          <div className="shrink-0 p-3 rule-t">
            <ResetButton lang="en" className="w-full justify-center" />
          </div>
        </div>
      </nav>
      {open && <button className="fixed inset-0 z-40 bg-[rgba(20,23,20,0.3)] lg:hidden" aria-label="Close menu" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header
          className="sticky top-0 z-30 h-16 flex items-center gap-3 px-5 lg:px-8 rule-b"
          style={{
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'saturate(1.4) blur(12px)',
            WebkitBackdropFilter: 'saturate(1.4) blur(12px)',
          }}
        >
          <button onClick={() => setOpen(true)} className="lg:hidden h-9 w-9 grid place-items-center rounded-[8px] hover:bg-[var(--surface-3)]" aria-label="Menu">
            <Icon name="list" size={18} />
          </button>
          <h1 className="t-sub text-[16px] truncate flex-1">{title || current?.label}</h1>
          <div className="flex items-center gap-2.5 shrink-0">
            <DemoBanner lang="en" className="hidden md:inline-flex" />
            <LangToggle lang={lang} setLang={setLang} size="sm" />
            <RoleSwitcher current={role} lang={lang} compact />
          </div>
        </header>

        <main id="main" className={`px-5 lg:px-8 py-6 ${wide ? '' : 'max-w-[1240px]'}`}>
          {(subtitle || actions) && (
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              {subtitle && <p className="text-[14px] text-[var(--text-2)] max-w-prose leading-relaxed">{subtitle}</p>}
              {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  )
}

export function Grid({ cols = 2, children, className = '' }) {
  const map = { 1: '', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'sm:grid-cols-2 xl:grid-cols-4' }
  return <div className={`grid gap-4 ${map[cols] || ''} ${className}`}>{children}</div>
}

export function Split({ left, right, rightWidth = '360px' }) {
  return (
    <div className="flex flex-col xl:flex-row gap-4">
      <div className="min-w-0 flex-1">{left}</div>
      <div className="shrink-0 w-full xl:w-[var(--rw)]" style={{ '--rw': rightWidth }}>{right}</div>
    </div>
  )
}
