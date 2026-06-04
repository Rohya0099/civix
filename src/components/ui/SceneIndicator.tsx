'use client'

import { useSceneStore, selectActiveSceneIndex } from '@/store/useSceneStore'
import { useLenis } from '@/components/layout/LenisProvider'

const DOTS = [
  { label: 'Intro',        target: 0.00 },
  { label: 'Blueprint',    target: 0.06 },
  { label: 'Construction', target: 0.22 },
  { label: 'Steel',        target: 0.40 },
  { label: 'Reveal',       target: 0.54 },
  { label: 'Dashboard',    target: 0.66 },
  { label: 'Gallery',      target: 0.76 },
  { label: 'Skyline',      target: 0.86 },
  { label: 'Contact',      target: 0.94 },
]

export function SceneIndicator() {
  const activeIndex = useSceneStore(selectActiveSceneIndex)
  const isLoaded    = useSceneStore(s => s.isLoaded)
  const { lenis }   = useLenis()

  if (!isLoaded) return null

  const handleClick = (target: number) => {
    const max = document.body.scrollHeight - window.innerHeight
    const y   = target * max
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 3) })
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <nav
      className="fixed right-8 top-1/2 z-[200] hidden -translate-y-1/2 flex-col gap-3 md:flex"
      aria-label="Scene navigation"
    >
      {DOTS.map((dot, i) => {
        const isActive = i === activeIndex
        return (
          <button
            type="button"
            key={dot.label}
            onClick={() => handleClick(dot.target)}
            aria-label={`Navigate to ${dot.label}`}
            title={dot.label}
            className="group relative flex items-center justify-end gap-2"
            data-hoverable="true"
          >
            {/* Tooltip */}
            <span
              className="hud-text pointer-events-none absolute right-7 whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              aria-hidden="true"
            >
              {dot.label}
            </span>

            {/* Dot */}
            <span
              style={{
                display:      'block',
                width:        4,
                height:       isActive ? 20 : 4,
                borderRadius: isActive ? 2 : '50%',
                background:   isActive ? '#C8A96E' : 'rgba(255,255,255,0.2)',
                transition:   'height 0.35s cubic-bezier(0.16,1,0.3,1), border-radius 0.35s, background 0.3s',
                flexShrink: 0,
              }}
            />
          </button>
        )
      })}
    </nav>
  )
}
