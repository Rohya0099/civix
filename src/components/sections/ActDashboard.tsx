'use client'

import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { KPIS } from '@/data/stats'

// ── KPI Radial ring ────────────────────────────────────────
const CIRC = 220  // 2πr for r=35

function KPIRing({
  label,
  value,
  color,
  dashOffset,
  triggered,
  delay,
}: {
  label: string
  value: number
  color: string
  dashOffset: number
  triggered: boolean
  delay: number
}) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={triggered ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 80 80" width={80} height={80} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={40} cy={40} r={35} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
          <circle
            cx={40} cy={40} r={35}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={triggered ? dashOffset : CIRC}
            style={{ transition: `stroke-dashoffset 2s ${delay}s cubic-bezier(0.16,1,0.3,1)` }}
          />
        </svg>
        <span
          className="font-display absolute inset-0 flex items-center justify-center text-[13px]"
          style={{ color }}
        >
          {value}%
        </span>
      </div>
      <span className="font-display text-[8px] tracking-[2px] text-white/35 uppercase">
        {label}
      </span>
    </motion.div>
  )
}

// ── Mini bar chart ─────────────────────────────────────────
function MiniBarChart({ triggered }: { triggered: boolean }) {
  const bars = [42, 58, 37, 74, 52, 85, 96, 100]
  return (
    <div className="flex h-16 items-end gap-1.5">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t-sm"
          style={{ background: 'linear-gradient(180deg,#E8C97E,#C8A96E)' }}
          initial={{ height: 0, opacity: 0.15 }}
          animate={triggered ? { height: `${h}%`, opacity: 0.55 } : {}}
          transition={{ duration: 0.8, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  )
}

// ── Blueprint scanner panel ────────────────────────────────
function BlueprintScanner() {
  return (
    <div
      className="relative h-52 overflow-hidden border"
      style={{ background: 'rgba(37,99,235,0.03)', borderColor: 'rgba(37,99,235,0.12)' }}
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,99,235,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.08) 1px,transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Laser scan */}
      <div
        className="absolute left-0 right-0 h-0.5"
        style={{
          background: 'linear-gradient(90deg,transparent,#C8A96E,transparent)',
          animation: 'blueprintScan 3s linear infinite',
        }}
      />
      {/* Mini building SVG */}
      <div className="absolute bottom-0 left-1/2 flex w-24 -translate-x-1/2 flex-col gap-px">
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className="flex h-4 items-center justify-evenly border"
            style={{
              borderColor: 'rgba(200,169,110,0.35)',
              background:
                i === 4 ? 'rgba(200,169,110,0.1)' : 'rgba(200,169,110,0.04)',
              marginBottom: 1,
            }}
          >
            {[0, 1, 2].map(w => (
              <div
                key={w}
                className="h-2 w-2"
                style={{
                  background:
                    i === 4 && w === 0
                      ? 'rgba(200,169,110,0.85)'
                      : 'rgba(200,169,110,0.28)',
                }}
              />
            ))}
          </div>
        ))}
      </div>
      {/* Corner labels */}
      <span className="hud-text absolute right-2 top-2">PRESTIGE TOWER</span>
      <span className="hud-text absolute bottom-2 left-2">MUM-2024-PT-01</span>
    </div>
  )
}

