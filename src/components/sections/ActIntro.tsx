'use client'

import { motion } from 'framer-motion'
import { useSceneStore } from '@/store/useSceneStore'
import { HeroVideo } from '@/components/ui/HeroVideo'

const wordVariants = {
  hidden:  { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.1,
      delay: i * 0.18,
      ease: [0.16, 1, 0.3, 1] as number[],
    },
  }),
}

export function ActIntro() {
  const isLoaded = useSceneStore(s => s.isLoaded)

  return (
    <section
      id="scene-0"
      data-scene="void"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden px-[6vw] pb-[9vh] pt-32"
      style={{ pointerEvents: 'none' }}
      aria-label="CIVIX Engineering Introduction"
    >
      {/* Hero video background — renders only when /public/videos/* exist */}
      <HeroVideo overlayOpacity={0.5} />

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: `
            radial-gradient(circle at 72% 38%, rgba(255,255,255,0.1), transparent 28%),
            linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.48) 38%, rgba(0,0,0,0.18) 64%, rgba(0,0,0,0.78) 100%),
            linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 34%, rgba(0,0,0,0.84) 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1240px]">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-5 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-white/45" />
          <span className="font-display text-[10px] tracking-[6px] text-gold uppercase">
            Est. 1998 / Mumbai, India
          </span>
        </motion.div>

        {/* Hero headline */}
        <h1
          className="max-w-[920px] font-serif text-[64px] uppercase leading-[0.78] sm:text-[96px] lg:text-[126px] xl:text-[148px]"
          style={{
            letterSpacing: 0,
            textShadow: '0 24px 90px rgba(0,0,0,0.75)',
          }}
          aria-label="CIVIX Engineering"
        >
          {[
            { word: 'CIVIX',       muted: false },
            { word: 'ENGINEERING', muted: true  },
          ].map(({ word, muted }, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                style={{
                  color: muted ? 'rgba(255,255,255,0.78)' : '#ffffff',
                }}
                variants={wordVariants}
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
                custom={i}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          className="mt-7 max-w-xl font-body text-sm leading-7 text-white/62 sm:text-base"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          Cinematic civil engineering for towers, infrastructure, industrial campuses, and landmark spaces across India.
        </motion.p>

        {/* Stats strip */}
        <motion.div
          className="mt-9 flex flex-wrap items-center gap-6 sm:gap-9"
          initial={{ opacity: 0, y: 12 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.5 }}
        >
          {[
            { val: '523+',    label: 'Projects'   },
            { val: '26+',     label: 'Years'       },
            { val: '₹4,200Cr', label: 'Delivered' },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-6 sm:gap-8">
              {i > 0 && <span className="hidden h-6 w-px bg-white/10 sm:block" aria-hidden="true" />}
              <div>
                <div
                  className="font-display leading-none text-white"
                  style={{ fontSize: 'clamp(20px,2.3vw,28px)' }}
                >
                  {s.val}
                </div>
                <div className="font-display mt-2 text-[9px] tracking-[3px] text-gold uppercase">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-10 right-[6vw] z-10 hidden flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2 }}
        aria-hidden="true"
      >
        <div
          className="h-20 w-px"
          style={{
            background: 'linear-gradient(180deg,#C8A96E 0%,transparent 100%)',
            animation:  'scrollLine 2s ease-in-out infinite',
          }}
        />
        <span
          className="font-display text-[9px] tracking-[5px] text-white/30"
          style={{ writingMode: 'vertical-rl' }}
        >
          SCROLL
        </span>
      </motion.div>

      {/* HUD overlays — desktop */}
      <motion.div
        className="hud-text absolute left-[6vw] top-32 z-10 hidden md:block"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.8 }}
        aria-hidden="true"
      >
        <div>LOC · 19°0&apos;N · 72°52&apos;E · MUMBAI</div>
        <div>CIVIX ENGINEERING · EST. 1998 · ISO 9001:2015</div>
      </motion.div>

      <motion.div
        className="hud-text absolute right-[6vw] top-32 z-10 hidden text-right md:block"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.9 }}
        aria-hidden="true"
      >
        <div>LEED AP · BIM LEVEL 3 · SEISMIC ZONE IV</div>
        <div>IGBC MEMBER · CREDAI · CII AWARD 2022</div>
      </motion.div>
    </section>
  )
}
