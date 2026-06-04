'use client'

import { useEffect, useRef, useState } from 'react'
import { useSceneStore } from '@/store/useSceneStore'

export function LoadingScreen() {
  const setLoaded      = useSceneStore(s => s.setLoaded)
  const setLoadProgress = useSceneStore(s => s.setLoadProgress)

  const [phase, setPhase] = useState<'enter' | 'loading' | 'exit' | 'gone'>('enter')
  const [barWidth, setBarWidth] = useState(0)
  const intervalRef = useRef<number>(0)
  const startRef = useRef<number | null>(null)
  const DURATION = 2400

  useEffect(() => {
    // Phase 1: logo reveal
    const t1 = setTimeout(() => setPhase('loading'), 600)

    // Phase 2: bar fills
    const t2 = setTimeout(() => {
      startRef.current = performance.now()
      const animate = () => {
        const elapsed = performance.now() - (startRef.current ?? performance.now())
        const p = Math.min(elapsed / DURATION, 1)
        // Ease: cubic-out
        const eased = 1 - Math.pow(1 - p, 3)
        const w = Math.round(eased * 100)
        setBarWidth(w)
        setLoadProgress(w)
        if (p >= 1) window.clearInterval(intervalRef.current)
      }
      animate()
      intervalRef.current = window.setInterval(animate, 40)
    }, 700)

    // Phase 3: exit
    const t3 = setTimeout(() => { setBarWidth(100); setLoadProgress(100); setLoaded(true); setPhase('exit') }, 3400)
    const t4 = setTimeout(() => setPhase('gone'), 4750)

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4)
      window.clearInterval(intervalRef.current)
    }
  }, [setLoaded, setLoadProgress])

  if (phase === 'gone') return null

  return (
    <div
      role="progressbar"
      aria-valuenow={barWidth}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading CIVIX experience"
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden bg-black"
      style={{
        opacity:    phase === 'exit' ? 0 : 1,
        visibility: phase === 'exit' ? 'visible' : 'visible',
        transition: phase === 'exit' ? 'opacity 1.35s cubic-bezier(0.16,1,0.3,1)' : 'none',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%,rgba(200,169,110,0.12),transparent 34%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent 45%,rgba(0,0,0,0.42))',
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-gold/10"
        style={{
          opacity: phase === 'enter' ? 0 : 1,
          transform: phase === 'exit' ? 'scale(1.18)' : 'scale(1)',
          transition: 'opacity 1s ease, transform 1.35s cubic-bezier(0.16,1,0.3,1)',
        }}
        aria-hidden="true"
      />

      {/* Logo */}
      <div
        className="font-display relative text-white"
        style={{
          fontSize: 'clamp(48px,8vw,96px)',
          letterSpacing: '0.3em',
          opacity:    phase !== 'enter' ? 1 : 0,
          transform:  phase === 'exit' ? 'translateY(-8px)' : phase !== 'enter' ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 1s ease, transform 1.1s cubic-bezier(0.16,1,0.3,1), letter-spacing 1s ease',
        }}
      >
        CIV<span style={{ color: '#C8A96E' }}>I</span>X
      </div>

      {/* Bar */}
      <div
        className="relative mt-10 overflow-hidden"
        style={{
          width: 220, height: 1,
          background: 'rgba(255,255,255,0.1)',
          opacity: phase === 'loading' || phase === 'exit' ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${barWidth}%`,
            background: 'linear-gradient(90deg,#6B5A38,#E8C97E,#fff2b8)',
            transition: 'width 0.06s linear',
          }}
        />
      </div>

      {/* Label */}
      <p
        className="hud-text mt-4"
        style={{
          opacity: phase === 'loading' || phase === 'exit' ? 1 : 0,
          transition: 'opacity 0.5s ease 0.1s',
        }}
      >
        Initializing Experience
      </p>

      {/* Percentage */}
      <p
        className="font-display mt-2 text-[10px] tracking-[4px] text-gold"
        style={{
          opacity: phase === 'loading' || phase === 'exit' ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        {String(barWidth).padStart(3, '0')}%
      </p>
    </div>
  )
}
