'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

// ── Register GSAP free plugins once at app root ───────────
// NOTE: Only free GSAP plugins — no paid Club GreenSock plugins.
// Plugins: ScrollTrigger
export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Global defaults
    ScrollTrigger.defaults({ markers: false })

    // Refresh on window resize with debounce
    let resizeTimer: ReturnType<typeof setTimeout>
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200)
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimer)
      // Kill all ScrollTrigger instances on unmount
      ScrollTrigger.getAll().forEach((t) => t.kill())
      ScrollTrigger.clearMatchMedia()
    }
  }, [])

  return <>{children}</>
}
