'use client'

import { useEffect } from 'react'
import { useSceneStore } from '@/store/useSceneStore'

// ── ScrollWatcher ─────────────────────────────────────────
// Syncs scroll position to Zustand on mount and page restore.
// Primary scroll updates come from LenisProvider (every tick).
// This component handles edge cases: initial load, page restore.
export function ScrollWatcher() {
  const setScrollProgress = useSceneStore(s => s.setScrollProgress)

  useEffect(() => {
    const sync = () => {
      const max = document.body.scrollHeight - window.innerHeight
      const p   = max > 0 ? window.scrollY / max : 0
      setScrollProgress(Math.min(1, Math.max(0, p)), window.scrollY)
    }

    // Run once on mount (handles refresh mid-page)
    sync()

    // Handle browser back/forward cache
    window.addEventListener('pageshow', sync, { passive: true })
    return () => window.removeEventListener('pageshow', sync)
  }, [setScrollProgress])

  return null
}
