'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { COMPANY } from '@/data/company'

// ── Magnetic button ───────────────────────────────────────
function MagneticButton({
  children,
  primary = false,
  onClick,
}: {
  children: React.ReactNode
  primary?: boolean
  onClick?: () => void
}) {
  const btnRef = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setOffset({
      x: (e.clientX - cx) * 0.28,
      y: (e.clientY - cy) * 0.28,
    })
  }

  const onLeave = () => setOffset({ x: 0, y: 0 })

  if (primary) {
    return (
      <motion.button
        type="button"
        ref={btnRef}
        className="btn-gold relative"
        style={{ transform: `translate(${offset.x}px,${offset.y}px)` }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        data-hoverable="true"
        whileTap={{ scale: 0.97 }}
      >
        <span>{children}</span>
      </motion.button>
    )
  }

  return (
    <motion.button
      type="button"
      ref={btnRef}
      className="btn-ghost relative"
      style={{ transform: `translate(${offset.x}px,${offset.y}px)` }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      data-hoverable="true"
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  )
}

// ── Contact card ──────────────────────────────────────────
function ContactCard({
  label,
  value,
  href,
  icon,
  inView,
  delay,
}: {
  label: string
  value: string
  href?: string
  icon: React.ReactNode
  inView: boolean
  delay: number
}) {
  const content = (
    <>
      <div className="mb-2 text-gold opacity-60">{icon}</div>
      <div className="font-display text-[8px] tracking-[4px] text-white/30 uppercase">{label}</div>
      <div className="mt-1 text-[13px] text-white">{value}</div>
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className="glass-panel block rounded-sm p-5"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        data-hoverable="true"
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.div
      className="glass-panel rounded-sm p-5"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      data-hoverable="true"
    >
      {content}
    </motion.div>
  )
}

// ── Trust badges ──────────────────────────────────────────
const BADGES = [
  'ISO 9001:2015',
  'IGBC Member',
  'LEED AP',
  'IS:456 Compliant',
  'BIM Level 3',
]

// ── Testimonial ───────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote: 'CIVIX delivered our 48-floor tower 3 weeks ahead of schedule and ₹2Cr under budget.',
    name: 'Rajesh Kumar',
    role: 'MD, Prestige Group',
    initials: 'RK',
  },
  {
    quote: 'The NH-48 flyover project was handled with exceptional skill — zero safety incidents.',
    name: 'Asha Sharma',
    role: 'Director, NHAI',
    initials: 'AS',
  },
]

// ── Orbiting ring decoration ───────────────────────────────
function OrbitRing({ inView }: { inView: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1.5, delay: 0.5 }}
      aria-hidden="true"
    >
      {[400, 550, 700].map((r, i) => (
        <motion.div
          key={r}
          className="absolute rounded-full border border-gold/[0.04]"
          style={{ width: r, height: r }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 60 + i * 20, ease: 'linear', repeat: Infinity }}
        />
      ))}
    </motion.div>
  )
}

