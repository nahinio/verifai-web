import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Landing from './routes/Landing'
import Portal from './routes/Portal'
import Buyer from './routes/Buyer'
import Shop from './routes/Shop'
import Distributor from './routes/Distributor'
import Brand from './routes/Brand'
import Dgda from './routes/Dgda'
import Admin from './routes/Admin'
import NotFound from './routes/NotFound'
import { Toasts } from './components/chrome'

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
      <Toasts />
    </>
  )
}
