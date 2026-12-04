import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { Mark, LangToggle, ResetButton, ROLES } from '../components/chrome'
import { useDemo } from '../state/demo'

const QUICK_ACTIONS = [
  { icon: 'scan', name: 'Copy caught', role: 'Buyer app', to: '/buyer', step: 'Claim 000101, then claim 000042.', tint: 'var(--danger-tint)', color: 'var(--danger-strong)' },
  { icon: 'camera', name: 'Banned at the counter', role: 'Buyer app', to: '/buyer', step: 'Photo check the Noor Whitening sample.', tint: 'var(--warn-tint)', color: 'var(--warn)' },
  { icon: 'mic', name: 'Harm to ban', role: 'DGDA portal', to: '/dgda', step: 'Review safety signals, then publish the ban.', tint: 'var(--brand-tint)', color: 'var(--brand)' },
  { icon: 'box', name: 'Cannot overprint', role: 'Brand portal', to: '/brand', step: 'Create 25,000 units against 20,000 declared.', tint: 'var(--blue-tint)', color: 'var(--blue)' },
  { icon: 'shield', name: 'Cannot be altered', role: 'DGDA portal', to: '/dgda', step: 'Verify audit chain, toggle tamper, verify again.', tint: 'var(--tile-lav)', color: 'var(--tile-lav-ink)' },
]