// ── ActCTA ────────────────────────────────────────────────
export function ActCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const openProjectEmail = () => {
    window.location.href =
      'mailto:rohandekarande@gmail.com?subject=Start%20a%20CIVIX%20Project&body=Hello%20CIVIX%2C%0A%0AI%20would%20like%20to%20start%20a%20new%20project.%0A%0AProject%20type%3A%0ALocation%3A%0ATimeline%3A%0ABudget%20range%3A%0APhone%20number%3A%0A%0ARegards%2C'
  }

  const openConsultationEmail = () => {
    window.location.href =
      'mailto:rohandekarande@gmail.com?subject=Schedule%20a%20CIVIX%20Consultation&body=Hello%20CIVIX%2C%0A%0AI%20would%20like%20to%20schedule%20a%20consultation.%0A%0APreferred%20date%3A%0APreferred%20time%3A%0APhone%20number%3A%0AProject%20details%3A%0A%0ARegards%2C'
  }

  const whatsappHref = `https://wa.me/${COMPANY.contact.whatsapp}?text=${encodeURIComponent(
    'Hello CIVIX, I would like to discuss a construction project.'
  )}`

  return (
    <section
      id="scene-8"
      data-scene="cta"
      ref={sectionRef}
      className="scene-section scene-section--interactive relative flex-col overflow-hidden px-[8vw] py-28 text-center"
      aria-label="Contact and CTA"
    >
      {/* Animated background rings */}
      <OrbitRing inView={inView} />

      {/* Scaled premium glow */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ scale: 1.02 }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% 50%,rgba(200,169,110,0.07) 0%,transparent 70%)',
          }}
        />
      </motion.div>

      <div ref={ref} className="relative z-10 flex w-full max-w-[900px] flex-col items-center">

        {/* Overline */}
        <motion.div
          className="mb-8 flex items-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="h-px w-12 bg-gold/40" />
          <span className="font-display text-[10px] tracking-[8px] text-gold uppercase">
            Ready to Build the Future
          </span>
          <span className="h-px w-12 bg-gold/40" />
        </motion.div>

        {/* Main CTA headline */}
        <h2
          className="font-display uppercase"
          style={{ fontSize: 'clamp(60px,10vw,140px)', lineHeight: 0.88 }}
        >
          {[
            { word: 'Your',   style: 'outline' },
            { word: 'Vision', style: 'gold'    },
            { word: 'Awaits', style: 'outline' },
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
                transition={{ duration: 1.1, delay: 0.18 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Body */}
        <motion.p
          className="mx-auto mt-8 max-w-[520px] text-[clamp(14px,1.5vw,17px)] leading-[1.85] text-white/40"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.55 }}
        >
          From the first blueprint to the final beam — we engineer structures that define skylines,
          connect cities, and outlast generations. Your vision deserves a builder who won&apos;t compromise.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          <MagneticButton primary onClick={openProjectEmail}>
            <span>Start Your Project →</span>
          </MagneticButton>
          <MagneticButton onClick={openConsultationEmail}>
            Schedule a Consultation
          </MagneticButton>
        </motion.div>

        {/* Testimonial carousel */}
        <motion.div
          className="mx-auto mt-16 w-full max-w-[600px]"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.85 }}
        >
          <div
            className="glass-panel rounded-sm p-6 text-left"
          >
            <div className="font-display mb-3 text-[8px] tracking-[5px] text-gold uppercase">
              Client Testimonial
            </div>
            <p className="text-[13px] italic leading-[1.8] text-white/55">
              &ldquo;{TESTIMONIALS[activeTestimonial]?.quote}&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full font-display text-[12px] text-black"
                style={{ background: 'linear-gradient(135deg,#C8A96E,#E8C97E)' }}
              >
                {TESTIMONIALS[activeTestimonial]?.initials}
              </div>
              <div>
                <div className="font-display text-[12px] tracking-[1px] text-white">
                  {TESTIMONIALS[activeTestimonial]?.name}
                </div>
                <div className="font-display text-[9px] tracking-[2px] text-gold/60">
                  {TESTIMONIALS[activeTestimonial]?.role}
                </div>
              </div>
              {/* Navigation dots */}
              <div className="ml-auto flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: i === activeTestimonial ? 20 : 6,
                      background: i === activeTestimonial ? '#C8A96E' : 'rgba(255,255,255,0.15)',
                    }}
                    aria-label={`Testimonial ${i + 1}`}
                    data-hoverable="true"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          className="mt-12 grid w-full grid-cols-1 gap-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
        >
          <ContactCard
            label="Phone"
            value={COMPANY.contact.phone}
            href={`tel:${COMPANY.contact.mobile.replace(/\s/g, '')}`}
            inView={inView}
            delay={1.0}
            icon={
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            }
          />
          <ContactCard
            label="Email"
            value={COMPANY.contact.email}
            href={`mailto:${COMPANY.contact.email}`}
            inView={inView}
            delay={1.1}
            icon={
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            }
          />
          <ContactCard
            label="WhatsApp"
            value={COMPANY.contact.phone}
            href={whatsappHref}
            inView={inView}
            delay={1.2}
            icon={
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M21 11.5a8.5 8.5 0 01-12.75 7.36L3 20l1.26-5.08A8.5 8.5 0 1121 11.5z" />
                <path d="M8.5 9.5c.5 2.5 2 4 4.5 5l1.5-1.5 2 1c-.3 1.2-1.2 2-2.5 2-3.8 0-7-3.2-7-7 0-1.3.8-2.2 2-2.5l1 2-1.5 1.5z" />
              </svg>
            }
          />
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3 }}
        >
          {BADGES.map(badge => (
            <span
              key={badge}
              className="font-display rounded-full border border-white/[0.08] px-3 py-1 text-[8px] tracking-[2px] text-white/20 uppercase"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
