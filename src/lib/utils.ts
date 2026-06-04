// ── Class name merger ──────────────────────────────────────
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

// ── Number formatting ─────────────────────────────────────
export function formatNumber(n: number): string {
  return n.toLocaleString('en-IN')
}

// ── Safe client-side guards ───────────────────────────────
// Always returns false on the server (during SSR/SSG).
// Safe to call anywhere — render body, module scope, useEffect.

/** Returns true only client-side on mobile/touch screens. */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.innerWidth < 768 ||
    /iPhone|iPad|iPod|Android|Mobile|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  )
}

/** Returns true only client-side when reduced-motion is preferred. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Returns true only client-side on low-end hardware. */
export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & {
    hardwareConcurrency?: number
    deviceMemory?: number
  }
  return (nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 4) < 2
}

// ── Ease functions ────────────────────────────────────────
export const Ease = {
  outExpo:    (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  outCubic:   (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
}

// ── Clamp ─────────────────────────────────────────────────
export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}

// ── Range map ─────────────────────────────────────────────
export function mapRange(v: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  return outMin + (outMax - outMin) * Math.min(1, Math.max(0, (v - inMin) / (inMax - inMin)))
}
