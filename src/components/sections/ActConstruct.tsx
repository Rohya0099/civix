'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSceneStore } from '@/store/useSceneStore'
import { useInView } from '@/hooks/useInView'

// ── Floor indicator ────────────────────────────────────────
const FLOORS = [
  { id: 'roof', label: 'Roof',       elev: '172m', threshold: 0.95 },
  { id: 'f48',  label: 'FL 48',      elev: '168m', threshold: 0.80 },
  { id: 'f36',  label: 'FL 36',      elev: '126m', threshold: 0.60 },
  { id: 'f24',  label: 'FL 24',      elev:  '84m', threshold: 0.40 },
  { id: 'f12',  label: 'FL 12',      elev:  '42m', threshold: 0.20 },
  { id: 'f01',  label: 'FL 01',      elev:   '4m', threshold: 0.05 },
  { id: 'base', label: 'Foundation', elev:  '-5m', threshold: 0.00 },
]

function FloorIndicator({
  label,
  elev,
  active,
  delay,
}: {
  label: string
  elev: string
  active: boolean
  delay: number
}) {
  return (
    <motion.div
      className="flex items-center gap-3 py-1.5"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {/* Fill bar */}
      <div className="relative h-px w-14 bg-white/10">
        <div
          className="absolute inset-y-0 left-0 transition-all duration-500"
          style={{ width: active ? '100%' : '0%', background: '#C8A96E' }}
        />
      </div>
      {/* Labels */}
      <span
        className="font-display text-[10px] tracking-[3px] transition-colors duration-300 uppercase"
        style={{ color: active ? '#C8A96E' : 'rgba(255,255,255,0.3)' }}
      >
        {label}
      </span>
      <span
        className="font-display ml-auto text-[9px] tracking-[2px] transition-opacity duration-300"
        style={{ color: 'rgba(255,255,255,0.2)', opacity: active ? 1 : 0 }}
      >
        {elev}
      </span>
    </motion.div>
  )
}

// ── Construction live ticker ───────────────────────────────
function LiveTicker({ buildProgress }: { buildProgress: number }) {
  const floors = Math.floor(buildProgress * 52)
  const pct    = Math.round(buildProgress * 100)

  return (
    <div
      className="mt-8 rounded-sm border border-white/[0.06] p-4"
      style={{ background: 'rgba(255,255,255,0.015)', backdropFilter: 'blur(10px)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-display text-[8px] tracking-[5px] text-gold uppercase">
          Live Build Progress
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" style={{ animation: 'pulse 1.5s infinite' }} />
          <span className="font-display text-[8px] tracking-[3px] text-emerald-400">ACTIVE</span>
        </span>
      </div>
      {/* Progress bar */}
      <div className="h-px w-full bg-white/10">
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#6B5A38,#C8A96E)' }}
        />
      </div>
      <div className="mt-2 flex justify-between">
        <span className="hud-text">FL {String(floors).padStart(2, '0')} / 52</span>
        <span className="font-display text-[10px] text-gold">{pct}%</span>
      </div>
    </div>
  )
}

// ── ActConstruct ──────────────────────────────────────────
export function ActConstruct() {
  const sectionRef = useRef<HTMLElement>(null)
  const [textRef, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  const sceneProgress = useSceneStore(s =>
    s.scene.sceneId === 'construct' ? s.scene.sceneProgress : 0
  )
  const buildProgress = useSceneStore(s => s.scene.buildProgress)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const chapterX = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      id="scene-2"
      data-scene="construct"
      ref={sectionRef}
      className="scene-section scene-section--tall relative"
      aria-label="Construction phase"
      style={{ pointerEvents: 'none' }}
    >
      <div className="sticky top-0 flex h-screen items-center px-[8vw]">

        {/* Ghost chapter number */}
        <motion.span
          className="font-display absolute right-[6vw] top-1/2 select-none text-[clamp(100px,15vw,200px)] leading-none text-white/[0.025]"
          style={{ x: chapterX, translateY: '-50%' }}
          aria-hidden="true"
        >
          02
        </motion.span>

        {/* Left text */}
        <div className="flex-1" ref={textRef}>
          <motion.div
            className="chapter-label"
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Chapter 02
          </motion.div>

          <h2
            className="font-display uppercase"
            style={{ fontSize: 'clamp(48px,7vw,100px)', lineHeight: 0.92 }}
          >
            {['Rising', 'Floor', 'by Floor'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`inline-block ${line === 'Floor' ? 'text-gold' : 'text-white'}`}
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            className="mt-6 max-w-[380px] text-[clamp(13px,1.3vw,15px)] leading-[1.85] text-white/40"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            Precision-engineered concrete and steel rise from the earth.
            52 floors. 138,000 square meters. Zero compromises.
          </motion.p>

          {/* Live ticker */}
          <motion.div
            className="mt-6 max-w-[340px]"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.7 }}
          >
            <LiveTicker buildProgress={buildProgress} />
          </motion.div>
        </div>

        {/* Right: floor indicators */}
        <div
          className="absolute right-[8vw] top-1/2 flex -translate-y-1/2 flex-col gap-0"
          style={{ pointerEvents: 'none' }}
          aria-label="Floor construction progress"
        >
          {FLOORS.map((floor, i) => (
            <FloorIndicator
              key={floor.id}
              label={floor.label}
              elev={floor.elev}
              active={sceneProgress >= floor.threshold}
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
