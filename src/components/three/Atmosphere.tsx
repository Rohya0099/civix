// @ts-nocheck
'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneStore } from '@/store/useSceneStore'
import { isMobileDevice } from '@/lib/utils'

const MOBILE     = isMobileDevice()
const STAR_COUNT = MOBILE ? 300 : 900

// ── Star shader ────────────────────────────────────────────
const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aLayer;     // 0=far, 1=mid, 2=near (parallax depth)

  uniform float uTime;
  uniform float uAlpha;
  uniform vec2  uMouse;

  varying float vAlpha;

  void main() {
    // Parallax offset per layer
    float px = uMouse.x * (aLayer + 1.0) * 4.0;
    float py = uMouse.y * (aLayer + 1.0) * 2.0;

    // Twinkle
    float twinkle = 0.65 + 0.35 * sin(uTime * 0.8 + aPhase * 6.28318);

    vAlpha = twinkle * uAlpha;

    vec3 pos = position;
    pos.x   += px;
    pos.y   += py;

    vec4 mv   = modelViewMatrix * vec4(pos, 1.0);
    float sz  = aSize * (1.0 + aLayer * 0.6) * (200.0 / -mv.z);
    gl_PointSize = clamp(sz, 0.5, 5.0);
    gl_Position  = projectionMatrix * mv;
  }
`

const STAR_FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;
    float a = smoothstep(0.5, 0.05, dist) * vAlpha;
    gl_FragColor = vec4(1.0, 0.97, 0.92, a);
  }
`

// ── Sky dome ──────────────────────────────────────────────
// A large inside-facing sphere that holds the star field
const DOME_GEO = new THREE.SphereGeometry(500, 32, 16)

// ── Stars ─────────────────────────────────────────────────
function buildStars() {
  const positions = new Float32Array(STAR_COUNT * 3)
  const sizes     = new Float32Array(STAR_COUNT)
  const phases    = new Float32Array(STAR_COUNT)
  const layers    = new Float32Array(STAR_COUNT)

  for (let i = 0; i < STAR_COUNT; i++) {
    // Distribute over upper hemisphere (y > -20)
    const theta  = Math.random() * Math.PI * 2
    const phi    = Math.acos(1 - Math.random() * 1.4)
    const radius = 480 + Math.random() * 15

    positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = Math.max(-60, radius * Math.cos(phi))
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

    sizes[i]  = Math.random() * 1.8 + 0.3
    phases[i] = Math.random()
    layers[i] = Math.floor(Math.random() * 3)
  }
  return { positions, sizes, phases, layers }
}

const STAR_ATTRS = buildStars()

// ── Atmosphere rings / haze geometry ─────────────────────
function buildHaze() {
  // A flat transparent disc at the horizon line
  const geo   = new THREE.RingGeometry(120, 500, 64)
  geo.rotateX(-Math.PI / 2)
  geo.translate(0, -5, 0)
  return geo
}
const HAZE_GEO = buildHaze()
const BLUEPRINT_GEO = new THREE.PlaneGeometry(95, 95)
const RAY_GEO = new THREE.PlaneGeometry(42, 220)

