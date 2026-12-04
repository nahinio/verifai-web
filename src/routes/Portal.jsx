import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { Mark, LangToggle, ResetButton, ROLES } from '../components/chrome'
import { useDemo } from '../state/demo'

const STORIES = [
  { id: 'A', name: 'Copy caught', to: '/buyer', step: 'Claim 000101, then claim 000042.' },
  { id: 'B', name: 'Banned at the counter', to: '/buyer', step: 'Photo check the Noor Whitening sample.' },
  { id: 'C', name: 'Harm to ban', to: '/dgda', step: 'Safety signals, then publish the ban.' },
  { id: 'D', name: 'Cannot overprint', to: '/brand', step: 'Create 25,000 against 20,000 declared.' },
  { id: 'E', name: 'Cannot be altered', to: '/dgda', step: 'Audit log, tamper, verify again.' },
]

export default function Portal() {
  const { lang, setLang } = useDemo()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="rule-b" style={{ background: 'var(--surface)' }}>
        <div className="max-w-page mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/"><Mark size={21} /></Link>
          <div className="flex items-center gap-2.5">
            <LangToggle lang={lang} setLang={setLang} size="sm" />
            <ResetButton lang="en" size="sm" />
          </div>
        </div>
      </header>

      <main id="main" className="flex-1 max-w-page mx-auto w-full px-5 lg:px-8 py-12 lg:py-16">
        <h1 className="t-display text-[clamp(30px,4.6vw,46px)]">Choose a portal</h1>
        <p className="mt-3 text-[16px] text-[var(--text-2)]">
          They all share one demo state. An action in one shows up in the others.
        </p>

        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROLES.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => navigate(r.path)}
                className="card p-5 w-full text-left flex flex-col h-full hover:shadow transition-shadow"
              >
                <span className="flex items-center justify-between">
                  <span className="h-10 w-10 rounded-[11px] grid place-items-center" style={{ background: 'var(--brand-tint)', color: 'var(--brand)' }}>
                    <Icon name={r.icon} size={19} />
                  </span>
                  <span className="chip" style={{ background: 'var(--surface-3)', color: 'var(--text-3)' }}>{r.price}</span>
                </span>
                <span className="t-sub text-[17px] mt-4">{r.name[lang] || r.name.en}</span>
                <span className="text-[13.5px] text-[var(--text-2)] mt-1">{r.line[lang] || r.line.en}</span>
                <span className="mt-auto pt-4 flex items-center justify-between gap-3">
                  <span className="text-[12.5px] text-[var(--text-3)] truncate">{r.user}</span>
                  <span className="shrink-0 h-8 w-8 rounded-full grid place-items-center" style={{ background: 'var(--brand)', color: '#fff' }}>
                    <Icon name="arrowRight" size={15} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <section id="stories" className="mt-14 scroll-mt-20">
          <h2 className="t-head text-[clamp(21px,2.6vw,28px)]">Five things to try</h2>
          <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {STORIES.map((s) => (
              <li key={s.id}>
                <Link to={s.to} className="card p-4 flex items-center gap-3.5 h-full hover:shadow transition-shadow">
                  <span className="h-9 w-9 rounded-full grid place-items-center shrink-0 text-[14px] font-semibold" style={{ background: 'var(--surface-3)', color: 'var(--text-2)' }}>
                    {s.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-medium">{s.name}</span>
                    <span className="block text-[12.5px] text-[var(--text-3)] mt-0.5 truncate">{s.step}</span>
                  </span>
                  <Icon name="arrowRight" size={15} className="shrink-0 text-[var(--text-3)]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="rule-t">
        <div className="max-w-page mx-auto px-5 lg:px-8 py-6 flex items-center justify-between gap-4">
          <Link to="/" className="text-[13.5px] text-[var(--text-2)] flex items-center gap-1.5">
            <Icon name="arrowLeft" size={14} /> Home
          </Link>
          <p className="text-[12.5px] text-[var(--text-3)]">Synthetic demo data</p>
        </div>
      </footer>
    </div>
  )
}
