'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

type Cleanup = (() => void) | void

// ── useGSAP ───────────────────────────────────────────────
// Runs a GSAP animation effect client-side only.
// Handles plugin registration and cleanup automatically.
export function useGSAP(callback: (g: typeof gsap) => Cleanup, deps: unknown[] = []): void {
  const cleanupRef = useRef<Cleanup>(undefined)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    cleanupRef.current = callback(gsap)

    return () => {
      if (typeof cleanupRef.current === 'function') {
        cleanupRef.current()
      }
      cleanupRef.current = undefined
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
