'use client'

import { useEffect, useRef } from 'react'
import { useSceneStore } from '@/store/useSceneStore'
import { isMobileDevice, prefersReducedMotion } from '@/lib/utils'
import type { SceneState } from '@/types'

// ── Module-level mobile flag ──────────────────────────────
// Initialised to false (SSR-safe). Set client-side inside useEffect.
// Used by standalone draw functions without adding a parameter to each.
let MOBILE_RUNTIME = false

// ── Types ─────────────────────────────────────────────────
interface Star  { x:number; y:number; size:number; op:number; layer:number; tws:number; two:number }
interface Dust  { x:number; y:number; vx:number; vy:number; size:number; op:number; pulse:number; gold:boolean }
interface BpLine{ fade:number; spd:number }

// ── BackgroundEngine ──────────────────────────────────────
// Three passes rendered onto a fixed 2D canvas:
//   1. Deep-space base + scene atmosphere
//   2. Star field (3 parallax layers)
//   3. Blueprint grid + coordinates
//   4. Dust particles (mouse-reactive)
//   5. Horizon haze
//   6. Vignette
//   7. HUD corner marks + CRT scan
export function BackgroundEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Direct store subscription — never causes React re-renders
  const stateRef = useRef<SceneState>(useSceneStore.getState().scene)
  useEffect(() => {
    stateRef.current = useSceneStore.getState().scene
    return useSceneStore.subscribe(s => s.scene, s => { stateRef.current = s })
  }, [])

  useEffect(() => {
    // Evaluate client-side only (inside useEffect — never on server)
    const REDUCED   = prefersReducedMotion()
    const MOBILE    = isMobileDevice()
    MOBILE_RUNTIME  = MOBILE  // expose to module-level draw functions

    if (REDUCED) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    // ── Sizing ────────────────────────────────────────────
    let W = 0, H = 0
    let stars: Star[]     = []
    let dust:  Dust[]     = []
    let bpLines: BpLine[] = []

    const STAR_COUNT = MOBILE ? 100 : 280
    const DUST_COUNT = MOBILE ? 40  : 130
    const BP_LINES   = 16

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width  = W
      canvas.height = H
      rebuildStars()
      rebuildDust()
      rebuildBPLines()
    }

    const rebuildStars = () => {
      stars = Array.from({ length: STAR_COUNT }, () => ({
        x:   Math.random() * W,
        y:   Math.random() * H * 0.82,
        size:  Math.random() * 1.5 + 0.2,
        op:    Math.random() * 0.72 + 0.08,
        layer: Math.floor(Math.random() * 3),
        tws:   0.0004 + Math.random() * 0.0022,
        two:   Math.random() * Math.PI * 2,
      }))
    }

    const rebuildDust = () => {
      dust = Array.from({ length: DUST_COUNT }, () => ({
        x:    Math.random() * W,
        y:    Math.random() * H,
        vx:   (Math.random() - 0.5) * 0.22,
        vy:   -(Math.random() * 0.38 + 0.05),
        size: Math.random() * 1.7 + 0.3,
        op:   Math.random() * 0.32 + 0.05,
        pulse:Math.random() * Math.PI * 2,
        gold: Math.random() > 0.28,
      }))
    }

    const rebuildBPLines = () => {
      bpLines = Array.from({ length: BP_LINES }, () => ({
        fade: Math.random(),
        spd:  (Math.random() - 0.5) * 0.007,
      }))
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    // ── Mouse ─────────────────────────────────────────────
    let mx = W / 2, my = H / 2
    let gx = W / 2, gy = H / 2  // smooth glow position
    let scrollOffset = 0

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    const onScroll = () => { scrollOffset = window.scrollY }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('scroll',   onScroll, { passive: true })

    // ── RAF loop ──────────────────────────────────────────
    let raf = 0
    let frame = 0

    const draw = () => {
      frame++
      raf = requestAnimationFrame(draw)

      const st = stateRef.current
      const { sceneId, gridAlpha, starsAlpha, dustAlpha, scrollProgress: pct } = st

      // ── 1. Base ────────────────────────────────────────
      ctx.fillStyle = '#000003'
      ctx.fillRect(0, 0, W, H)

      // ── 2. Scene atmosphere ────────────────────────────
      drawAtmosphere(ctx, sceneId, pct, frame, W, H)

      // ── 3. Mouse glow ──────────────────────────────────
      gx += (mx - gx) * 0.024
      gy += (my - gy) * 0.024
      const mg = ctx.createRadialGradient(gx, gy, 0, gx, gy, 300)
      mg.addColorStop(0, 'rgba(200,169,110,0.042)')
      mg.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = mg
      ctx.fillRect(0, 0, W, H)

      // ── 4. Stars ───────────────────────────────────────
      if (starsAlpha > 0.01) drawStars(ctx, stars, starsAlpha, frame, mx, my, W, H)

      // ── 5. Blueprint grid ──────────────────────────────
      if (gridAlpha > 0.005) drawGrid(ctx, sceneId, gridAlpha, scrollOffset, frame, bpLines, W, H)

      // ── 6. Dust ────────────────────────────────────────
      if (dustAlpha > 0.01) drawDust(ctx, dust, dustAlpha, mx, my, W, H)

      // ── 7. Horizon ─────────────────────────────────────
      drawHorizon(ctx, frame, W, H)

      // ── 8. Vignette ────────────────────────────────────
      drawVignette(ctx, W, H)

      // ── 9. HUD marks ───────────────────────────────────
      drawHUD(ctx, st, frame, W, H)
    }

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Canvas always mounts — the useEffect guards internally.
  // Hiding via CSS is safer than conditional return for hydration consistency.
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{ pointerEvents: 'none', display: 'block' }}
      aria-hidden="true"
    />
  )
}

