// @ts-nocheck
'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneStore } from '@/store/useSceneStore'
import { isMobileDevice } from '@/lib/utils'

const MOBILE = isMobileDevice()

// ── Particle counts ────────────────────────────────────────
const DUST_COUNT  = MOBILE ? 60  : 180  // ambient gold dust
const SPARK_COUNT = MOBILE ? 40  : 120  // construction sparks / welding
const TOTAL       = DUST_COUNT + SPARK_COUNT

// ── GLSL shaders ──────────────────────────────────────────
const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aOpacity;
  attribute float aSpeed;
  attribute float aType;     // 0=dust, 1=spark
  attribute vec3  aColor;

  uniform float uTime;
  uniform float uDustAlpha;
  uniform float uSparkAlpha;
  uniform vec2  uMouse;
  uniform float uBuildY;    // world Y of current top floor

  varying float vOpacity;
  varying vec3  vColor;
  varying float vType;

  void main() {
    vType  = aType;
    vColor = aColor;

    vec3 pos = position;

    if (aType < 0.5) {
      // ── Dust: drift upward, wrap, mouse repulsion ──────
      float t = mod(uTime * aSpeed + position.y * 0.01, 1.0);
      pos.y  += t * 200.0 - 100.0 - position.y;
      pos.x  += sin(uTime * aSpeed * 0.7 + position.z * 0.12) * 1.2;
      pos.z  += cos(uTime * aSpeed * 0.5 + position.x * 0.08) * 0.8;

      // Mouse repulsion
      vec2 toMouse = vec2(uMouse.x * 90.0, uMouse.y * 50.0) - pos.xz;
      float dist   = length(toMouse);
      if (dist < 35.0) pos.xz -= normalize(toMouse) * (35.0 - dist) * 0.05;

      vOpacity = aOpacity * uDustAlpha;
    } else {
      // ── Sparks: burst upward from build top ────────────
      float life = mod(uTime * aSpeed * 2.2 + position.x * 0.3, 1.0);
      float angle = position.x * 6.28318;
      float radius = position.z * 8.0;
      pos.x = cos(angle) * radius * (1.0 - life * 0.5);
      pos.y = uBuildY + life * 18.0 - life * life * 22.0;
      pos.z = sin(angle) * radius * (1.0 - life * 0.5);
      vOpacity = (1.0 - life) * aOpacity * uSparkAlpha;
    }

    vec4 mv   = modelViewMatrix * vec4(pos, 1.0);
    float sz  = aSize * (280.0 / -mv.z);
    gl_PointSize = clamp(sz, 0.5, aType > 0.5 ? 12.0 : 5.0);
    gl_Position  = projectionMatrix * mv;
  }
`

const FRAG = /* glsl */ `
  varying float vOpacity;
  varying vec3  vColor;
  varying float vType;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    float edge  = vType > 0.5 ? 0.08 : 0.15;
    float alpha = smoothstep(0.5, edge, dist) * vOpacity;
    if (alpha < 0.005) discard;

    // Sparks get a hot-white core
    vec3 col = vColor;
    if (vType > 0.5) {
      col = mix(vec3(1.0, 0.9, 0.6), vColor, smoothstep(0.0, 0.3, dist));
    }
    gl_FragColor = vec4(col, alpha);
  }
