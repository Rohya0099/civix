'use client'

import { useState, useEffect, useRef } from 'react'

interface UseCountUpOptions {
  start?: number
  end: number
  duration?: number
  easing?: (t: number) => number
  /** Set to true to start counting */
  trigger?: boolean
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

// ── useCountUp ────────────────────────────────────────────
export function useCountUp({
  start = 0,
  end,
  duration = 2000,
  easing = easeOutExpo,
  trigger = true,
}: UseCountUpOptions): number {
  const [value, setValue] = useState(start)
  const rafRef = useRef<number>(0)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!trigger) {
      setValue(start)
      return
    }

    startTimeRef.current = null

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp
      }

      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easing(progress)
      const current = Math.round(start + (end - start) * easedProgress)

      setValue(current)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [trigger, start, end, duration, easing])

  return value
}
