'use client'

import { useEffect, useRef, createContext, useContext } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useSceneStore } from '@/store/useSceneStore'

interface LenisContextValue {
  lenis: Lenis | null
}

const LenisContext = createContext<LenisContextValue>({ lenis: null })

export function useLenis() {
  return useContext(LenisContext)
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  // Store stable ref to setScrollProgress so effect deps stay clean
  const setScrollRef = useRef(useSceneStore.getState().setScrollProgress)

  useEffect(() => {
    setScrollRef.current = useSceneStore.getState().setScrollProgress
  })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      // Fallback: native scroll → store
      const onScroll = () => {
        const max = document.body.scrollHeight - window.innerHeight
        const p   = max > 0 ? window.scrollY / max : 0
        setScrollRef.current(Math.min(1, Math.max(0, p)), window.scrollY)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false,
    })
    lenisRef.current = lenis

    // Sync store on every Lenis scroll tick
    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      const max = document.body.scrollHeight - window.innerHeight
      const p   = max > 0 ? scroll / max : 0
      setScrollRef.current(Math.min(1, Math.max(0, p)), scroll)
      ScrollTrigger.update()
    })

    // Drive Lenis from GSAP RAF
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <LenisContext.Provider value={{ lenis: lenisRef.current }}>
      {children}
    </LenisContext.Provider>
  )
}