// ── Glass panel ────────────────────────────────────────────
function DashPanel({
  children,
  className = '',
  delay = 0,
  triggered = false,
  gold = false,
}: {
  children: ReactNode
  className?: string
  delay?: number
  triggered?: boolean
  gold?: boolean
}) {
  return (
    <motion.div
      className={`glass-panel rounded-sm p-6 ${className}`}
      style={gold ? { borderColor: 'rgba(200,169,110,0.2)' } : {}}
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      animate={triggered ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ── ActDashboard ──────────────────────────────────────────
export function ActDashboard() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  const projectCount = useCountUp({ end: 523, trigger: inView, duration: 2200 })
  const revenueCount = useCountUp({ end: 4200, trigger: inView, duration: 2600 })
  const yearsCount   = useCountUp({ end: 26,  trigger: inView, duration: 1800 })
  const teamCount    = useCountUp({ end: 912, trigger: inView, duration: 2000 })

  return (
    <section
      id="scene-5"
      data-scene="dashboard"
      className="scene-section scene-section--interactive relative flex-col px-[6vw] py-28"
      aria-label="Engineering dashboard"
    >
      {/* Section header */}
      <div className="mb-12 w-full max-w-[1400px]">
        <div className="chapter-label">Engineering Intelligence</div>
        <h2
          className="font-display uppercase text-white/90"
          style={{ fontSize: 'clamp(36px,5vw,64px)', lineHeight: 0.95 }}
        >
          By the Numbers
        </h2>
      </div>

      {/* Dashboard grid */}
      <div
        ref={ref}
        className="grid w-full max-w-[1400px] grid-cols-1 gap-4 md:grid-cols-3"
      >
        {/* ── LEFT ── */}
        <div className="flex flex-col gap-4">
          <DashPanel triggered={inView} delay={0}>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-gold uppercase">
              Projects Delivered
            </div>
            <div className="font-display text-[clamp(40px,4vw,64px)] leading-none text-white">
              {projectCount}+
            </div>
            <div className="mt-1 text-[11px] text-white/30">Across 17 Indian Cities</div>
            <div className="mt-4">
              <MiniBarChart triggered={inView} />
            </div>
          </DashPanel>

          <DashPanel triggered={inView} delay={0.1}>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-gold uppercase">
              Revenue Delivered
            </div>
            <div className="font-display text-[clamp(40px,4vw,64px)] leading-none text-white">
              ₹{revenueCount}
              <span className="text-[0.4em] text-white/30">Cr+</span>
            </div>
            <div className="mt-1 text-[11px] text-white/30">FY 2024–25</div>
            {/* Sparkline */}
            <div className="mt-4 h-px w-full bg-white/[0.06]" />
            <div className="mt-3 flex justify-between">
              {['FY21', 'FY22', 'FY23', 'FY24', 'FY25'].map((yr, i) => (
                <div key={yr} className="flex flex-col items-center gap-1">
                  <span className="font-display text-[8px] text-white/20">{yr}</span>
                  <div
                    className="w-1 rounded-full bg-gold/40"
                    style={{ height: [24, 36, 52, 70, 90][i] }}
                  />
                </div>
              ))}
            </div>
          </DashPanel>
        </div>

        {/* ── CENTER ── */}
        <div className="flex flex-col gap-4">
          <DashPanel triggered={inView} delay={0.15}>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-gold uppercase">
              Live Project Monitor — Prestige Tower, Mumbai
            </div>
            <BlueprintScanner />
          </DashPanel>

          <DashPanel triggered={inView} delay={0.2}>
            <div className="font-display mb-5 text-[8px] tracking-[5px] text-gold uppercase">
              KPI Performance Matrix
            </div>
            <div className="flex flex-wrap gap-6">
              {KPIS.map((kpi, i) => (
                <KPIRing
                  key={kpi.label}
                  label={kpi.label}
                  value={kpi.value}
                  color={kpi.color}
                  dashOffset={kpi.dashOffset}
                  triggered={inView}
                  delay={0.25 + i * 0.12}
                />
              ))}
            </div>
          </DashPanel>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-col gap-4">
          <DashPanel triggered={inView} delay={0.1}>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-gold uppercase">
              Experience
            </div>
            <div className="font-display text-[clamp(40px,4vw,64px)] leading-none text-white">
              {yearsCount}+
            </div>
            <div className="mt-1 text-[11px] text-white/30">Years of Excellence</div>
          </DashPanel>

          <DashPanel triggered={inView} delay={0.2}>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-gold uppercase">
              Team Strength
            </div>
            <div className="font-display text-[clamp(40px,4vw,64px)] leading-none text-white">
              {teamCount}<span className="text-[0.4em] text-white/30">+</span>
            </div>
            <div className="mt-1 text-[11px] text-white/30">Engineers & Architects</div>
          </DashPanel>

          {/* System status */}
          <DashPanel triggered={inView} delay={0.3} gold>
            <div className="font-display mb-4 text-[8px] tracking-[5px] text-emerald-400 uppercase">
              System Status
            </div>
            <div className="mb-4 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                style={{ animation: 'pulse 1.5s infinite' }}
              />
              <span className="font-display text-[10px] tracking-[2px]">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
            <div className="hud-text space-y-2">
              {[
                'PROJECT PIPELINE: ACTIVE',
                'QUALITY CONTROL: ACTIVE',
                'SAFETY MONITOR: ACTIVE',
                'CLIENT PORTAL: ACTIVE',
                'BIM MODEL: SYNCED',
              ].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-emerald-400">●</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </DashPanel>
        </div>
      </div>
    </section>
  )
}
