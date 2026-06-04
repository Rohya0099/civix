'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { PROJECTS, CATEGORIES } from '@/data/projects'
import { PROJECT_IMAGES, ASSETS_AVAILABLE, IMAGE_SIZES } from '@/data/assets'
import type { Project } from '@/types'

// ── Category accent colours ────────────────────────────────
const CATEGORY_BG: Record<string, string> = {
  commercial:     'rgba(200,169,110,0.08)',
  residential:    'rgba(37,99,235,0.08)',
  infrastructure: 'rgba(200,169,110,0.08)',
  industrial:     'rgba(239,68,68,0.08)',
  green:          'rgba(16,185,129,0.08)',
}

// ── ProjectVisual — SVG fallback when images not available ─
function ProjectVisual({ project }: { project: Project }) {
  const c = project.accentRgb

  if (project.category === 'infrastructure') {
    return (
      <svg viewBox="0 0 200 100" width={180} height={90} style={{ opacity: 0.55 }}>
        <line x1={10} y1={80} x2={190} y2={80} stroke={`rgba(${c},0.7)`} strokeWidth={2} />
        <line x1={50} y1={20} x2={50}  y2={80} stroke={`rgba(${c},0.5)`} strokeWidth={2} />
        <line x1={150} y1={20} x2={150} y2={80} stroke={`rgba(${c},0.5)`} strokeWidth={2} />
        <path d="M 50 20 Q 100 4 150 20" fill="none" stroke={`rgba(${c},0.7)`} strokeWidth={1.5} />
        {[70, 90, 110, 130].map(x => (
          <line key={x} x1={x} y1={28} x2={x} y2={80} stroke={`rgba(${c},0.28)`} strokeWidth={1} />
        ))}
        <text x={10} y={95} fill={`rgba(${c},0.35)`} fontSize="6" fontFamily="monospace">
          {project.size}
        </text>
      </svg>
    )
  }

  if (project.category === 'industrial') {
    return (
      <svg viewBox="0 0 160 120" width={150} height={110} style={{ opacity: 0.55 }}>
        <rect x={20}  y={55} width={120} height={60} fill="none" stroke={`rgba(${c},0.45)`} strokeWidth={1.5} />
        <rect x={40}  y={35} width={28}  height={20} fill="none" stroke={`rgba(${c},0.35)`} strokeWidth={1} />
        <rect x={90}  y={25} width={18}  height={30} fill="none" stroke={`rgba(${c},0.35)`} strokeWidth={1} />
        <line x1={20} y1={78} x2={140}   y2={78}     stroke={`rgba(${c},0.2)`}  strokeWidth={1} />
        <rect x={55}  y={80} width={14}  height={35} fill="none" stroke={`rgba(${c},0.35)`} strokeWidth={1} />
        <rect x={84}  y={80} width={14}  height={35} fill="none" stroke={`rgba(${c},0.35)`} strokeWidth={1} />
      </svg>
    )
  }

  if (project.category === 'green') {
    return (
      <svg viewBox="0 0 160 140" width={140} height={120} style={{ opacity: 0.55 }}>
        {Array.from({ length: 4 }, (_, i) => (
          <rect key={i} x={40} y={20 + i * 24} width={80} height={22}
            fill="none" stroke={`rgba(${c},0.4)`} strokeWidth={1} />
        ))}
        <rect x={45} y={12} width={70} height={8}
          fill={`rgba(${c},0.12)`} stroke={`rgba(${c},0.5)`} strokeWidth={0.8} />
        {[55, 70, 85, 100].map(x => (
          <line key={x} x1={x} y1={12} x2={x} y2={20} stroke={`rgba(${c},0.3)`} strokeWidth={0.5} />
        ))}
        <path d="M 20 80 Q 10 60 30 55 Q 20 70 35 75" fill={`rgba(${c},0.3)`} />
        <path d="M 140 80 Q 150 60 130 55 Q 140 70 125 75" fill={`rgba(${c},0.3)`} />
        <text x={40} y={135} fill={`rgba(${c},0.35)`} fontSize="6" fontFamily="monospace">LEED CERTIFIED</text>
      </svg>
    )
  }

  // Default tower
  const floorCount = project.floors ? Math.min(project.floors, 10) : 6
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="h-4 w-0.5"  style={{ background: `rgba(${c},0.5)` }} />
      <div className="h-1.5 w-16" style={{ background: `rgba(${c},0.5)` }} />
      {Array.from({ length: floorCount }, (_, i) => (
        <div key={i} className="flex items-center justify-evenly border"
          style={{ width: 64, height: 12, borderColor: `rgba(${c},0.3)`, background: `rgba(${c},0.04)` }}>
          {[0, 1, 2, 3].map(w => (
            <div key={w} className="h-1.5 w-2.5" style={{ background: `rgba(${c},0.35)` }} />
          ))}
        </div>
      ))}
      <div className="h-1.5 w-20" style={{ background: `rgba(${c},0.4)` }} />
    </div>
  )
}

