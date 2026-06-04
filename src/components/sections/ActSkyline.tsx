'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

// ── Twinkling skyline SVG ──────────────────────────────────
function SkylineSVG() {
  // Building windows that flicker via CSS
  const windowDots = Array.from({ length: 40 }, (_, i) => ({
    x: 80 + i * 32,
    y: 260 + Math.sin(i * 0.8) * 40,
    delay: `${(i * 0.15) % 3}s`,
  }))

  return (
    <svg
      viewBox="0 0 1400 400"
      preserveAspectRatio="xMidYMax meet"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* City silhouette */}
      <path
        d="M0,400 L0,280 L60,280 L60,200 L80,200 L80,160 L90,160 L90,120 L100,120 L100,160
           L110,160 L110,200 L130,200 L130,280 L160,280 L160,240 L180,240 L180,180 L195,180
           L195,140 L210,140 L210,100 L215,100 L215,60 L220,60 L220,100 L225,100 L225,140
           L240,140 L240,180 L255,180 L255,240 L280,240 L280,260 L320,260 L320,200 L340,200
           L340,150 L360,150 L360,200 L380,200 L380,260 L420,260 L420,230 L460,230 L460,170
           L480,170 L480,130 L490,130 L490,80 L495,80 L495,30 L500,30 L500,80 L505,80
           L505,130 L520,130 L520,170 L540,170 L540,230 L580,230 L580,250 L620,250 L620,190
           L650,190 L650,140 L680,140 L680,190 L710,190 L710,250 L760,250 L760,220 L800,220
           L800,160 L820,160 L820,110 L840,110 L840,160 L860,160 L860,220 L900,220 L900,260
           L950,260 L950,200 L980,200 L980,150 L1000,150 L1000,100 L1010,100 L1010,60 L1020,60
           L1020,100 L1030,100 L1030,150 L1060,150 L1060,200 L1090,200 L1090,260 L1140,260
           L1140,230 L1180,230 L1180,280 L1220,280 L1220,240 L1260,240 L1260,280 L1300,280
           L1300,260 L1340,260 L1340,300 L1400,300 L1400,400 Z"
        fill="white"
        opacity={0.07}
      />

      {/* Twinkling windows */}
      {windowDots.map((dot, i) => (
        <rect
          key={i}
          x={dot.x}
          y={dot.y}
          width={2}
          height={2}
          fill="#C8A96E"
          opacity={0}
          style={{
            animation: `twinkleWin 3s ${dot.delay} ease-in-out infinite`,
          }}
        />
      ))}
    </svg>
  )
}

// ── City name pills ────────────────────────────────────────
const CITIES = [
  { name: 'Mumbai',    projects: 180 },
  { name: 'Delhi',     projects: 95  },
  { name: 'Bangalore', projects: 72  },
  { name: 'Hyderabad', projects: 64  },
  { name: 'Pune',      projects: 89  },
]

// ── ActSkyline ────────────────────────────────────────────
export function ActSkyline() {
  const sectionRef = useRef<HTMLElement>(null)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Parallax — SVG moves slower than scroll
  const skylineY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section
      id="scene-7"
      data-scene="skyline"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
      style={{ pointerEvents: 'none' }}
      aria-label="Skyline reveal"
    >
      {/* SVG skyline — parallax */}
      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[55%]"
        style={{ y: skylineY }}
        aria-hidden="true"
      >
        <SkylineSVG />
      </motion.div>

      {/* Dusk gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,rgba(12,8,28,0.6) 0%,transparent 40%,transparent 60%,rgba(4,2,8,0.8) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div ref={ref} className="relative z-10 text-center">

        <motion.div
          className="chapter-label mb-8 justify-center"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Chapter 05
        </motion.div>

        {/* Main heading */}
        <div
          className="font-display uppercase"
          style={{ fontSize: 'clamp(60px,10vw,140px)', lineHeight: 0.9 }}
        >
          {[
            { word: 'WE BUILT',  style: 'white'   },
            { word: 'THIS',      style: 'gold'     },
            { word: 'SKYLINE',   style: 'outline'  },
          ].map(({ word, style }, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                style={
                  style === 'outline'
                    ? { WebkitTextStroke: '1px rgba(255,255,255,0.2)', color: 'transparent' }
                    : { color: style === 'gold' ? '#C8A96E' : '#ffffff' }
                }
                initial={{ y: '105%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.18 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        {/* City pills */}
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {CITIES.map((city, i) => (
            <motion.div
              key={city.name}
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2"
              style={{ background: 'rgba(255,255,255,0.03)' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="h-1 w-1 rounded-full bg-gold opacity-60" />
              <span className="font-display text-[10px] tracking-[2px] text-white/50">
                {city.name}
              </span>
              <span className="font-display text-[9px] text-gold/60">
                {city.projects}+
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Pan India label */}
        <motion.p
          className="font-display mt-6 text-[clamp(11px,1.3vw,14px)] tracking-[6px] text-white/25 uppercase"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          Pan India · 17 Cities · 26+ Years
        </motion.p>
      </div>

      {/* Twinkle keyframe — defined inline */}
      <style>{`
        @keyframes twinkleWin {
          0%,100% { opacity: 0; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </section>
  )
}
