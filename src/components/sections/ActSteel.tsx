'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

// ── Animated stat ─────────────────────────────────────────
function SteelStat({
  value,
  label,
  sub,
  delay,
  inView,
}: {
  value: string
  label: string
  sub?: string
  delay: number
  inView: boolean
}) {
  return (
    <motion.div
      className="flex flex-col gap-2"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <span
        className="font-display leading-none text-gold"
        style={{ fontSize: 'clamp(40px,5vw,72px)' }}
      >
        {value}
      </span>
      <span className="font-display text-[10px] tracking-[4px] text-white/40 uppercase">
        {label}
      </span>
      {sub && (
        <span className="font-display text-[8px] tracking-[2px] text-white/20 uppercase">
          {sub}
        </span>
      )}
    </motion.div>
  )
}

// ── Steel joint diagram ────────────────────────────────────
function SteelDiagram({ inView }: { inView: boolean }) {
  return (
    <motion.div
      className="hidden md:block"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 240" width={220} height={220} style={{ opacity: 0.18 }}>
        {/* Horizontal beam */}
        <rect x={20} y={112} width={200} height={16} fill="none" stroke="#8A9BB0" strokeWidth={1} />
        {/* Vertical column */}
        <rect x={112} y={20} width={16} height={200} fill="none" stroke="#8A9BB0" strokeWidth={1} />
        {/* Diagonal braces */}
        <line x1={20} y1={128} x2={112} y2={112} stroke="#C8A96E" strokeWidth={0.8} opacity={0.6} />
        <line x1={220} y1={128} x2={128} y2={112} stroke="#C8A96E" strokeWidth={0.8} opacity={0.6} />
        <line x1={112} y1={20} x2={128} y2={112} stroke="#C8A96E" strokeWidth={0.8} opacity={0.6} />
        <line x1={128} y1={220} x2={112} y2={128} stroke="#C8A96E" strokeWidth={0.8} opacity={0.6} />
        {/* Bolt holes */}
        {[
          [112, 80], [128, 80], [112, 160], [128, 160],
          [80, 112], [80, 128], [160, 112], [160, 128],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={4} fill="none" stroke="#8A9BB0" strokeWidth={0.8} />
        ))}
        {/* Center cross */}
        <circle cx={120} cy={120} r={8} fill="none" stroke="#C8A96E" strokeWidth={1} />
        <circle cx={120} cy={120} r={2} fill="#C8A96E" />
        {/* Labels */}
        <text x={25} y={108} fill="#8A9BB0" fontSize="6" fontFamily="monospace">BEAM — HEB 400</text>
        <text x={135} y={35} fill="#8A9BB0" fontSize="6" fontFamily="monospace" transform="rotate(90,135,35)">COL — SHS 350×20</text>
      </svg>
    </motion.div>
  )
}

// ── ActSteel ──────────────────────────────────────────────
export function ActSteel() {
  const sectionRef = useRef<HTMLElement>(null)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const chapterY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section
      id="scene-3"
      data-scene="steel"
      ref={sectionRef}
      className="scene-section scene-section--medium relative"
      aria-label="Steel structure phase"
      style={{ pointerEvents: 'none' }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-start justify-end px-[8vw] pb-[8vh]">

        {/* Ghost chapter */}
        <motion.span
          className="font-display absolute right-[6vw] top-1/2 select-none text-[clamp(100px,15vw,200px)] leading-none text-white/[0.025]"
          style={{ y: chapterY, translateY: '-50%' }}
          aria-hidden="true"
        >
          03
        </motion.span>

        <div className="w-full" ref={ref}>
          {/* Two-column layout */}
          <div className="flex flex-col gap-12 md:flex-row md:items-end md:gap-24">

            {/* Left: text */}
            <div className="flex-1">
              <motion.div
                className="chapter-label"
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7 }}
              >
                Chapter 03
              </motion.div>

              <h2
                className="font-display uppercase"
                style={{ fontSize: 'clamp(48px,7vw,100px)', lineHeight: 0.92 }}
              >
                {['Steel', 'Skeleton'].map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className={`inline-block ${line === 'Skeleton' ? 'text-gold' : 'text-white'}`}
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
                className="mt-6 max-w-[360px] text-[clamp(13px,1.3vw,15px)] leading-[1.85] text-white/40"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.4 }}
              >
                12,000 metric tons of high-grade structural steel. Each joint
                calculated to withstand seismic Zone IV conditions. Zero tolerance.
              </motion.p>

              {/* Technical note */}
              <motion.div
                className="mt-8 inline-flex items-center gap-3 border-l-2 border-gold/40 pl-4"
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div>
                  <div className="font-display text-[8px] tracking-[4px] text-gold uppercase">
                    IS:800-2007 · IS:2062
                  </div>
                  <div className="font-display mt-0.5 text-[10px] tracking-[2px] text-white/30">
                    Steel design per Indian Standards
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: diagram + stats */}
            <div className="flex flex-col items-start gap-10 md:items-end">
              <SteelDiagram inView={inView} />

              {/* Stats row */}
              <div className="flex flex-wrap gap-10 md:flex-col md:gap-6">
                <SteelStat value="12,000"  label="MT Structural Steel" sub="IS:2062 Grade E350" delay={0.3} inView={inView} />
                <SteelStat value="4,800"   label="Bolted Joints"       sub="High-tensile M30"   delay={0.45} inView={inView} />
                <SteelStat value="Zone IV" label="Seismic Compliance"  sub="IS:1893 Part 1"     delay={0.6}  inView={inView} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