// ── ProjectBackground ─────────────────────────────────────
// Renders next/image when asset is available, SVG fallback otherwise.
function ProjectBackground({
  project,
  hovered,
  priority,
}: {
  project:  Project
  hovered:  boolean
  priority: boolean
}) {
  const imgMeta = project.image ? PROJECT_IMAGES[project.id] : undefined
  const hasImage = ASSETS_AVAILABLE.projectImages && imgMeta

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={!hasImage ? { background: `${CATEGORY_BG[project.category] ?? 'rgba(20,20,30,1)'}, #0a0a14` } : {}}
      animate={{ scale: hovered ? 1.06 : 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {hasImage && imgMeta ? (
        <Image
          src={imgMeta.src}
          alt={imgMeta.alt}
          fill
          sizes={IMAGE_SIZES.gallery}
          quality={85}
          // priority only on first card (LCP candidate)
          priority={priority}
          // lazy load all other cards
          loading={priority ? 'eager' : 'lazy'}
          placeholder="blur"
          blurDataURL={imgMeta.blurDataURL}
          className="object-cover"
          style={{ objectPosition: 'center center' }}
        />
      ) : (
        <ProjectVisual project={project} />
      )}
    </motion.div>
  )
}

// ── ProjectCard ───────────────────────────────────────────
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false)
  const [ref, inView] = useInView<HTMLButtonElement>({ threshold: 0.1 })

  // First card is priority (above fold on desktop)
  const isPriority = index === 0

  const openProjectInquiry = () => {
    window.location.href =
      `mailto:rohandekarande@gmail.com?subject=${encodeURIComponent(`CIVIX project inquiry: ${project.name}`)}&body=${encodeURIComponent(`Hello CIVIX,\n\nI would like to know more about ${project.name}.\n\nMy project/location:\nMy timeline:\nMy phone number:\n\nRegards,`)}`
  }

  return (
    <motion.button
      type="button"
      ref={ref}
      className="group relative cursor-pointer overflow-hidden text-left"
      style={{ aspectRatio: '4/3' }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={openProjectInquiry}
      aria-label={`View project inquiry for ${project.name}`}
      data-hoverable="true"
    >
      {/* Background — image or SVG */}
      <ProjectBackground project={project} hovered={hovered} priority={isPriority} />

      {/* Gradient overlay on hover */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg,transparent 20%,rgba(0,0,0,0.94) 100%)' }}
        animate={{ opacity: hovered ? 1 : 0.15 }}
        transition={{ duration: 0.35 }}
      />

      {/* Gold top accent line */}
      <div
        className="absolute left-0 right-0 top-0 h-px transition-opacity duration-300"
        style={{
          background: `rgba(${project.accentRgb},0.6)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Category tag */}
      <div className="absolute left-4 top-4">
        <span
          className="font-display rounded-full px-2.5 py-0.5 text-[8px] tracking-[2px] uppercase"
          style={{
            background: `rgba(${project.accentRgb},0.16)`,
            color:      project.accent,
            border:     `1px solid rgba(${project.accentRgb},0.25)`,
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Info — slides up on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-5"
        animate={{ y: hovered ? 0 : 16, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3
          className="font-display uppercase tracking-[0.04em] text-white"
          style={{ fontSize: 'clamp(15px,1.8vw,22px)' }}
        >
          {project.name}
        </h3>
        <p
          className="font-display mt-1 text-[10px] tracking-[2px]"
          style={{ color: project.accent }}
        >
          {project.location} · {project.year} · {project.value}
        </p>
        <p className="mt-2 text-[11px] leading-[1.6] text-white/50 line-clamp-2">
          {project.description}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span className="font-display text-[9px] tracking-[3px] text-white/30">
            VIEW PROJECT
          </span>
          <svg width={16} height={8} viewBox="0 0 16 8" fill="none" aria-hidden="true">
            <path d="M0 4h14M10 1l4 3-4 3" stroke="rgba(255,255,255,0.3)" strokeWidth={0.8} />
          </svg>
        </div>
      </motion.div>
    </motion.button>
  )
}

// ── FilterTab ──────────────────────────────────────────────
function FilterTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-hoverable="true"
      aria-pressed={active}
      className="font-display relative rounded-full border px-5 py-2.5 text-[11px] tracking-[1.5px] uppercase transition-all duration-300"
      style={{
        borderColor: active ? 'transparent'              : 'rgba(255,255,255,0.1)',
        background:  active ? 'linear-gradient(135deg,#C8A96E,#E8C97E)' : 'transparent',
        color:       active ? '#000'                     : 'rgba(255,255,255,0.4)',
      }}
    >
      {label}
    </button>
  )
}

// ── ActGallery ────────────────────────────────────────────
export function ActGallery() {
  const [active, setActive] = useState<string>('all')
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  const showAllProjects = () => {
    setActive('all')
    document.getElementById('scene-6')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filtered = active === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active)

  return (
    <section
      id="scene-6"
      data-scene="gallery"
      className="scene-section scene-section--interactive flex-col px-[8vw] py-24"
      aria-label="Project gallery"
    >
      {/* Header */}
      <div ref={ref} className="mb-14 w-full">
        <motion.div
          className="chapter-label"
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Selected Works
        </motion.div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display uppercase" style={{ fontSize: 'clamp(40px,6vw,80px)', lineHeight: 0.95 }}>
            {['523+', 'Structures', 'Built to Last'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`inline-block ${line === 'Structures' ? 'text-gold' : 'text-white'}`}
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.12 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            className="max-w-[300px] text-[13px] leading-[1.8] text-white/35 md:text-right"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            From Mumbai skylines to Delhi highways — every project is a landmark in precision engineering.
          </motion.p>
        </div>
      </div>

      {/* Filter tabs */}
      <motion.div
        className="mb-8 flex flex-wrap gap-2"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map(cat => (
          <FilterTab
            key={cat.id}
            label={cat.label}
            active={active === cat.id}
            onClick={() => setActive(cat.id)}
          />
        ))}
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="grid w-full grid-cols-1 gap-0.5 md:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {filtered.map((project, i) => (
            <div
              key={project.id}
              // First card spans 2 columns on desktop (hero treatment)
              className={i === 0 && active === 'all' ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* CTA link */}
      <motion.div
        className="mt-12 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.8 }}
      >
        <button
          type="button"
          onClick={showAllProjects}
          className="group flex items-center gap-3 border-b border-white/20 pb-1 font-display text-[11px] tracking-[4px] text-white/40 uppercase transition-colors hover:border-gold hover:text-gold"
          data-hoverable="true"
          aria-label="View all 523+ CIVIX Engineering projects"
        >
          View All 523+ Projects
          <svg
            width={20} height={10} viewBox="0 0 20 10" fill="none"
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M0 5h18M13 1l5 4-5 4" stroke="currentColor" strokeWidth={0.8} />
          </svg>
        </button>
      </motion.div>
    </section>
  )
}
