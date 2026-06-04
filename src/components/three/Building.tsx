// @ts-nocheck
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneStore } from '@/store/useSceneStore'
import { isMobileDevice } from '@/lib/utils'

const TOTAL_FLOORS = isMobileDevice() ? 32 : 48
const FLOOR_H = 3
const BASE_W = 20
const BASE_D = 13.5
const TAPER_RATE = 0.0022
const MOBILE = isMobileDevice()

function floorDims(idx: number) {
  const t = idx / TOTAL_FLOORS
  const scale = 1 - t * TAPER_RATE * TOTAL_FLOORS
  return {
    hw: (BASE_W / 2) * scale,
    hd: (BASE_D / 2) * scale,
    y0: idx * FLOOR_H,
    y1: (idx + 1) * FLOOR_H,
    t,
  }
}

function makeWireGeo(idx: number): THREE.BufferGeometry {
  const { hw, hd, y0, y1 } = floorDims(idx)
  const v = [
    -hw, y0, -hd, hw, y0, -hd, hw, y0, -hd, hw, y0, hd,
    hw, y0, hd, -hw, y0, hd, -hw, y0, hd, -hw, y0, -hd,
    -hw, y1, -hd, hw, y1, -hd, hw, y1, -hd, hw, y1, hd,
    hw, y1, hd, -hw, y1, hd, -hw, y1, hd, -hw, y1, -hd,
    -hw, y0, -hd, -hw, y1, -hd, hw, y0, -hd, hw, y1, -hd,
    hw, y0, hd, hw, y1, hd, -hw, y0, hd, -hw, y1, hd,
  ]
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  return g
}

function makeSolidGeos(idx: number) {
  const { hw, hd, y0, y1 } = floorDims(idx)

  const front = new THREE.BufferGeometry()
  front.setAttribute('position', new THREE.Float32BufferAttribute([
    -hw, y0, -hd, hw, y0, -hd, hw, y1, -hd,
    -hw, y0, -hd, hw, y1, -hd, -hw, y1, -hd,
  ], 3))
  front.computeVertexNormals()

  const right = new THREE.BufferGeometry()
  right.setAttribute('position', new THREE.Float32BufferAttribute([
    hw, y0, -hd, hw, y0, hd, hw, y1, hd,
    hw, y0, -hd, hw, y1, hd, hw, y1, -hd,
  ], 3))
  right.computeVertexNormals()

  const back = new THREE.BufferGeometry()
  back.setAttribute('position', new THREE.Float32BufferAttribute([
    hw, y0, hd, -hw, y0, hd, -hw, y1, hd,
    hw, y0, hd, -hw, y1, hd, hw, y1, hd,
  ], 3))
  back.computeVertexNormals()

  const top = new THREE.BufferGeometry()
  top.setAttribute('position', new THREE.Float32BufferAttribute([
    -hw, y1, -hd, hw, y1, -hd, hw, y1, hd,
    -hw, y1, -hd, hw, y1, hd, -hw, y1, hd,
  ], 3))
  top.computeVertexNormals()

  return { front, right, back, top }
}

function makeBraceGeo(idx: number): THREE.BufferGeometry {
  const { hw, hd, y0 } = floorDims(idx)
  const ySpan = FLOOR_H * 5
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    -hw, y0, -hd, hw, y0 + ySpan, -hd,
    hw, y0, -hd, -hw, y0 + ySpan, -hd,
    -hw, y0, hd, hw, y0 + ySpan, hd,
    hw, y0, hd, -hw, y0 + ySpan, hd,
  ], 3))
  return g
}

const WIRE_GEOS = Array.from({ length: TOTAL_FLOORS }, (_, i) => makeWireGeo(i))
const SOLID_GEOS = Array.from({ length: TOTAL_FLOORS }, (_, i) => makeSolidGeos(i))
const BRACE_GEOS = Array.from({ length: Math.ceil(TOTAL_FLOORS / 5) }, (_, i) => makeBraceGeo(i * 5))

