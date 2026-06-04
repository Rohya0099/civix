'use client'

import { useSceneStore } from '@/store/useSceneStore'

export function ScrollProgressBar() {
  const pct = useSceneStore(s => (s.scrollProgress * 100).toFixed(2))

  return (
    <div
      className="fixed left-0 right-0 top-0 z-[500] h-px bg-white/[0.05]"
      aria-hidden="true"
      role="presentation"
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: 'linear-gradient(90deg,#6B5A38,#C8A96E,#E8C97E)',
          transition: 'width 0.08s linear',
          willChange: 'width',
        }}
      />
    </div>
  )
}
