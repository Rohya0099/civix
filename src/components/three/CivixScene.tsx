// @ts-nocheck
'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import { CameraRig }      from './CameraRig'
import { Lighting }       from './Lighting'
import { Building }       from './Building'
import { ParticleSystem } from './ParticleSystem'
import { Atmosphere }     from './Atmosphere'
import { isMobileDevice } from '@/lib/utils'

const MOBILE = isMobileDevice()
const LOW_POWER =
  typeof window !== 'undefined' &&
  ((navigator.hardwareConcurrency ?? 4) <= 4 || window.innerWidth < 1024)

export function CivixScene() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onVis = () => {
      el.style.opacity = document.hidden ? '0' : '1'
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-10"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Canvas
        camera={{
          position: [30, 8, 30],
          fov: MOBILE ? 55 : 45,
          near: 0.5,
          far: 2000,
        }}
        gl={{
          antialias: !LOW_POWER && !MOBILE,
          alpha: true,
          powerPreference: LOW_POWER ? 'default' : 'high-performance',
          stencil: false,
          depth: true,
        }}
        dpr={LOW_POWER || MOBILE ? [0.75, 1] : [1, Math.min(window.devicePixelRatio, 1.5)]}
        style={{ background: 'transparent' }}
        frameloop="always"
        performance={{ min: 0.5 }}
        flat
      >
        <fog attach="fog" args={['#000008', 100, 700]} />

        <Suspense fallback={null}>
          <CameraRig />
          <Lighting />
          <Atmosphere />
          <Building />
          <ParticleSystem />
        </Suspense>
      </Canvas>
    </div>
  )
}
