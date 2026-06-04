import type { Metadata } from 'next'
import { CivixExperience } from '@/components/CivixExperience'

export const metadata: Metadata = {
  title: 'CIVIX — Engineering the Impossible',
}

// ── Page ───────────────────────────────────────────────────
// Server component shell — all interactivity is inside
// CivixExperience which is a client boundary.
export default function HomePage() {
  return <CivixExperience />
}
