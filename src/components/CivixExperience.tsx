'use client'

import dynamic from 'next/dynamic'
import { Suspense, useEffect, useState } from 'react'
import { NoiseOverlay }      from '@/components/ui/NoiseOverlay'
import { Cursor }            from '@/components/ui/Cursor'
import { LoadingScreen }     from '@/components/ui/LoadingScreen'
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar'
import { SceneIndicator }    from '@/components/ui/SceneIndicator'
import { Navbar }            from '@/components/ui/Navbar'
import { ScrollWatcher }     from '@/components/layout/ScrollWatcher'
import { SiteFooter }        from '@/components/layout/SiteFooter'
import { ActIntro }          from '@/components/sections/ActIntro'
import { ActBlueprint }      from '@/components/sections/ActBlueprint'
import { ActConstruct }      from '@/components/sections/ActConstruct'
import { ActSteel }          from '@/components/sections/ActSteel'
import { ActReveal }         from '@/components/sections/ActReveal'
import { ActDashboard }      from '@/components/sections/ActDashboard'
import { ActGallery }        from '@/components/sections/ActGallery'
import { ActSkyline }        from '@/components/sections/ActSkyline'
import { ActCTA }            from '@/components/sections/ActCTA'
import { prefersReducedMotion } from '@/lib/utils'

// ── Heavy 3D + canvas — dynamic (no SSR) ──────────────────
const BackgroundEngine = dynamic(
  () => import('@/components/animations/BackgroundEngine').then(m => m.BackgroundEngine),
  { ssr: false }
)

const CivixScene = dynamic(
  () => import('@/components/three/CivixScene').then(m => m.CivixScene),
  { ssr: false }
)

// ── CivixExperience ────────────────────────────────────────
export function CivixExperience() {
  // viewport/reduced evaluated client-side inside effects — never on server
  const [showThree, setShowThree] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setShowThree(window.innerWidth >= 360)
    setReduced(prefersReducedMotion())
  }, [])

  // Prevent scroll restoration from interfering with Lenis
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
  }, [])

  return (
    <>
      {/* ── Fixed UI overlays ─────────────────────────── */}
      <NoiseOverlay />
      <Cursor />
      <LoadingScreen />
      <ScrollProgressBar />
      <SceneIndicator />
      <Navbar />

      {/* ── Scroll state → Zustand ────────────────────── */}
      <ScrollWatcher />

      {/* ── Background canvas (z-0) ───────────────────── */}
      {!reduced && (
        <Suspense fallback={null}>
          <BackgroundEngine />
        </Suspense>
      )}

      {/* ── Three.js R3F canvas (z-10) — hidden only on very small phones ─── */}
      {showThree && !reduced && (
        <Suspense fallback={null}>
          <CivixScene />
        </Suspense>
      )}

      {/* ── Scrollable HTML content (z-30) ──────────── */}
      <main id="scroll-container" className="relative z-30">
        <ActIntro />
        <ActBlueprint />
        <ActConstruct />
        <ActSteel />
        <ActReveal />
        <ActDashboard />
        <ActGallery />
        <ActSkyline />
        <ActCTA />
        <SiteFooter />
      </main>
    </>
  )
}
