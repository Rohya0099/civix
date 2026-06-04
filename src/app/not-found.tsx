import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-black text-center"
      style={{ fontFamily: 'var(--font-bebas, Impact, sans-serif)' }}
    >
      <div
        style={{
          fontSize: 'clamp(80px,15vw,180px)',
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(200,169,110,0.3)',
        }}
      >
        404
      </div>

      <h1
        style={{
          fontSize: 'clamp(24px,4vw,48px)',
          color: '#C8A96E',
          letterSpacing: '0.1em',
          marginTop: '1rem',
        }}
      >
        Page Not Found
      </h1>

      <p
        style={{
          fontFamily: 'var(--font-inter, Helvetica, sans-serif)',
          fontSize: '15px',
          color: 'rgba(255,255,255,0.4)',
          marginTop: '1rem',
          maxWidth: 400,
          lineHeight: 1.7,
        }}
      >
        The page you are looking for has been moved, deleted, or does not exist.
      </p>

      <Link
        href="/"
        style={{
          display: 'inline-block',
          marginTop: '2.5rem',
          padding: '14px 36px',
          background: '#C8A96E',
          color: '#000',
          fontSize: '13px',
          letterSpacing: '3px',
          textDecoration: 'none',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-bebas, Impact, sans-serif)',
        }}
      >
        Return to Home →
      </Link>
    </div>
  )
}
