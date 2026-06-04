'use client'

import { useState, useRef, useEffect } from 'react'
import { useSceneStore } from '@/store/useSceneStore'
import { useLenis } from '@/components/layout/LenisProvider'

const NAV_LINKS = [
  { label: 'Work',    target: 0.76 },
  { label: 'Studio',  target: 0.66 },
  { label: 'Process', target: 0.22 },
  { label: 'Contact', target: 0.94 },
]

export function Navbar() {
  const isLoaded       = useSceneStore(s => s.isLoaded)
  const scrollProgress = useSceneStore(s => s.scrollProgress)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lenis } = useLenis()
  const menuRef = useRef<HTMLDivElement>(null)

  const scrolled = scrollProgress > 0.04

  const scrollTo = (target: number) => {
    const max = document.body.scrollHeight - window.innerHeight
    const y   = target * max
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.8, easing: (t: number) => 1 - Math.pow(1 - t, 3) })
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menuOpen])

  // Close on scroll
  useEffect(() => {
    if (menuOpen) setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollProgress])

  return (
    <header
      className="fixed left-0 right-0 top-0 z-[100] px-[6vw] py-7"
      style={{
        opacity:          isLoaded ? 1 : 0,
        transition:       'opacity 1s ease, background 0.4s ease, backdrop-filter 0.4s ease',
        background:       scrolled ? 'rgba(0,0,0,0.65)' : 'transparent',
        backdropFilter:   scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom:     scrolled ? '1px solid rgba(255,255,255,0.04)' : 'none',
      }}
      role="banner"
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="font-display text-[22px] tracking-[0.3em] text-white focus-visible:outline-gold"
          aria-label="CIVIX — Return to top"
          data-hoverable="true"
        >
          CIV<span className="text-gold">I</span>X
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <button
              type="button"
              key={link.label}
              onClick={() => scrollTo(link.target)}
              className="font-display text-[10px] tracking-[4px] text-white/40 uppercase transition-colors hover:text-gold focus-visible:text-gold"
              data-hoverable="true"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo(0.94)}
            className="font-display bg-gold px-6 py-2.5 text-[10px] tracking-[4px] text-black uppercase transition-colors hover:bg-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
            data-hoverable="true"
          >
            Begin →
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          data-hoverable="true"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block h-px w-6 bg-white transition-all duration-300"
              style={{
                transform: i === 0 && menuOpen ? 'rotate(45deg) translateY(9px)' :
                           i === 2 && menuOpen ? 'rotate(-45deg) translateY(-9px)' : 'none',
                opacity:   i === 1 && menuOpen ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className="overflow-hidden transition-all duration-500 md:hidden"
        style={{ maxHeight: menuOpen ? 320 : 0 }}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-5 pb-6 pt-6" aria-label="Mobile navigation">
          {NAV_LINKS.map(link => (
            <button
              type="button"
              key={link.label}
              onClick={() => scrollTo(link.target)}
              tabIndex={menuOpen ? 0 : -1}
              className="font-display text-left text-[14px] tracking-[4px] text-white/60 uppercase transition-colors hover:text-gold"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo(0.94)}
            tabIndex={menuOpen ? 0 : -1}
            className="font-display w-fit bg-gold px-6 py-3 text-[12px] tracking-[3px] text-black uppercase"
          >
            Begin →
          </button>
        </nav>
      </div>
    </header>
  )
}