// ── Draw functions ─────────────────────────────────────────

function drawAtmosphere(
  ctx: CanvasRenderingContext2D,
  sceneId: string,
  pct: number,
  frame: number,
  W: number,
  H: number
) {
  switch (sceneId) {

    case 'void': {
      const nb = ctx.createRadialGradient(W*.5, H*.5, 0, W*.5, H*.5, W*.65)
      nb.addColorStop(0, 'rgba(35,15,55,0.08)')
      nb.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = nb
      ctx.fillRect(0, 0, W, H)
      break
    }

    case 'blueprint': {
      const nb = ctx.createRadialGradient(W*.5, H*.68, 0, W*.5, H*.68, W*.52)
      nb.addColorStop(0, 'rgba(18,38,78,0.08)')
      nb.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = nb
      ctx.fillRect(0, 0, W, H)
      break
    }

    case 'construct': {
      const nb = ctx.createRadialGradient(W*.5, H*.7, 0, W*.5, H*.7, W*.48)
      nb.addColorStop(0, 'rgba(15,32,65,0.06)')
      nb.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = nb
      ctx.fillRect(0, 0, W, H)
      // Subtle dust haze at base
      const dh = ctx.createLinearGradient(0, H, 0, H * .65)
      dh.addColorStop(0, 'rgba(80,55,20,0.06)')
      dh.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = dh
      ctx.fillRect(0, 0, W, H)
      break
    }

    case 'steel': {
      // Orange forge from bottom
      const og = ctx.createLinearGradient(0, H, 0, H * .22)
      og.addColorStop(0, 'rgba(85,32,0,0.16)')
      og.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = og
      ctx.fillRect(0, 0, W, H)
      // Cold blue from top-left
      const bl = ctx.createRadialGradient(0, 0, 0, 0, 0, W * .6)
      bl.addColorStop(0, 'rgba(0,18,55,0.1)')
      bl.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = bl
      ctx.fillRect(0, 0, W, H)
      // Welding arc flicker
      ctx.globalAlpha = 0.015 + Math.sin(frame * 0.4) * 0.01
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, W, H)
      ctx.globalAlpha = 1
      break
    }

    case 'golden': {
      // Warm golden-hour radial behind building
      const gh = ctx.createRadialGradient(W*.5, H*.82, 0, W*.5, H*.82, W*.62)
      gh.addColorStop(0, 'rgba(190,100,18,0.22)')
      gh.addColorStop(0.45,'rgba(130,65,0,0.1)')
      gh.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = gh
      ctx.fillRect(0, 0, W, H)
      // God rays
      for (let r = 0; r < 7; r++) {
        const ang = -0.32 + r * 0.1 + Math.sin(frame * 0.0005) * 0.04
        const t   = frame * 0.003
        ctx.globalAlpha = (0.035 + Math.sin(t + r * 1.1) * 0.012)
        ctx.fillStyle   = 'rgba(210,135,30,1)'
        ctx.beginPath()
        ctx.moveTo(W * .5, H)
        ctx.lineTo(W * .5 + Math.cos(ang - 0.03) * W * 1.3, H - Math.sin(ang - 0.03) * H * 1.4)
        ctx.lineTo(W * .5 + Math.cos(ang + 0.03) * W * 1.3, H - Math.sin(ang + 0.03) * H * 1.4)
        ctx.closePath()
        ctx.fill()
      }
      ctx.globalAlpha = 1
      break
    }

    case 'dashboard': {
      const db = ctx.createRadialGradient(W*.5, H*.5, 0, W*.5, H*.5, W*.58)
      db.addColorStop(0, 'rgba(0,18,38,0.06)')
      db.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = db
      ctx.fillRect(0, 0, W, H)
      break
    }

    case 'skyline': {
      const sk = ctx.createLinearGradient(0, 0, 0, H)
      sk.addColorStop(0, 'rgba(12,8,28,0.92)')
      sk.addColorStop(0.5,'rgba(22,10,42,0.45)')
      sk.addColorStop(1, 'rgba(4,2,8,0.05)')
      ctx.fillStyle = sk
      ctx.fillRect(0, 0, W, H)
      // Horizon gold glow
      const hg = ctx.createLinearGradient(0, H*.55, 0, H*.75)
      hg.addColorStop(0, 'rgba(200,169,110,0)')
      hg.addColorStop(.5,'rgba(200,169,110,0.07)')
      hg.addColorStop(1, 'rgba(200,169,110,0)')
      ctx.fillStyle = hg
      ctx.fillRect(0, H*.55, W, H*.2)
      // Building window twinkles (SVG-like dots at horizon)
      if (!MOBILE_RUNTIME) {
        ctx.globalAlpha = 0.06
        ctx.fillStyle   = '#C8A96E'
        for (let i = 0; i < 40; i++) {
          const bx = (i / 40) * W
          const by = H * (.62 + Math.random() * 0.08)
          const lit = Math.sin(frame * 0.02 + i * 0.7) > 0.3
          if (lit) ctx.fillRect(bx, by, 2, 2)
        }
        ctx.globalAlpha = 1
      }
      break
    }

    case 'cta': {
      const cg = ctx.createRadialGradient(W*.5, H*.5, 0, W*.5, H*.5, W*.58)
      cg.addColorStop(0, 'rgba(200,169,110,0.065)')
      cg.addColorStop(.5,'rgba(100,70,20,0.03)')
      cg.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = cg
      ctx.fillRect(0, 0, W, H)
      // Subtle animated ring
      ctx.globalAlpha = 0.04 + Math.sin(frame * 0.015) * 0.02
      ctx.strokeStyle = '#C8A96E'
      ctx.lineWidth   = 1
      ctx.beginPath()
      ctx.arc(W * .5, H * .5, 180 + Math.sin(frame * 0.01) * 20, 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalAlpha = 1
      break
    }
  }
}

