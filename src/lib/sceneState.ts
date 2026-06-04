import type { SceneState, SceneId, SparkMode } from '@/types'

// ── Math helpers ──────────────────────────────────────────
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function invLerp(a: number, b: number, value: number): number {
  if (b === a) return 0
  return clamp((value - a) / (b - a), 0, 1)
}

export function remap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return lerp(outMin, outMax, invLerp(inMin, inMax, value))
}

// ── Scene threshold ranges ─────────────────────────────────
// [start, end] as fraction of total scroll (0–1)
export const SCENE_RANGES = {
  void:      [0.00, 0.05],
  blueprint: [0.05, 0.20],
  construct: [0.20, 0.38],
  steel:     [0.38, 0.52],
  golden:    [0.52, 0.64],
  dashboard: [0.64, 0.74],
  gallery:   [0.74, 0.84],
  skyline:   [0.84, 0.93],
  cta:       [0.93, 1.00],
} satisfies Record<SceneId, [number, number]>

// ── Scene entries typed ────────────────────────────────────
const SCENE_ENTRIES = Object.entries(SCENE_RANGES) as Array<
  [SceneId, [number, number]]
>

// ── computeSceneState ─────────────────────────────────────
// Maps a raw scroll progress (0–1) → SceneState with all
// visual parameters needed by canvas, R3F, and UI components.
export function computeSceneState(scrollProgress: number): SceneState {
  const pct = clamp(scrollProgress, 0, 1)

  // Identify active scene and its local progress
  let sceneId: SceneId = 'void'
  let sceneProgress = 0

  for (const [id, range] of SCENE_ENTRIES) {
    const start = range[0]
    const end = range[1]
    if (pct >= start && pct <= end) {
      sceneId = id
      sceneProgress = invLerp(start, end, pct)
      break
    }
  }

  // ── Parameter defaults ────────────────────────────────
  let wireMode: number = 0
  let buildProgress: number = 0
  let glowAmount: number = 0
  let gridAlpha: number = 0
  let starsAlpha: number = 0
  let dustAlpha: number = 0
  let sparkMode: SparkMode = 'none'

  // ── Per-scene mapping ────────────────────────────────
  switch (sceneId) {
    case 'void':
      wireMode = 1
      buildProgress = remap(sceneProgress, 0, 1, 0.0, 0.04)
      glowAmount = 0
      gridAlpha = remap(pct, 0, 0.05, 0, 0.15)
      starsAlpha = 1
      dustAlpha = 0.3
      sparkMode = 'none'
      break

    case 'blueprint':
      wireMode = 1
      buildProgress = remap(sceneProgress, 0, 1, 0.04, 0.18)
      glowAmount = sceneProgress * 0.4
      gridAlpha = remap(sceneProgress, 0, 1, 0.15, 0.30)
      starsAlpha = remap(sceneProgress, 0, 1, 1.0, 0.80)
      dustAlpha = remap(sceneProgress, 0, 1, 0.4, 0.6)
      sparkMode = 'dust'
      break

    case 'construct':
      wireMode = remap(sceneProgress, 0, 1, 1.0, 0.5)
      buildProgress = remap(sceneProgress, 0, 1, 0.18, 0.58)
      glowAmount = remap(sceneProgress, 0, 1, 0.25, 0.55)
      gridAlpha = remap(sceneProgress, 0, 1, 0.30, 0.18)
      starsAlpha = remap(sceneProgress, 0, 1, 0.80, 0.35)
      dustAlpha = 0.8
      sparkMode = 'construction'
      break

    case 'steel':
      wireMode = remap(sceneProgress, 0, 1, 0.5, 0.0)
      buildProgress = remap(sceneProgress, 0, 1, 0.58, 0.78)
      glowAmount = 0.65
      gridAlpha = 0.12
      starsAlpha = 0.3
      dustAlpha = 1.0
      sparkMode = 'weld'
      break

    case 'golden':
      wireMode = 0
      buildProgress = remap(sceneProgress, 0, 1, 0.78, 0.96)
      glowAmount = remap(sceneProgress, 0, 1, 0.75, 1)
      gridAlpha = 0.08
      starsAlpha = 0.15
      dustAlpha = 1.0
      sparkMode = 'glow'
      break

    case 'dashboard':
      wireMode = 0
      buildProgress = 1
      glowAmount = remap(sceneProgress, 0, 1, 1.0, 0.65)
      gridAlpha = 0.06
      starsAlpha = 0.1
      dustAlpha = 0.5
      sparkMode = 'scan'
      break

    case 'gallery':
      wireMode = 0
      buildProgress = 1
      glowAmount = 0.45
      gridAlpha = 0.04
      starsAlpha = 0.2
      dustAlpha = 0.3
      sparkMode = 'none'
      break

    case 'skyline':
      wireMode = 0
      buildProgress = 1
      glowAmount = 0.55
      gridAlpha = 0.05
      starsAlpha = 0.8
      dustAlpha = 0.2
      sparkMode = 'none'
      break

    case 'cta':
      wireMode = 0
      buildProgress = 1
      glowAmount = 0.45
      gridAlpha = 0.04
      starsAlpha = 0.4
      dustAlpha = 0.15
      sparkMode = 'none'
      break
  }

  return {
    sceneId,
    wireMode,
    buildProgress,
    glowAmount,
    gridAlpha,
    starsAlpha,
    dustAlpha,
    sparkMode,
    scrollProgress: pct,
    sceneProgress,
  }
}
