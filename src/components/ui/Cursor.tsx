'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useSceneStore } from '@/store/useSceneStore'

// Interactive element selectors
const INTERACTIVE = 'a, button, [data-hoverable="true"], [role="button"], input, select, textarea, label'

export function Cursor() {
  const setHovering = useSceneStore(s => s.setHoveringInteractive)
  const isHovering  = useSceneStore(s => s.isHoveringInteractive)

  const ringRef  = useRef<HTMLDivElement>(null)
  const dotRef   = useRef<HTMLDivElement>(null)
  const posRef   = useRef({ tx: 0, ty: 0, rx: 0, ry: 0 })
  const rafRef   = useRef<number>(0)
  const mountRef = useRef(true)

  // Tick: lerp ring toward target
  const tick = useCallback(() => {
    if (!mountRef.current) return
    const p = posRef.current
    p.rx += (p.tx - p.rx) * 0.1
    p.ry += (p.ty - p.ry) * 0.1
    if (ringRef.current) {
      ringRef.current.style.left = `${p.rx}px`
      ringRef.current.style.top  = `${p.ry}px`
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    mountRef.current = true

    const onMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX
      posRef.current.ty = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top  = `${e.clientY}px`
      }
    }

    const onEnter = (e: MouseEvent) => {
      const target = e.target as Element
      if (target.closest(INTERACTIVE)) setHovering(true)
    }
    const onLeave = (e: MouseEvent) => {
      const target = e.relatedTarget as Element | null
      if (!target || !target.closest?.(INTERACTIVE)) setHovering(false)
    }

    // Hide cursor when leaving window
    const onOut = () => {
      if (ringRef.current) ringRef.current.classList.add('cursor-ring--hidden')
      if (dotRef.current)  dotRef.current.style.opacity = '0'
    }
    const onOver = () => {
      if (ringRef.current) ringRef.current.classList.remove('cursor-ring--hidden')
      if (dotRef.current)  dotRef.current.style.opacity = '1'
    }

    window.addEventListener('mousemove',  onMove,  { passive: true })
    document.addEventListener('mouseover', onEnter, { passive: true })
    document.addEventListener('mouseout',  onLeave, { passive: true })
    document.documentElement.addEventListener('mouseleave', onOut)
    document.documentElement.addEventListener('mouseenter', onOver)

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      mountRef.current = false
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout',  onLeave)
      document.documentElement.removeEventListener('mouseleave', onOut)
      document.documentElement.removeEventListener('mouseenter', onOver)
    }
  }, [tick, setHovering])

  return (
    <>
      <div
        ref={ringRef}
        className={`cursor-ring${isHovering ? ' cursor-ring--expanded' : ''}`}
        aria-hidden="true"
      />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