function drawStars(
  ctx: CanvasRenderingContext2D,
  stars: Star[],
  alpha: number,
  frame: number,
  mx: number,
  my: number,
  W: number,
  H: number
) {
  for (const s of stars) {
    const twinkle = 0.62 + 0.38 * Math.sin(frame * s.tws + s.two)
    const px = (mx - W / 2) * (s.layer + 1) * 0.0018
    const py = (my - H / 2) * (s.layer + 1) * 0.0009
    const sz = s.size * (1 + s.layer * 0.35)
    const ox = s.x + px, oy = s.y + py

    ctx.globalAlpha = s.op * twinkle * alpha

    // Cross flare for brighter stars
    if (sz > 1.15 && !MOBILE_RUNTIME) {
      ctx.strokeStyle = 'rgba(255,252,235,0.35)'
      ctx.lineWidth   = 0.5
      ctx.beginPath()
      ctx.moveTo(ox - sz * 2, oy); ctx.lineTo(ox + sz * 2, oy)
      ctx.moveTo(ox, oy - sz * 2); ctx.lineTo(ox, oy + sz * 2)
      ctx.stroke()
    }

    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(ox, oy, sz, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  sceneId: string,
  gridAlpha: number,
  scrollOffset: number,
  frame: number,
  bpLines: BpLine[],
  W: number,
  H: number
) {
  const isBP  = sceneId === 'blueprint' || sceneId === 'construct'
  const gsize = isBP ? 40 : 60
  const off   = (scrollOffset * 0.08) % gsize

  const colStr = isBP
    ? `rgba(37,99,235,${gridAlpha})`
    : `rgba(200,169,110,${gridAlpha * 0.45})`

  ctx.lineWidth = isBP ? 0.55 : 0.4

  // Horizontal lines with individual fade
  const rowCount = Math.ceil(H / gsize) + 2
  for (let j = 0; j < rowCount; j++) {
    const y   = j * gsize - off
    const bl  = bpLines[j % bpLines.length]!
    bl.fade  += bl.spd
    if (bl.fade > 1 || bl.fade < 0) bl.spd *= -1
    bl.fade   = Math.max(0, Math.min(1, bl.fade))

    ctx.globalAlpha = gridAlpha * Math.max(0.08, bl.fade)
    ctx.strokeStyle = colStr
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
  }

  // Vertical lines
  const colCount = Math.ceil(W / gsize) + 2
  for (let i = 0; i < colCount; i++) {
    const x = i * gsize - off
    ctx.globalAlpha = gridAlpha * 0.65
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
  }

  ctx.globalAlpha = 1

  // Blueprint extras: coordinate labels + dimension lines
  if (isBP && gridAlpha > 0.07 && !MOBILE_RUNTIME) {
    ctx.font      = '7px monospace'
    ctx.fillStyle = `rgba(37,99,235,0.28)`
    for (let i = 0; i < colCount; i += 3) {
      for (let j = 0; j < rowCount; j += 3) {
        ctx.globalAlpha = 0.13
        ctx.fillText(`${(i * gsize) | 0},${(j * gsize) | 0}`, i * gsize + 3, j * gsize - off + 10)
      }
    }
    ctx.globalAlpha = 1

    // Dimension lines with labels
    ctx.setLineDash([5, 5])
    ctx.strokeStyle = `rgba(37,99,235,0.16)`
    ctx.lineWidth   = 0.5
    const dimLines: [number,number,number,number][] = [
      [W * .25, H * .18, W * .75, H * .18],
      [W * .15, H * .25, W * .15, H * .75],
    ]
    for (const [x1, y1, x2, y2] of dimLines) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
      ctx.globalAlpha = 0.18
      const label = Math.abs(x2 - x1) > 0
        ? `${(Math.abs(x2 - x1) * 0.045).toFixed(1)}m`
        : `${(Math.abs(y2 - y1) * 0.045).toFixed(1)}m`
      ctx.fillStyle = 'rgba(37,99,235,1)'
      ctx.font = '8px monospace'
      ctx.fillText(label, (x1 + x2) / 2 + 5, (y1 + y2) / 2 - 4)
      ctx.globalAlpha = 1
    }
    ctx.setLineDash([])
  }

  // Horizontal scanner line
  if (sceneId === 'dashboard' || isBP) {
    const scanY = (frame * (isBP ? 0.7 : 0.5)) % H
    ctx.globalAlpha = 0.06
    ctx.strokeStyle = isBP ? 'rgba(37,99,235,1)' : 'rgba(200,169,110,1)'
    ctx.lineWidth   = 1.5
    ctx.setLineDash([])
    ctx.beginPath(); ctx.moveTo(0, scanY); ctx.lineTo(W, scanY); ctx.stroke()
    ctx.globalAlpha = 1
  }
}

function drawDust(
  ctx: CanvasRenderingContext2D,
  dust: Dust[],
  dustAlpha: number,
  mx: number,
  my: number,
  W: number,
  H: number
) {
  for (const p of dust) {
    // Mouse repulsion
    const dx = p.x - mx, dy = p.y - my
    const d  = Math.sqrt(dx * dx + dy * dy)
    if (d < 110) {
      const f = (110 - d) / 110 * 0.038
      p.vx += (dx / d) * f
      p.vy += (dy / d) * f
    }
    p.vx *= 0.992; p.vy *= 0.992
    p.x  += p.vx;  p.y  += p.vy
    p.pulse += 0.016

    if (p.y < -5)           { p.y = H + 5; p.x = Math.random() * W }
    if (p.x < -5 || p.x > W + 5) p.vx *= -1

    const pulse = Math.sin(p.pulse) * 0.3 + 0.7
    ctx.globalAlpha = p.op * pulse * dustAlpha
    ctx.fillStyle   = p.gold ? 'rgba(200,169,110,1)' : 'rgba(138,155,176,1)'
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function drawHorizon(ctx: CanvasRenderingContext2D, frame: number, W: number, H: number) {
  const hy   = H * 0.7
  const haze = ctx.createLinearGradient(0, hy - 90, 0, hy + 65)
  haze.addColorStop(0,   'rgba(200,169,110,0)')
  haze.addColorStop(0.5, `rgba(200,169,110,${0.022 + Math.sin(frame * 0.0009) * 0.007})`)
  haze.addColorStop(1,   'rgba(200,169,110,0)')
  ctx.fillStyle = haze
  ctx.fillRect(0, hy - 90, W, 155)
}

function drawVignette(ctx: CanvasRenderingContext2D, W: number, H: number) {
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.95)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(0,0,5,0.82)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, W, H)
}

function drawHUD(
  ctx: CanvasRenderingContext2D,
  st: SceneState,
  frame: number,
  W: number,
  H: number
) {
  // Corner marks
  ctx.globalAlpha = 0.28
  ctx.strokeStyle = 'rgba(200,169,110,0.55)'
  ctx.lineWidth   = 1
  const m = 26, l = 16
  for (const [cx, cy, sx, sy] of [
    [m,   m,   1,  1] as const,
    [W-m, m,  -1,  1] as const,
    [m,   H-m, 1, -1] as const,
    [W-m, H-m,-1, -1] as const,
  ]) {
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + sx * l, cy); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + sy * l); ctx.stroke()
  }
  ctx.globalAlpha = 1

  // CRT scan line
  const scanY = (frame * 0.55) % H
  ctx.globalAlpha = 0.018
  ctx.strokeStyle = 'rgba(200,169,110,1)'
  ctx.lineWidth   = 1
  ctx.beginPath(); ctx.moveTo(0, scanY); ctx.lineTo(W, scanY); ctx.stroke()
  ctx.globalAlpha = 1

  // HUD data overlay — only during building acts
  const showHUD = ['blueprint','construct','steel','golden'].includes(st.sceneId)
  if (showHUD && !MOBILE_RUNTIME) {
    const floors = Math.floor(st.buildProgress * 52)
    const phase  = st.wireMode > 0.6 ? 'WIREFRAME'
      : st.wireMode > 0.1 ? 'STRUCTURAL'
      : 'COMPLETE'

    ctx.globalAlpha = 0.22
    ctx.fillStyle   = '#C8A96E'
    ctx.font        = '9px "Courier New", monospace'

    const lines = [
      `CIVIX ENGINEERING  ·  PROJECT: MERIDIAN ONE`,
      `LOC: 19°0'30"N  72°51'59"E  ·  ELV: ${(floors * 3 * 0.305).toFixed(0)}m MSL`,
      `FLOORS: ${floors.toString().padStart(2,'0')}/${52}  ·  PHASE: ${phase}  ·  STATUS: ACTIVE`,
    ]
    lines.forEach((l, i) => ctx.fillText(l, 36, H - 58 + i * 16))
    ctx.globalAlpha = 1
  }
}
