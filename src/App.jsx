import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import Landing from './routes/Landing'
import { Toasts } from './components/chrome'

/**
 * The landing page is what almost every visit loads first, so it ships in the
 * main bundle. The six role apps are each their own chunk, fetched when
 * someone actually opens that app rather than on every visit to the front
 * page.
 */
const Portal = lazy(() => import('./routes/Portal'))
const Buyer = lazy(() => import('./routes/Buyer'))
const Shop = lazy(() => import('./routes/Shop'))
const Distributor = lazy(() => import('./routes/Distributor'))
const Brand = lazy(() => import('./routes/Brand'))
const Dgda = lazy(() => import('./routes/Dgda'))
const Admin = lazy(() => import('./routes/Admin'))
const NotFound = lazy(() => import('./routes/NotFound'))

/** Held for the moment a role app's chunk is in flight. */
function RouteFallback() {
  return (
    <div
      className="min-h-screen grid place-items-center"
      style={{ background: 'var(--bg)' }}
      role="status"
      aria-label="Loading"
    >
      <span
        className="h-6 w-6 rounded-full border-2 border-[var(--border-strong)] border-t-[var(--brand)] animate-spin motion-reduce:animate-none"
        aria-hidden="true"
      />
    </div>
  )
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--text)] focus:text-[var(--bg)] focus:text-[13px] focus:font-semibold"
      >
        Skip to content
      </a>
      <ScrollTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/buyer" element={<Buyer />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/distributor" element={<Distributor />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/dgda" element={<Dgda />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
      <Toasts />
    </>
  )
}
