import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { Mark } from '../components/chrome'

export default function NotFound() {
  return (
    <div className="ground-weave min-h-screen flex flex-col">
      <header className="warp-b" style={{ background: 'var(--bg)' }}>
        <div className="max-w-page mx-auto px-5 lg:px-8 h-[60px] flex items-center">
          <Link to="/" className="no-underline"><Mark size={22} /></Link>
        </div>
      </header>
      <main id="main" className="flex-1 grid place-items-center px-5 py-20">
        <div className="max-w-[46ch] text-center">
          <div className="inline-grid gap-[4px] mb-7" style={{ gridTemplateColumns: 'repeat(9, 9px)' }} aria-hidden="true">
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i} className="h-[9px] w-[9px]" style={{ background: i === 22 ? 'var(--danger)' : 'var(--border)' }} />
            ))}
          </div>
          <h1 className="t-head text-[32px]">That thread is not in the registry.</h1>
          <p className="mt-4 text-[14.5px] text-[var(--text-2)] leading-relaxed">
            The page you asked for does not exist. The portals below all do.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 justify-center">
            <Link to="/" className="btn btn-primary no-underline">Home page</Link>
            <Link to="/portal" className="btn no-underline">All portals <Icon name="arrowRight" size={15} /></Link>
          </div>
        </div>
      </main>
    </div>
  )
}
