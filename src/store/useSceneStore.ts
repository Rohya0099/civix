import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { computeSceneState } from '@/lib/sceneState'
import type { SceneState, SceneId } from '@/types'

// ── Store interface ────────────────────────────────────────
interface SceneStore {
  // Scroll
  scrollProgress: number
  scrollY: number

  // Computed scene state (all visual params)
  scene: SceneState

  // Loading
  isLoaded: boolean
  loadProgress: number

  // UI
  activeSceneIndex: number
  isHoveringInteractive: boolean

  // Actions
  setScrollProgress:    (progress: number, scrollY: number) => void
  setLoaded:            (loaded: boolean) => void
  setLoadProgress:      (progress: number) => void
  setHoveringInteractive: (hovering: boolean) => void
}

// ── Scene act thresholds ──────────────────────────────────
// Aligns with SCENE_RANGES in sceneState.ts
const ACT_THRESHOLDS = [0.00, 0.05, 0.20, 0.38, 0.52, 0.64, 0.74, 0.84, 0.93]

function getActiveIndex(pct: number): number {
  let idx = 0
  for (let i = ACT_THRESHOLDS.length - 1; i >= 0; i--) {
    if (pct >= (ACT_THRESHOLDS[i] ?? 0)) {
      idx = i
      break
    }
  }
  return idx
}

// ── Scene ID → dot index ──────────────────────────────────
export const SCENE_DOT_LABELS: SceneId[] = [
  'void', 'blueprint', 'construct', 'steel',
  'golden', 'dashboard', 'gallery', 'skyline', 'cta',
]

// ── Store ──────────────────────────────────────────────────
export const useSceneStore = create<SceneStore>()(
  subscribeWithSelector((set) => ({
    scrollProgress: 0,
    scrollY: 0,
    scene: computeSceneState(0),
    isLoaded: false,
    loadProgress: 0,
    activeSceneIndex: 0,
    isHoveringInteractive: false,

    setScrollProgress: (progress, scrollY) => {
      const scene            = computeSceneState(progress)
      const activeSceneIndex = getActiveIndex(progress)
      set({ scrollProgress: progress, scrollY, scene, activeSceneIndex })
    },

    setLoaded:              (isLoaded)              => set({ isLoaded }),
    setLoadProgress:        (loadProgress)          => set({ loadProgress }),
    setHoveringInteractive: (isHoveringInteractive) => set({ isHoveringInteractive }),
  }))
)

// ── Selector helpers ──────────────────────────────────────
export const selectScene              = (s: SceneStore) => s.scene
export const selectScrollProgress    = (s: SceneStore) => s.scrollProgress
export const selectIsLoaded          = (s: SceneStore) => s.isLoaded
export const selectLoadProgress      = (s: SceneStore) => s.loadProgress
export const selectActiveSceneIndex  = (s: SceneStore) => s.activeSceneIndex
export const selectIsHovering        = (s: SceneStore) => s.isHoveringInteractive
export const selectBuildProgress     = (s: SceneStore) => s.scene.buildProgress
export const selectWireMode          = (s: SceneStore) => s.scene.wireMode
export const selectSceneId           = (s: SceneStore) => s.scene.sceneId