`

// ── Build attribute arrays ────────────────────────────────
function buildAttributes() {
  const positions = new Float32Array(TOTAL * 3)
  const sizes     = new Float32Array(TOTAL)
  const opacities = new Float32Array(TOTAL)
  const speeds    = new Float32Array(TOTAL)
  const types     = new Float32Array(TOTAL)  // 0=dust, 1=spark
  const colors    = new Float32Array(TOTAL * 3)

  const GOLD  = [200 / 255, 169 / 255, 110 / 255]
  const STEEL = [138 / 255, 155 / 255, 176 / 255]
  const SPARK = [255 / 255, 180 / 255,  60 / 255]

  // Dust particles
  for (let i = 0; i < DUST_COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 180
    positions[i * 3 + 1] = (Math.random() - 0.5) * 200
    positions[i * 3 + 2] = (Math.random() - 0.5) * 130
    sizes[i]     = Math.random() * 2.2 + 0.4
    opacities[i] = Math.random() * 0.38 + 0.06
    speeds[i]    = Math.random() * 0.018 + 0.004
    types[i]     = 0
    const isGold = Math.random() > 0.28
    const c = isGold ? GOLD : STEEL
    colors[i * 3] = c[0]!; colors[i * 3 + 1] = c[1]!; colors[i * 3 + 2] = c[2]!
  }

  // Spark particles
  for (let i = DUST_COUNT; i < TOTAL; i++) {
    const angle = Math.random() * Math.PI * 2
    positions[i * 3]     = Math.cos(angle) // used as angle seed
    positions[i * 3 + 1] = Math.random()  // life offset
    positions[i * 3 + 2] = Math.random()  // radius
    sizes[i]     = Math.random() * 3.5 + 1.0
    opacities[i] = Math.random() * 0.7 + 0.3
    speeds[i]    = Math.random() * 0.025 + 0.01
    types[i]     = 1
    const brightness = 0.7 + Math.random() * 0.3
    colors[i * 3]     = SPARK[0]! * brightness
    colors[i * 3 + 1] = SPARK[1]! * brightness
    colors[i * 3 + 2] = SPARK[2]! * brightness
  }

  return { positions, sizes, opacities, speeds, types, colors }
}

// ── ParticleSystem ────────────────────────────────────────
export function ParticleSystem() {
  const dustAlpha    = useSceneStore(s => s.scene.dustAlpha)
  const sparkMode    = useSceneStore(s => s.scene.sparkMode)
  const buildProg    = useSceneStore(s => s.scene.buildProgress)

  const matRef   = useRef<THREE.ShaderMaterial>(null)
  const mouseRef = useRef(new THREE.Vector2(0, 0))

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      mouseRef.current.set(
        (e.clientX / window.innerWidth)  * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1)
      )
    }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  const attrs = useMemo(buildAttributes, [])

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(attrs.positions, 3))
    g.setAttribute('aSize',    new THREE.BufferAttribute(attrs.sizes,     1))
    g.setAttribute('aOpacity', new THREE.BufferAttribute(attrs.opacities, 1))
    g.setAttribute('aSpeed',   new THREE.BufferAttribute(attrs.speeds,    1))
    g.setAttribute('aType',    new THREE.BufferAttribute(attrs.types,     1))
    g.setAttribute('aColor',   new THREE.BufferAttribute(attrs.colors,    3))
    return g
  }, [attrs])

  const uniforms = useMemo(() => ({
    uTime:       { value: 0 },
    uDustAlpha:  { value: 0 },
    uSparkAlpha: { value: 0 },
    uMouse:      { value: new THREE.Vector2(0, 0) },
    uBuildY:     { value: 0 },
  }), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (!matRef.current) return

    uniforms.uTime.value     += dt
    uniforms.uMouse.value.lerp(mouseRef.current, 0.07)
    uniforms.uBuildY.value    = buildProg * 48 * 3

    // Dust alpha — smooth transition
    const targetDust = dustAlpha
    uniforms.uDustAlpha.value += (targetDust - uniforms.uDustAlpha.value) * (1 - Math.pow(0.005, dt))

    // Spark alpha — only during construction/weld acts
    const targetSpark =
      sparkMode === 'weld'         ? 1.0
      : sparkMode === 'construction' ? 0.7
      : sparkMode === 'glow'         ? 0.3
      : 0
    uniforms.uSparkAlpha.value += (targetSpark - uniforms.uSparkAlpha.value) * (1 - Math.pow(0.01, dt))
  })

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={false}
      />
    </points>
  )
}
