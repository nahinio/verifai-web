import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Icon from './Icon'
import { useDemo } from '../state/demo'
import { makeT } from '../lib/copy'
import seed from '../data/seed.json'

/* ---------- Mark ------------------------------------------------------ */

export function Mark({ size = 28, className = '' }) {
  const iconH = Math.round(size * 0.96)
  const textSz = Math.round(size * 0.86)
  const gap = Math.max(6, Math.round(size * 0.25))

  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
      style={{ gap }}
    >
      <img
        src="/logo.webp"
        alt=""
        aria-hidden="true"
        width={Math.round(iconH * (112 / 97))}
        height={iconH}
        decoding="async"
        style={{ height: iconH, width: 'auto', display: 'block' }}
      />
      <span
        className="font-bold leading-none tracking-[-0.03em]"
        style={{ fontSize: textSz }}
      >
        <span style={{ color: '#4C4C4C' }}>Verif</span>
        <span style={{ color: '#44B046' }}>Ai</span>
      </span>
    </span>
  )
}

/* ---------- Language -------------------------------------------------- */

export function LangToggle({ lang, setLang, size = 'md' }) {
  const h = size === 'sm' ? 32 : 36
  return (
    <div
      className="inline-flex shrink-0 p-[3px] rounded-full"
      role="group"
      aria-label="Language"
      style={{ background: 'var(--surface-3)', height: h }}
    >
      {[['bn', 'বাং'], ['en', 'EN']].map(([v, label]) => {
        const on = lang === v
        return (
          <button
            key={v}
            onClick={() => setLang(v)}
            aria-pressed={on}
            className={`px-3 rounded-full font-medium transition-all ${v === 'bn' ? 'font-bn' : ''}`}
            style={{
              fontSize: size === 'sm' ? 12.5 : 13.5,
              background: on ? 'var(--surface)' : 'transparent',
              color: on ? 'var(--text)' : 'var(--text-3)',
              boxShadow: on ? 'var(--sh-sm)' : 'none',
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Demo banner ----------------------------------------------- */

export function DemoBanner({ lang = 'en', className = '' }) {
  const t = makeT(lang)
  return (
    <span className={`chip shrink-0 ${className}`} style={{ background: 'var(--surface-3)', color: 'var(--text-3)' }}>
      <span className="chip-dot" style={{ background: 'var(--brand-bright)' }} />
      <span className={lang === 'bn' ? 'font-bn' : ''}>{t('demoBanner')}</span>
    </span>
  )
}

/* ---------- Roles ------------------------------------------------------ */

export const ROLES = [
  { id: 'buyer', path: '/buyer', kind: 'app', icon: 'user', img: '/flow/user-cut.webp', accent: 'var(--brand)', tint: 'var(--brand-tint)', name: { en: 'Buyer', bn: 'ক্রেতা' }, line: { en: 'Check products, report harm', bn: 'পণ্য যাচাই, ক্ষতির রিপোর্ট' }, user: 'Guest', price: 'Free' },
  { id: 'shop', path: '/shop', kind: 'app', icon: 'shop', img: '/how/2.webp', accent: 'var(--warn)', tint: 'var(--warn-tint)', name: { en: 'Shop', bn: 'দোকান' }, line: { en: 'Receive stock, show badge', bn: 'পণ্য গ্রহণ, ব্যাজ দেখান' }, user: 'Rupkotha Cosmetics', price: 'Free' },
  { id: 'distributor', path: '/distributor', kind: 'app', icon: 'truck', img: '/flow/distributor-cut.webp', accent: 'var(--tile-peach-ink)', tint: 'var(--tile-peach)', name: { en: 'Distributor', bn: 'পরিবেশক' }, line: { en: 'Scan stock in and out', bn: 'কার্টন গ্রহণ ও প্রেরণ' }, user: 'Padma Distribution', price: 'Free' },
  { id: 'brand', path: '/brand', kind: 'web', icon: 'building', img: '/flow/brand-cut.webp', accent: 'var(--blue)', tint: 'var(--blue-tint)', name: { en: 'Brand and importer', bn: 'ব্র্যান্ড ও আমদানিকারক' }, line: { en: 'Issue codes, see clones', bn: 'কোড ইস্যু, ক্লোন দেখুন' }, user: 'Seoul Glow Imports BD', price: '৳1.80 per label' },
  { id: 'dgda', path: '/dgda', kind: 'web', icon: 'shield', img: '/impact/dgda-logo.webp', accent: 'var(--brand)', tint: 'var(--brand-tint)', name: { en: 'Regulator (DGDA)', bn: 'নিয়ন্ত্রক (DGDA)' }, line: { en: 'Monitor, review, publish bans', bn: 'পর্যবেক্ষণ ও নিষেধাজ্ঞা' }, user: 'Inspector, DGDA Dhaka', price: 'Free' },
  { id: 'admin', path: '/admin', kind: 'web', icon: 'settings', img: '/how/1.webp', accent: 'var(--tile-lav-ink)', tint: 'var(--tile-lav)', name: { en: 'Admin', bn: 'অ্যাডমিন' }, line: { en: 'Run the platform', bn: 'প্ল্যাটফর্ম পরিচালনা' }, user: 'VerifAi Ops', price: 'Internal' },
]

export function RoleSwitcher({ current, lang = 'en', compact = false }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const role = ROLES.find((r) => r.id === current)
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="btn btn-ghost"
        style={{ height: compact ? 32 : 36 }}
      >
        <Icon name={role?.icon || 'users'} size={15} />
        <span className="max-w-[14ch] truncate">{role ? role.name[lang] || role.name.en : 'Choose role'}</span>
        <Icon name="chevronDown" size={13} />
      </button>
      {open && (
        <>
          <button className="fixed inset-0 z-40 cursor-default" aria-label="Close" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[270px] card overflow-hidden p-1.5" style={{ boxShadow: 'var(--sh-lg)' }}>
            {ROLES.map((r) => (
              <button
                key={r.id}
                onClick={() => { setOpen(false); navigate(r.path) }}
                className="w-full text-left px-3 py-2 rounded-[10px] flex items-center gap-3 hover:bg-[var(--surface-3)] transition-colors"
                style={r.id === current ? { background: 'var(--brand-tint)' } : undefined}
              >
                <span
                  className="h-8 w-8 rounded-[8px] grid place-items-center shrink-0 overflow-hidden border border-[var(--border)]"
                  style={{ background: r.tint || 'var(--surface-2)' }}
                >
                  <img
                    src={r.img}
                    alt=""
                    aria-hidden="true"
                    className={r.id === 'dgda' ? 'h-full w-full object-cover rounded-[8px]' : 'h-6 w-6 object-contain'}
                  />
                </span>
                <span className="min-w-0">
                  <span className={`block text-[13px] font-medium truncate ${lang === 'bn' ? 'font-bn' : ''}`}>{r.name[lang] || r.name.en}</span>
                  <span className="block text-[11.5px] text-[var(--text-3)] truncate">{r.user}</span>
                </span>
              </button>
            ))}
            <Link to="/portal" className="block px-3 py-2.5 mt-1 rounded-[8px] text-[13px] text-[var(--text-2)] hover:bg-[var(--surface-3)] transition-colors rule-t">
              All portals
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

/* ---------- Reset ------------------------------------------------------ */

export function ResetButton({ lang = 'en', className = '', size = 'sm' }) {
  const { reset } = useDemo()
  const t = makeT(lang)
  return (
    <button onClick={reset} className={`btn ${size === 'sm' ? 'btn-sm' : ''} ${className}`}>
      <Icon name="refresh" size={14} />
      <span className={lang === 'bn' ? 'font-bn' : ''}>{t('resetDemo')}</span>
    </button>
  )
}

/* ---------- Demo codes card ------------------------------------------- */

export function DemoCodes({ onUse, lang = 'en' }) {
  const t = makeT(lang)
  const tones = { ok: 'var(--brand)', bad: 'var(--danger)', warn: 'var(--warn)' }
  return (
    <section className="card overflow-hidden">
      <div className="px-4 h-11 flex items-center rule-b" style={{ background: 'var(--surface-2)' }}>
        <h3 className="t-label">{t('demoCodes')}</h3>
      </div>
      <ul className="joined">
        {seed.demoCodes.map((c) => (
          <li key={c.serial}>
            <button
              onClick={() => onUse?.(c)}
              disabled={!onUse}
              className="w-full text-left px-4 py-3 hover:bg-[var(--surface-2)] transition-colors disabled:hover:bg-transparent"
            >
              <span className="t-serial text-[12.5px] block">{c.serial}</span>
              <span className="block text-[12px] mt-1 font-medium" style={{ color: tones[c.tone] }}>{c.result}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Toasts ----------------------------------------------------- */

export function Toasts() {
  const { state } = useDemo()
  if (!state.toasts.length) return null
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] flex flex-col gap-2 items-center px-4" role="status" aria-live="polite">
      {state.toasts.map((t) => (
        <div key={t.id} className="px-4 py-3 rounded-[10px] text-[13.5px] font-medium max-w-[90vw]"
          style={{ background: 'var(--text)', color: '#fff', boxShadow: 'var(--sh-lg)' }}>
          {t.text}
        </div>
      ))}
    </div>
  )
}
