'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log to error reporting service in production
    console.error('[CIVIX] Runtime error:', error)
  }, [error])

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-black text-center"
      style={{ fontFamily: 'var(--font-bebas, Impact, sans-serif)' }}
    >
      <div
        style={{
          fontSize: 'clamp(60px,10vw,120px)',
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(239,68,68,0.4)',
        }}
      >
        ERROR
      </div>

      <h2
        style={{
          fontSize: 'clamp(20px,3vw,36px)',
          color: '#EF4444',
          letterSpacing: '0.1em',
          marginTop: '1rem',
        }}
      >
        Something went wrong
      </h2>

      <p
        style={{
          fontFamily: 'var(--font-inter, Helvetica, sans-serif)',
          fontSize: '14px',
          color: 'rgba(255,255,255,0.4)',
          marginTop: '1rem',
          maxWidth: 440,
          lineHeight: 1.7,
        }}
      >
        An unexpected error occurred. Our team has been notified.
        Please try again or contact us at{' '}
        <a
          href="mailto:rohandekarande@gmail.com"
          style={{ color: '#C8A96E', textDecoration: 'none' }}
        >
          rohandekarande@gmail.com
        </a>
      </p>

      <button
        onClick={reset}
        style={{
          display: 'inline-block',
          marginTop: '2rem',
          padding: '14px 36px',
          background: '#C8A96E',
          color: '#000',
          border: 'none',
          fontSize: '13px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-bebas, Impact, sans-serif)',
          cursor: 'pointer',
        }}
      >
        Try Again
      </button>
    </div>
  )
}
