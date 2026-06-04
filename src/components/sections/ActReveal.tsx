'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

// ── Completion badge ───────────────────────────────────────
function CompletionBadge({ inView }: { inView: boolean }) {
  return (
    <motion.div
      className="inline-flex items-center gap-3 rounded-full border border-gold/20 px-5 py-2"
      style={{ background: 'rgba(200,169,110,0.06)' }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <span
        className="h-2 w-2 rounded-full bg-gold"
        style={{ animation: 'pulse 2s infinite' }}
      />
      <span className="font-display text-[9px] tracking-[4px] text-gold uppercase">
        Structure Complete
      </span>
    </motion.div>
  )
}

// ── Reveal spec strip ──────────────────────────────────────
function SpecStrip({ inView }: { inView: boolean }) {
  const specs = [
    { label: 'Floors',    value: '52' },
    { label: 'Contract',  value: '₹920 Cr' },
    { label: 'Duration',  value: '30 Months' },
    { label: 'Built-up',  value: '1.38L sqm' },
  ]

  return (
    <motion.div
      className="mt-12 flex flex-wrap items-center justify-center gap-0 border-t border-white/[0.06]"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: 1.1 }}
    >
      {specs.map((s, i) => (
        <div key={s.label} className="flex items-stretch">
          {i > 0 && <div className="my-4 w-px bg-white/[0.06]" />}
          <div className="flex flex-col items-center px-8 py-4">
            <span className="font-display text-[clamp(18px,2.5vw,28px)] leading-none text-gold">
              {s.value}
            </span>
            <span className="font-display mt-1.5 text-[8px] tracking-[3px] text-white/30 uppercase">
              {s.label}
            </span>
          </div>
        </div>
      ))}
    </motion.div>
  )
}

// ── ActReveal ─────────────────────────────────────────────
export function ActReveal() {
  const sectionRef = useRef<HTMLElement>(null)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Cinematic zoom-in on the massive text
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])

  return (
    <section
      id="scene-4"
      data-scene="golden"
      ref={sectionRef}
      className="scene-section scene-section--medium relative"
      aria-label="Building complete reveal"
      style={{ pointerEvents: 'none' }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center text-center">

        {/* Radial glow behind text */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 50% 55%,rgba(200,169,110,0.1) 0%,transparent 70%)',
          }}
          aria-hidden="true"
        />

        <motion.div ref={ref} style={{ scale, opacity }}>

          {/* Chapter label */}
          <motion.div
            className="chapter-label mb-6 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Chapter 04
          </motion.div>

          {/* Massive reveal text */}
          <div
            className="font-display uppercase"
            style={{ fontSize: 'clamp(80px,14vw,200px)', lineHeight: 0.85 }}
          >
            {[
              { word: 'STRUCTURE', style: 'outline' },
              { word: 'COMPLETE',  style: 'gold'    },
            ].map(({ word, style }, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  style={
                    style === 'outline'
                      ? { WebkitTextStroke: '1px rgba(255,255,255,0.22)', color: 'transparent' }
                      : { color: '#C8A96E' }
                  }
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.2 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Completion badge */}
          <div className="mt-8">
            <CompletionBadge inView={inView} />
          </div>

          {/* Project spec strip */}
          <SpecStrip inView={inView} />

          {/* Awards row */}
          <motion.div
            className="mt-8 flex items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.3 }}
          >
            {['IGBC GOLD', 'IS:456 COMPLIANT', 'ISO 9001:2015'].map(award => (
              <span
                key={award}
                className="font-display rounded-full border border-white/10 px-3 py-1 text-[8px] tracking-[3px] text-white/25 uppercase"
              >
                {award}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
