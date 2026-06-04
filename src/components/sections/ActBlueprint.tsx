'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

// ── Blueprint detail row ───────────────────────────────────
function BlueprintSpec({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-white/[0.06] py-3">
      <span className="font-display text-[9px] tracking-[4px] text-white/30 uppercase">{label}</span>
      <span className="font-display text-[13px] tracking-[2px] text-gold">
        {value}
        {unit && <span className="ml-1 text-[9px] text-white/30">{unit}</span>}
      </span>
    </div>
  )
}

// ── Animated blueprint cross-hair ─────────────────────────
function BlueprintCrosshair() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute right-[8vw] top-1/2 hidden -translate-y-1/2 opacity-10 md:block"
      width={200}
      height={200}
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle cx={100} cy={100} r={90} fill="none" stroke="#2563EB" strokeWidth={0.5} strokeDasharray="4 4" />
      {/* Inner circle */}
      <circle cx={100} cy={100} r={60} fill="none" stroke="#2563EB" strokeWidth={0.5} />
      {/* Cross hairs */}
      <line x1={100} y1={10} x2={100} y2={40} stroke="#2563EB" strokeWidth={1} />
      <line x1={100} y1={160} x2={100} y2={190} stroke="#2563EB" strokeWidth={1} />
      <line x1={10} y1={100} x2={40} y2={100} stroke="#2563EB" strokeWidth={1} />
      <line x1={160} y1={100} x2={190} y2={100} stroke="#2563EB" strokeWidth={1} />
      {/* Center dot */}
      <circle cx={100} cy={100} r={3} fill="#C8A96E" />
      {/* Tick marks */}
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2
        const inner = 88, outer = 90
        return (
          <line
            key={i}
            x1={100 + Math.cos(angle) * inner}
            y1={100 + Math.sin(angle) * inner}
            x2={100 + Math.cos(angle) * outer}
            y2={100 + Math.sin(angle) * outer}
            stroke="#2563EB"
            strokeWidth={0.5}
          />
        )
      })}
      {/* Labels */}
      <text x={100} y={8} textAnchor="middle" fill="#2563EB" fontSize="6" fontFamily="monospace">N</text>
      <text x={100} y={198} textAnchor="middle" fill="#2563EB" fontSize="6" fontFamily="monospace">S</text>
    </svg>
  )
}

// ── ActBlueprint ──────────────────────────────────────────
export function ActBlueprint() {
  const sectionRef = useRef<HTMLElement>(null)
  const [textRef, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Parallax on chapter number ghost
  const chapterY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      id="scene-1"
      data-scene="blueprint"
      ref={sectionRef}
      className="scene-section scene-section--tall relative"
      aria-label="Blueprint phase"
      style={{ pointerEvents: 'none' }}
    >
      {/* Sticky content */}
      <div className="sticky top-0 flex h-screen flex-col justify-center px-[8vw]">

        {/* Chapter ghost number — parallax */}
        <motion.span
          className="font-display absolute right-[6vw] top-1/2 select-none text-[clamp(100px,15vw,200px)] leading-none text-white/[0.025]"
          style={{ y: chapterY, translateY: '-50%' }}
          aria-hidden="true"
        >
          01
        </motion.span>

        {/* Blueprint crosshair decoration */}
        <BlueprintCrosshair />

        <div ref={textRef}>
          {/* Chapter label */}
          <motion.div
            className="chapter-label"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Chapter 01
          </motion.div>

          {/* Headline */}
          <h2
            className="font-display max-w-[640px] uppercase"
            style={{ fontSize: 'clamp(48px,7vw,100px)', lineHeight: 0.92 }}
          >
            {['The', 'Blueprint', 'Comes Alive'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`inline-block ${line === 'Blueprint' ? 'text-gold' : 'text-white'}`}
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          {/* Body */}
          <motion.p
            className="mt-6 max-w-[400px] text-[clamp(13px,1.3vw,15px)] leading-[1.85] text-white/40"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            Every structure begins as a thought — a precise arrangement of lines and vectors
            in infinite space. We visualize the impossible before we build it.
          </motion.p>

          {/* Blueprint specs panel */}
          <motion.div
            className="mt-10 w-full max-w-[340px]"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.65 }}
          >
            <div
              className="rounded-sm border border-white/[0.06] p-5"
              style={{ background: 'rgba(37,99,235,0.03)', backdropFilter: 'blur(8px)' }}
            >
              <div className="font-display mb-4 text-[9px] tracking-[5px] text-blue-400 uppercase">
                Project Spec · Meridian One
              </div>
              <BlueprintSpec label="Site Area"      value="8,200"   unit="sqm" />
              <BlueprintSpec label="Total Floors"   value="52 G+51" />
              <BlueprintSpec label="Builtup Area"   value="1,38,000" unit="sqm" />
              <BlueprintSpec label="Structure Type" value="RCC + Steel Composite" />
              <BlueprintSpec label="Seismic Zone"   value="Zone IV" />
              <BlueprintSpec label="Green Rating"   value="IGBC Gold" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
