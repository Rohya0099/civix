'use client'

// ── useScrollProgress ─────────────────────────────────────
// Scroll state is owned by Zustand (useSceneStore).
// Lenis fires updates → setScrollProgress → store.
// Components consume via store selectors.
// This file re-exports the selector for convenience.

export { useSceneStore, selectScrollProgress } from '@/store/useSceneStore'

// If you need raw scroll Y + progress outside the store:
import { useSceneStore } from '@/store/useSceneStore'

export function useScrollProgress() {
  const scrollProgress = useSceneStore((s) => s.scrollProgress)
  const scrollY = useSceneStore((s) => s.scrollY)
  return { scrollProgress, scrollY }
}
