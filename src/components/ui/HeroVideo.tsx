'use client'

import { useEffect, useRef, useState } from 'react'
import { ASSETS_AVAILABLE, VIDEO_ASSETS } from '@/data/assets'

interface HeroVideoProps {
  className?:       string
  overlayOpacity?:  number
}

// ── HeroVideo ─────────────────────────────────────────────
// Hero background video with:
//   - preload="metadata" (minimum initial fetch)
//   - poster image shown until video is ready
//   - mobile: lighter portrait video
//   - Page Visibility API: pauses when tab hidden
//   - ASSETS_AVAILABLE guard — renders null if files not placed yet
export function HeroVideo({ className = '', overlayOpacity = 0.62 }: HeroVideoProps) {
  const videoRef        = useRef<HTMLVideoElement>(null)
  const [ready, setReady]    = useState(false)
  // Initialise to false (SSR-safe). Set inside useEffect below.
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Resolve mobile status client-side only
    setIsMobile(window.innerWidth < 768 ||
      /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent))

    // Skip effect if assets not present
    if (!ASSETS_AVAILABLE.heroVideo) return

    const video = videoRef.current
    if (!video) return

    const onVisibility = () => {
      if (document.hidden) {
        video.pause()
      } else {
        video.play().catch(() => { /* autoplay policy */ })
      }
    }

    const onCanPlay = () => setReady(true)

    document.addEventListener('visibilitychange', onVisibility)
    video.addEventListener('canplaythrough', onCanPlay)

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      video.removeEventListener('canplaythrough', onCanPlay)
    }
  }, [])

  // Guard after all hooks
  if (!ASSETS_AVAILABLE.heroVideo) return null

  const videoSrc  = isMobile ? VIDEO_ASSETS.heroMobile.src    : VIDEO_ASSETS.heroDesktop.src
  const posterSrc = ASSETS_AVAILABLE.heroPoster ? VIDEO_ASSETS.heroDesktop.poster : undefined

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Poster — fades out when video is ready */}
      {posterSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: ready ? 0 : 1, transition: 'opacity 0.8s ease' }}
        />
      )}

      {/* Video */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        // preload="metadata" → only fetches first frame + duration header.
        // Browser buffers rest lazily — minimises LCP impact.
        preload="metadata"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 1s ease' }}
      />

      {/* Dark cinematic overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            180deg,
            rgba(0,0,0,${(overlayOpacity * 0.9).toFixed(2)}) 0%,
            rgba(0,0,3,${(overlayOpacity * 0.65).toFixed(2)}) 40%,
            rgba(0,0,0,${(overlayOpacity * 0.88).toFixed(2)}) 100%
          )`,
        }}
      />
    </div>
  )
}