export default function Portal() {
  const { lang, setLang } = useDemo()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip" style={{ background: 'var(--bg)' }}>
      {/* Faint architectural tile grid behind the top header */}
      <div
        className="hero-tile-grid pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Floating pill header matching Landing navbar */}
      <header className="sticky top-0 z-40">
        <div className="px-4 sm:px-5 lg:px-8 pt-3 sm:pt-4 pb-1">
          <div
            className="mx-auto w-full max-w-[1160px] h-[60px] rounded-full border border-[var(--border)] flex items-center justify-between gap-3 pl-4 pr-2 sm:pl-6 sm:pr-2.5"
            style={{
              background: 'rgba(255,255,255,0.88)',
              backdropFilter: 'saturate(1.4) blur(14px)',
              WebkitBackdropFilter: 'saturate(1.4) blur(14px)',
              boxShadow: '0 1px 2px rgba(20,23,20,0.04), 0 10px 26px rgba(20,23,20,0.07)',
            }}
          >
            <Link to="/" aria-label="VerifAi home"><Mark size={27} /></Link>
            <div className="flex items-center gap-2 sm:gap-2.5">
              <LangToggle lang={lang} setLang={setLang} size="sm" />
              <ResetButton lang={lang || 'en'} size="sm" className="rounded-full" />
              <Link to="/" className="btn btn-sm rounded-full hidden sm:inline-flex">
                <Icon name="arrowLeft" size={13} /> Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="relative z-10 flex-1 max-w-[1160px] mx-auto w-full px-5 lg:px-8 py-10 lg:py-14">
        <div className="text-center max-w-[64ch] mx-auto">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
            style={{ boxShadow: 'var(--sh-sm)' }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--brand)' }} />
            All portals
          </span>
          <h1 className="t-display mt-4 text-[clamp(30px,4.4vw,46px)] leading-[1.08] tracking-[-0.036em] text-[var(--text)]">
            Choose a <span style={{ color: 'var(--brand)' }}>portal</span>
          </h1>
          <p className="mt-3 text-[16px] text-[var(--text-2)] leading-relaxed">
            Six roles sharing one live state. An action in one shows up immediately in the others.
          </p>
        </div>

        {/* 6 Role Cards with dotted visual stage and isometric artwork */}
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROLES.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => navigate(r.path)}
                className="group w-full h-full rounded-[20px] border p-4 sm:p-5 text-left flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                style={{
                  background: '#FFFFFF',
                  borderColor: 'var(--border)',
                  boxShadow: 'var(--sh-sm)',
                }}
              >
                {/* Visual stage */}
                <div
                  className="relative h-[132px] w-full rounded-[14px] border flex items-center justify-center overflow-hidden px-4"
                  style={{
                    backgroundColor: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                    backgroundImage: 'radial-gradient(rgba(20, 23, 28, 0.09) 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                  }}
                >
                  <span
                    className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium border border-[var(--border)] bg-white text-[var(--text-2)]"
                  >
                    <Icon name={r.icon} size={11} />
                    {r.kind === 'app' ? 'Mobile app' : 'Web portal'}
                  </span>
                  <span
                    className="absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{ background: r.tint, color: r.accent }}
                  >
                    {r.price}
                  </span>

                  <img
                    src={r.img}
                    alt=""
                    aria-hidden="true"
                    className={
                      r.id === 'dgda'
                        ? 'h-20 w-20 rounded-full object-cover border border-[var(--border-strong)] bg-white p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105'
                        : 'h-24 w-auto object-contain select-none transition-transform duration-200 group-hover:scale-105'
                    }
                  />
                </div>

                {/* Role details */}
                <div className="px-1 flex-1 flex flex-col">
                  <span className={`t-sub text-[18px] text-[var(--text)] ${lang === 'bn' ? 'font-bn font-bold' : ''}`} lang={lang || 'en'}>
                    {r.name[lang] || r.name.en}
                  </span>
                  <span className={`text-[13.5px] text-[var(--text-2)] mt-1 leading-snug ${lang === 'bn' ? 'font-bn' : ''}`} lang={lang || 'en'}>
                    {r.line[lang] || r.line.en}
                  </span>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                    <span className="t-mono text-[11.5px] text-[var(--text-3)] truncate">{r.user}</span>
                    <span
                      className="shrink-0 h-8 w-8 rounded-full grid place-items-center transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ background: 'var(--brand)', color: '#fff' }}
                    >
                      <Icon name="arrowRight" size={15} />
                    </span>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {/* Quick actions */}
        <section id="stories" className="mt-14 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="t-head text-[clamp(22px,2.6vw,28px)] text-[var(--text)]">Quick actions</h2>
              <p className="text-[13.5px] text-[var(--text-2)] mt-1">
                Try a scenario to see live state update across roles.
              </p>
            </div>
            <span className="text-[12px] text-[var(--text-3)]">{QUICK_ACTIONS.length} scenarios</span>
          </div>

          <ul className="mt-5 card divide-y divide-[var(--border)]">
            {QUICK_ACTIONS.map((s) => (
              <li key={s.name}>
                <Link
                  to={s.to}
                  className="group px-5 py-3.5 flex items-center gap-4 transition-colors hover:bg-[var(--surface-2)]"
                >
                  <span
                    className="h-9 w-9 rounded-[10px] grid place-items-center shrink-0"
                    style={{ background: s.tint, color: s.color }}
                  >
                    <Icon name={s.icon} size={17} />
                  </span>
                  <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
                    <span className="text-[14.5px] font-semibold text-[var(--text)] shrink-0">{s.name}</span>
                    <span className="text-[13px] text-[var(--text-3)] truncate">{s.step}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden md:inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-medium border border-[var(--border)] bg-white text-[var(--text-2)]">
                      {s.role}
                    </span>
                    <Icon
                      name="arrowRight"
                      size={15}
                      className="text-[var(--text-3)] group-hover:text-[var(--brand)] group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="rule-t bg-[var(--surface)]">
        <div className="max-w-[1160px] mx-auto px-5 lg:px-8 py-6 flex items-center justify-between gap-4">
          <Link to="/" className="text-[13.5px] text-[var(--text-2)] hover:text-[var(--text)] flex items-center gap-1.5 transition-colors">
            <Icon name="arrowLeft" size={14} /> Home
          </Link>
          <p className="text-[12.5px] text-[var(--text-3)]">VerifAi · Shared live demo</p>
        </div>
      </footer>
    </div>
  )
}