const WINDOW_CONFIGS = Array.from({ length: TOTAL_FLOORS }, (_, idx) => {
  const { hw, hd, y0, t } = floorDims(idx)
  if (t < 0.04) return null
  const wins: { x: number; y: number; z: number; face: 'front' | 'right'; lit: boolean }[] = []
  const frontCols = MOBILE ? 4 : 6
  const sideCols = MOBILE ? 2 : 3
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < frontCols; col++) {
      wins.push({
        x: -hw * 0.74 + col * (hw * 1.48 / (frontCols - 1)),
        y: y0 + FLOOR_H * 0.24 + row * FLOOR_H * 0.42 + FLOOR_H * 0.1,
        z: -hd - 0.08,
        face: 'front',
        lit: (idx + row + col) % 3 !== 0,
      })
    }
    for (let col = 0; col < sideCols; col++) {
      wins.push({
        x: hw + 0.08,
        y: y0 + FLOOR_H * 0.24 + row * FLOOR_H * 0.42 + FLOOR_H * 0.1,
        z: -hd * 0.55 + col * (hd * 1.1 / Math.max(1, sideCols - 1)),
        face: 'right',
        lit: (idx + row + col) % 4 !== 0,
      })
    }
  }
  return { wins, hw, hd }
})

const GROUND_GEO = new THREE.PlaneGeometry(420, 420)
GROUND_GEO.rotateX(-Math.PI / 2)

const FOUNDATION_GEO = new THREE.BoxGeometry(28, 2.2, 19)
FOUNDATION_GEO.translate(0, 1.1, 0)

const CORE_GEO = new THREE.BoxGeometry(4.6, TOTAL_FLOORS * FLOOR_H, 3.4)
CORE_GEO.translate(0, (TOTAL_FLOORS * FLOOR_H) / 2, 0.8)

const ROOF_GEO = (() => {
  const { hw, hd } = floorDims(TOTAL_FLOORS - 1)
  const g = new THREE.BoxGeometry((hw + 0.8) * 2, 0.6, (hd + 0.6) * 2)
  g.translate(0, TOTAL_FLOORS * FLOOR_H + 0.3, 0)
  return g
})()

const SPIRE_GEO = (() => {
  const g = new THREE.CylinderGeometry(0, 0.3, 8, 8)
  g.translate(0, TOTAL_FLOORS * FLOOR_H + 8, 0)
  return g
})()

