// ── Scene identifiers ─────────────────────────────────────
export type SceneId =
  | 'void'
  | 'blueprint'
  | 'construct'
  | 'steel'
  | 'golden'
  | 'dashboard'
  | 'gallery'
  | 'skyline'
  | 'cta'

// ── Spark / particle mode ─────────────────────────────────
export type SparkMode = 'none' | 'dust' | 'construction' | 'weld' | 'glow' | 'scan'

// ── Full scene state (driven by scroll progress) ──────────
export interface SceneState {
  sceneId:        SceneId
  wireMode:       number   // 1 = full wireframe, 0 = full solid
  buildProgress:  number   // 0–1: floors built
  glowAmount:     number   // 0–1: top-of-building glow
  gridAlpha:      number   // 0–1: blueprint grid opacity
  starsAlpha:     number   // 0–1: star field opacity
  dustAlpha:      number   // 0–1: ambient dust opacity
  sparkMode:      SparkMode
  scrollProgress: number   // raw 0–1
  sceneProgress:  number   // 0–1 within current scene
}

// ── Project ───────────────────────────────────────────────
export interface Project {
  id:          string
  name:        string
  location:    string
  year:        number
  category:    'commercial' | 'residential' | 'infrastructure' | 'industrial' | 'green'
  value:       string
  size:        string
  floors?:     number
  accent:      string   // CSS hex color
  accentRgb:   string   // "r,g,b" for rgba()
  description: string
  /** Path relative to /public — e.g. '/projects/meridian-one.svg' */
  image?:      string
}

// ── Stat item ─────────────────────────────────────────────
export interface StatItem {
  label:   string
  value:   number
  suffix:  string
  prefix?: string
  icon:    string
}

// ── KPI ring ──────────────────────────────────────────────
export interface KPIItem {
  label:      string
  value:      number
  color:      string
  dashOffset: number  // stroke-dashoffset target for CIRC=220
}

// ── Parallax layer ────────────────────────────────────────
export interface ParallaxLayer {
  id:         string
  speed:      number
  mouseSpeed: number
  zIndex:     number
}