// ── Atmosphere ────────────────────────────────────────────
export function Atmosphere() {
  const starsAlpha  = useSceneStore(s => s.scene.starsAlpha)
  const sceneId     = useSceneStore(s => s.scene.sceneId)
  const sceneProgress = useSceneStore(s => s.scene.sceneProgress)

  const starMatRef  = useRef<THREE.ShaderMaterial>(null)
  const hazeMatRef  = useRef<THREE.MeshBasicMaterial>(null)
  const mouseRef    = useRef(new THREE.Vector2(0, 0))
  const rawMouseRef = useRef(new THREE.Vector2(0, 0))

  // Mouse tracking
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      rawMouseRef.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1)
      )
    }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  const starGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(STAR_ATTRS.positions, 3))
    g.setAttribute('aSize',    new THREE.BufferAttribute(STAR_ATTRS.sizes,     1))
    g.setAttribute('aPhase',   new THREE.BufferAttribute(STAR_ATTRS.phases,    1))
    g.setAttribute('aLayer',   new THREE.BufferAttribute(STAR_ATTRS.layers,    1))
    return g
  }, [])

  const starUniforms = useMemo(() => ({
    uTime:  { value: 0 },
    uAlpha: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    mouseRef.current.lerp(rawMouseRef.current, 0.05)

    if (starMatRef.current) {
      starUniforms.uTime.value  += dt
      starUniforms.uMouse.value.copy(mouseRef.current)
      starUniforms.uAlpha.value += (starsAlpha - starUniforms.uAlpha.value) * (1 - Math.pow(0.005, dt))
    }

    if (hazeMatRef.current) {
      // Horizon haze opacity — subtle, strongest in skyline act
      const hazeTarget = sceneId === 'skyline' ? 0.18
        : sceneId === 'golden' ? 0.16
        : sceneId === 'construct' || sceneId === 'steel' ? 0.11
        : sceneId === 'cta'    ? 0.08
        : 0.045
      hazeMatRef.current.opacity += (hazeTarget - hazeMatRef.current.opacity) * (1 - Math.pow(0.01, dt))
    }
  })

  // Sky dome color — subtle variation per act (mostly black)
  const domeColor = '#020205'

  return (
    <group>
      {/* Sky dome — inside-facing sphere */}
      <mesh geometry={DOME_GEO}>
        <meshBasicMaterial
          color={domeColor}
          side={THREE.BackSide}
          transparent
          opacity={0.98}
          depthWrite={false}
        />
      </mesh>

      {/* Star field */}
      <points geometry={starGeo}>
        <shaderMaterial
          ref={starMatRef}
          vertexShader={STAR_VERT}
          fragmentShader={STAR_FRAG}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </points>

      {/* Horizon haze disc */}
      <mesh geometry={HAZE_GEO}>
        <meshBasicMaterial
          ref={hazeMatRef}
          color="#C8A96E"
          transparent
          opacity={0.04}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Golden hour glow plane — behind building */}
      <GoldenGlow sceneId={sceneId} />
      <BlueprintGlow sceneId={sceneId} progress={sceneProgress} />
      <GodRays sceneId={sceneId} />
    </group>
  )
}

// ── GoldenGlow ────────────────────────────────────────────
// A large soft quad that emits warm light behind the building
// during the golden / reveal act.
function GoldenGlow({ sceneId }: { sceneId: string }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (!matRef.current) return
    const target = sceneId === 'golden'    ? 0.14
      : sceneId === 'dashboard'            ? 0.06
      : sceneId === 'cta'                  ? 0.08
      : 0
    matRef.current.opacity += (target - matRef.current.opacity) * (1 - Math.pow(0.01, dt))
  })

  return (
    <mesh position={[0, 80, -120]} rotation={[0, 0, 0]}>
      <planeGeometry args={[400, 300]} />
      <meshBasicMaterial
        ref={matRef}
        color="#C86820"
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function BlueprintGlow({ sceneId, progress }: { sceneId: string; progress: number }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (!matRef.current) return
    const target = sceneId === 'blueprint' ? 0.13 + progress * 0.08
      : sceneId === 'construct' ? 0.05
      : 0
    matRef.current.opacity += (target - matRef.current.opacity) * (1 - Math.pow(0.008, dt))
  })

  return (
    <mesh geometry={BLUEPRINT_GEO} position={[0, 42, -34]}>
      <meshBasicMaterial
        ref={matRef}
        color="#2F6BFF"
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function GodRays({ sceneId }: { sceneId: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const matsRef = useRef<THREE.MeshBasicMaterial[]>([])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = sceneId === 'golden' ? 0.12
      : sceneId === 'dashboard' || sceneId === 'skyline' ? 0.06
      : 0
    matsRef.current.forEach((mat, i) => {
      mat.opacity += (target * (1 - i * 0.12) - mat.opacity) * (1 - Math.pow(0.012, dt))
    })
    if (groupRef.current) groupRef.current.rotation.z += dt * 0.012
  })

  return (
    <group ref={groupRef} position={[24, 85, -92]} rotation={[0.12, 0.18, -0.42]}>
      {[0, 1, 2, 3].map(i => (
        <mesh key={i} geometry={RAY_GEO} rotation={[0, 0, (i - 1.5) * 0.18]}>
          <meshBasicMaterial
            ref={mat => { if (mat) matsRef.current[i] = mat }}
            color="#FFB45F"
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}
