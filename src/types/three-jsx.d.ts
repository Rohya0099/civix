// ── R3F JSX global type augmentation ─────────────────────
// Merges R3F ThreeElements into global JSX.IntrinsicElements.
// Required: R3F v8 + @types/react 19 incompatibility.
// Three.js component files use @ts-nocheck as the build-level workaround.

import type { ThreeElements } from '@react-three/fiber'

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
