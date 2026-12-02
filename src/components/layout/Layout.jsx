import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig, LazyMotion, domAnimation } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { FloatingWhatsApp } from './FloatingWhatsApp'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (target) {
        const timer = window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
        return () => window.clearTimeout(timer)
      }
    }

    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}

export function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a href="#main-content" className="skip-link">
          تجاوز إلى المحتوى
        </a>
        <ScrollManager />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Outlet />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </LazyMotion>
    </MotionConfig>
  )
}

export default Layout
