'use client'

import { useState, useEffect, useRef } from 'react'

export interface MousePosition {
  /** Raw pixel X */
  x: number
  /** Raw pixel Y */
  y: number
  /** -1 to +1, left to right */
  normalizedX: number
  /** -1 to +1, bottom to top */
  normalizedY: number
}

const DEFAULT: MousePosition = { x: 0, y: 0, normalizedX: 0, normalizedY: 0 }

// ── useMousePosition ──────────────────────────────────────
// Tracks mouse with lerp smoothing via RAF.
// lerp: 0.08 = cinematic, 0.15 = responsive, 1.0 = instant
export function useMousePosition(lerp = 0.08): MousePosition {
  const [pos, setPos] = useState<MousePosition>(DEFAULT)

  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    // Initialise to center
    targetRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    currentRef.current = { ...targetRef.current }

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    const tick = () => {
      if (!mountedRef.current) return

      const cx = currentRef.current.x + (targetRef.current.x - currentRef.current.x) * lerp
      const cy = currentRef.current.y + (targetRef.current.y - currentRef.current.y) * lerp
      currentRef.current = { x: cx, y: cy }

      setPos({
        x: cx,
        y: cy,
        normalizedX: (cx / window.innerWidth) * 2 - 1,
        normalizedY: -((cy / window.innerHeight) * 2 - 1),
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      mountedRef.current = false
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [lerp])

  return pos
}