const SITE_GRID_GEO = (() => {
  const size = 70
  const divs = 22
  const step = size / divs
  const half = size / 2
  const pts: number[] = []
  for (let i = 0; i <= divs; i++) {
    const v = -half + i * step
    pts.push(-half, 0.05, v, half, 0.05, v)
    pts.push(v, 0.05, -half, v, 0.05, half)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  return g
})()

function stagedOpacity(index: number, progress: number, lead = 0.06) {
  const floorT = index / TOTAL_FLOORS
  return THREE.MathUtils.smoothstep(progress - floorT, 0, lead)
}

function Floor({
  index,
  steelAlpha,
  concreteAlpha,
  glassAlpha,
  lightAlpha,
  sceneId,
  time,
}: {
  index: number
  steelAlpha: number
  concreteAlpha: number
  glassAlpha: number
  lightAlpha: number
  sceneId: string
  time: number
}) {
  const wireGeo = WIRE_GEOS[index]!
  const solidGeos = SOLID_GEOS[index]!
  const { t, hw, hd, y0 } = floorDims(index)
  const winCfg = WINDOW_CONFIGS[index]
  const lamp = 0.45 + Math.sin(time * 0.9 + index * 0.45) * 0.15
  const visibleSteel = steelAlpha * THREE.MathUtils.clamp(1 - concreteAlpha * 0.34 - glassAlpha * 0.68, 0.08, 1)
  const showBracing = sceneId === 'construct' || sceneId === 'steel'
  const cR = (18 + t * 16) | 0
  const cG = (20 + t * 17) | 0
  const cB = (27 + t * 25) | 0

  return (
    <group>
      {visibleSteel > 0.01 && (
        <lineSegments geometry={wireGeo}>
          <lineBasicMaterial
            color="#D4B678"
            transparent
            opacity={visibleSteel * (showBracing ? 0.42 : 0.26)}
            depthWrite={false}
          />
        </lineSegments>
      )}

      {showBracing && visibleSteel > 0.12 && index % 10 === 0 && index < TOTAL_FLOORS - 6 && (
        <lineSegments geometry={BRACE_GEOS[Math.floor(index / 5)]!}>
          <lineBasicMaterial color="#8A9BB0" transparent opacity={visibleSteel * 0.11} depthWrite={false} />
        </lineSegments>
      )}

      {concreteAlpha > 0.01 && (
        <>
          <mesh geometry={solidGeos.front}>
            <meshStandardMaterial
              color={new THREE.Color(`rgb(${cR},${cG},${cB})`)}
              roughness={0.88}
              metalness={0.08}
              transparent
              opacity={concreteAlpha * 0.86}
            />
          </mesh>
          <mesh geometry={solidGeos.right}>
            <meshStandardMaterial
              color={new THREE.Color(`rgb(${cR - 8},${cG - 8},${cB - 6})`)}
              roughness={0.92}
              transparent
              opacity={concreteAlpha * 0.9}
            />
          </mesh>
          {!MOBILE && (
            <mesh geometry={solidGeos.back}>
              <meshStandardMaterial
                color={new THREE.Color(`rgb(${cR - 5},${cG - 5},${cB - 5})`)}
                roughness={0.92}
                transparent
                opacity={concreteAlpha * 0.72}
              />
            </mesh>
          )}
          <mesh geometry={solidGeos.top}>
            <meshStandardMaterial color="#1b1f28" roughness={0.75} metalness={0.12} transparent opacity={concreteAlpha * 0.84} />
          </mesh>
        </>
      )}

      {glassAlpha > 0.01 && winCfg && (
        <>
          <mesh position={[0, y0 + FLOOR_H * 0.5, -hd - 0.11]}>
            <planeGeometry args={[hw * 1.86, FLOOR_H * 0.84]} />
            <meshStandardMaterial
              color="#15304A"
              emissive="#0B1E34"
              emissiveIntensity={0.06}
              transparent
              opacity={glassAlpha * 0.36}
              roughness={0.12}
              metalness={0.82}
            />
          </mesh>
          <mesh position={[hw + 0.11, y0 + FLOOR_H * 0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[hd * 1.84, FLOOR_H * 0.84]} />
            <meshStandardMaterial
              color="#10263D"
              emissive="#071828"
              emissiveIntensity={0.04}
              transparent
              opacity={glassAlpha * 0.28}
              roughness={0.16}
              metalness={0.78}
            />
          </mesh>
          {!MOBILE && Array.from({ length: 7 }, (_, mi) => (
            <mesh key={`fm-${mi}`} position={[-hw * 0.84 + mi * (hw * 1.68 / 6), y0 + FLOOR_H * 0.5, -hd - 0.16]}>
              <boxGeometry args={[0.035, FLOOR_H * 0.82, 0.035]} />
              <meshStandardMaterial color="#C8A96E" emissive="#44310E" emissiveIntensity={0.08} transparent opacity={glassAlpha * 0.34} />
            </mesh>
          ))}
          {!MOBILE && Array.from({ length: 2 }, (_, mi) => (
            <mesh key={`sm-${mi}`} position={[hw + 0.16, y0 + FLOOR_H * 0.5, -hd * 0.48 + mi * hd * 0.96]}>
              <boxGeometry args={[0.035, FLOOR_H * 0.82, 0.035]} />
              <meshStandardMaterial color="#9B8457" emissive="#30220A" emissiveIntensity={0.06} transparent opacity={glassAlpha * 0.28} />
            </mesh>
          ))}
          <mesh position={[0, y0 + FLOOR_H * 0.08, -hd - 0.17]}>
            <boxGeometry args={[hw * 1.86, 0.045, 0.045]} />
            <meshStandardMaterial color="#D4B678" emissive="#4A3510" emissiveIntensity={0.05} transparent opacity={glassAlpha * 0.28} />
          </mesh>
          {winCfg.wins.map((w, wi) => (
            <mesh
              key={wi}
              position={[w.x, w.y, w.z]}
              rotation={w.face === 'right' ? [0, Math.PI / 2, 0] : [0, 0, 0]}
            >
              <planeGeometry args={w.face === 'right' ? [hd * 0.22, FLOOR_H * 0.28] : [hw * 0.18, FLOOR_H * 0.28]} />
              <meshStandardMaterial
                color={w.lit ? '#9FC5E8' : '#102238'}
                emissive={w.lit ? '#C8A96E' : '#0A1420'}
                emissiveIntensity={w.lit ? lightAlpha * lamp : 0.025}
                transparent
                opacity={glassAlpha * (w.lit ? 0.86 : 0.64)}
                roughness={0.18}
                metalness={0.75}
              />
            </mesh>
          ))}
        </>
      )}
    </group>
  )
}

function SiteGrid({ opacity }: { opacity: number }) {
  return (
    <lineSegments geometry={SITE_GRID_GEO}>
      <lineBasicMaterial color="#2F6BFF" transparent opacity={opacity} depthWrite={false} />
    </lineSegments>
  )
}

function Crane({
  progress,
  time,
  opacity,
}: {
  progress: number
  time: number
  opacity: number
}) {
  if (opacity <= 0.01) return null
  const height = Math.max(18, progress * TOTAL_FLOORS * FLOOR_H + 18)
  const rot = Math.sin(time * 0.18) * 0.42 + progress * 0.85
  const hookX = Math.sin(time * 0.55) * 7
  const hookY = height - 10 - Math.sin(time * 0.8) * 5

  return (
    <group position={[18, 0, -9]} rotation={[0, rot, 0]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[0.55, height, 0.55]} />
        <meshStandardMaterial color="#B8914F" emissive="#3D270B" emissiveIntensity={0.2} transparent opacity={opacity} />
      </mesh>
      <mesh position={[10, height, 0]}>
        <boxGeometry args={[36, 0.45, 0.45]} />
        <meshStandardMaterial color="#C8A96E" emissive="#3D270B" emissiveIntensity={0.18} transparent opacity={opacity} />
      </mesh>
      <mesh position={[-6, height - 2, 0]}>
        <boxGeometry args={[6, 2, 1.2]} />
        <meshStandardMaterial color="#2B2D34" transparent opacity={opacity * 0.9} />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([hookX, height - 0.5, 0, hookX, hookY, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#E8C97E" transparent opacity={opacity * 0.65} />
      </lineSegments>
      <mesh position={[hookX, hookY - 0.8, 0]}>
        <boxGeometry args={[1.2, 1.5, 0.5]} />
        <meshStandardMaterial color="#E8C97E" emissive="#C8A96E" emissiveIntensity={0.25} transparent opacity={opacity} />
      </mesh>
    </group>
  )
}

function ConstructionHead({ progress, time, opacity }: { progress: number; time: number; opacity: number }) {
  if (opacity <= 0.01) return null
  const y = Math.max(3.5, progress * TOTAL_FLOORS * FLOOR_H)
  const pulse = 0.65 + Math.sin(time * 2.2) * 0.22
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[22, 0.4, 15]} />
        <meshStandardMaterial color="#C8A96E" emissive="#C8A96E" emissiveIntensity={opacity * pulse * 0.35} transparent opacity={opacity * 0.42} />
      </mesh>
      <pointLight color="#FFB05A" intensity={opacity * 1.8} distance={42} position={[0, 4, 0]} />
    </group>
  )
}

export function Building() {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  const sceneId = useSceneStore(s => s.scene.sceneId)
  const sceneProgress = useSceneStore(s => s.scene.sceneProgress)
  const buildProg = useSceneStore(s => s.scene.buildProgress)
  const glowAmount = useSceneStore(s => s.scene.glowAmount)

  const smoothBuild = useRef(0)
  const smoothRot = useRef(0)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    timeRef.current += dt
    smoothBuild.current += (buildProg - smoothBuild.current) * (1 - Math.pow(0.003, dt * 2))

    if (!groupRef.current) return

    const orbitTarget =
      sceneId === 'steel' ? -0.16 :
      sceneId === 'golden' || sceneId === 'dashboard' ? 0.28 + Math.sin(timeRef.current * 0.18) * 0.08 :
      0
    smoothRot.current += (orbitTarget - smoothRot.current) * (1 - Math.pow(0.01, dt))
    groupRef.current.rotation.y = smoothRot.current
    groupRef.current.position.y = buildProg > 0.98 ? Math.sin(timeRef.current * 0.32) * 0.12 : 0
  })

  const p = THREE.MathUtils.clamp(buildProg, 0, 1)
  const steelProgress = THREE.MathUtils.clamp(p * 1.15, 0, 1)
  const concreteProgress = THREE.MathUtils.clamp((p - 0.20) / 0.52, 0, 1)
  const glassProgress = THREE.MathUtils.clamp((p - 0.46) / 0.38, 0, 1)
  const lightProgress = THREE.MathUtils.clamp((p - 0.76) / 0.22, 0, 1)
  const activeFloors = Math.max(1, Math.ceil(Math.max(steelProgress, concreteProgress, glassProgress) * TOTAL_FLOORS))
  const craneOpacity = sceneId === 'blueprint' || sceneId === 'construct' || sceneId === 'steel'
    ? MOBILE ? 0.34 : 0.78
    : 0
  const constructionHeadOpacity = sceneId === 'construct' || sceneId === 'steel' ? 0.9 : 0

  return (
    <group ref={groupRef}>
      <mesh geometry={GROUND_GEO} receiveShadow>
        <meshStandardMaterial color="#040406" roughness={1} transparent opacity={0.86} />
      </mesh>

      <mesh geometry={FOUNDATION_GEO}>
        <meshStandardMaterial
          color="#181A20"
          roughness={0.86}
          metalness={0.08}
          transparent
          opacity={sceneId === 'void' ? 0.72 : 0.92}
        />
      </mesh>

      {(sceneId === 'blueprint' || sceneId === 'construct') && <SiteGrid opacity={sceneId === 'blueprint' ? 0.18 : 0.08} />}

      {p > 0.16 && (
        <mesh geometry={CORE_GEO}>
          <meshStandardMaterial
            color="#111923"
            roughness={0.9}
            metalness={0.04}
            transparent
            opacity={THREE.MathUtils.smoothstep(p, 0.12, 0.45) * 0.56}
          />
        </mesh>
      )}

      {p > 0.055 && Array.from({ length: activeFloors }, (_, i) => {
        const steelAlpha = stagedOpacity(i, steelProgress, 0.09)
        const concreteAlpha = stagedOpacity(i, concreteProgress, 0.08)
        const glassAlpha = stagedOpacity(i, glassProgress, 0.08)
        return (
          <Floor
            key={i}
            index={i}
            steelAlpha={steelAlpha}
            concreteAlpha={concreteAlpha}
            glassAlpha={glassAlpha}
            lightAlpha={lightProgress}
            sceneId={sceneId}
            time={timeRef.current}
          />
        )
      })}

      <ConstructionHead progress={p} time={timeRef.current} opacity={constructionHeadOpacity} />
      {!MOBILE && <Crane progress={p} time={timeRef.current} opacity={craneOpacity} />}

      {p > 0.96 && (
        <>
          <mesh geometry={ROOF_GEO}>
            <meshStandardMaterial
              color="#C8A96E"
              emissive="#C8A96E"
              emissiveIntensity={glowAmount * 0.8}
              roughness={0.25}
              metalness={0.85}
              transparent
              opacity={Math.min(1, (p - 0.96) * 25)}
            />
          </mesh>
          <mesh geometry={SPIRE_GEO}>
            <meshStandardMaterial
              color="#E8C97E"
              emissive="#E8C97E"
              emissiveIntensity={glowAmount * 1.15}
              roughness={0.1}
              metalness={1}
              transparent
              opacity={Math.min(1, (p - 0.97) * 33)}
            />
          </mesh>
        </>
      )}
    </group>
  )
}
