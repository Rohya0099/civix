// @ts-nocheck
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneStore } from '@/store/useSceneStore'

const lf = (speed: number, dt: number) => 1 - Math.pow(speed, dt)

export function Lighting() {
  const sceneId = useSceneStore(s => s.scene.sceneId)
  const sceneProgress = useSceneStore(s => s.scene.sceneProgress)
  const glowAmt = useSceneStore(s => s.scene.glowAmount)
  const buildProg = useSceneStore(s => s.scene.buildProgress)
  const scrollProg = useSceneStore(s => s.scrollProgress)

  const ambientRef = useRef<THREE.AmbientLight>(null)
  const fillRef = useRef<THREE.HemisphereLight>(null)
  const blueprintRef = useRef<THREE.DirectionalLight>(null)
  const workLRef = useRef<THREE.SpotLight>(null)
  const workRRef = useRef<THREE.SpotLight>(null)
  const sunRef = useRef<THREE.DirectionalLight>(null)
  const towerGlowRef = useRef<THREE.PointLight>(null)
  const sweepRef = useRef<THREE.PointLight>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const L = lf(0.002, dt * 3)

    if (ambientRef.current) {
      const t =
        sceneId === 'void' ? 0.18 :
        sceneId === 'blueprint' ? 0.22 :
        sceneId === 'golden' || sceneId === 'dashboard' ? 0.48 :
        0.28
      ambientRef.current.intensity += (t - ambientRef.current.intensity) * L
    }

    if (fillRef.current) {
      const t = ['golden', 'dashboard', 'skyline', 'cta'].includes(sceneId) ? 0.55 : 0.18
      fillRef.current.intensity += (t - fillRef.current.intensity) * L
    }

    if (blueprintRef.current) {
      const t = sceneId === 'blueprint' ? 2.2 : sceneId === 'construct' ? 0.8 : 0
      blueprintRef.current.intensity += (t - blueprintRef.current.intensity) * L
    }

    if (workLRef.current && workRRef.current) {
      const t =
        sceneId === 'construct' ? 3.2 :
        sceneId === 'steel' ? 2.4 :
        sceneId === 'golden' ? 0.8 :
        0
      workLRef.current.intensity += (t - workLRef.current.intensity) * L
      workRRef.current.intensity += (t * 0.7 - workRRef.current.intensity) * L
      const y = Math.max(8, buildProg * 48 * 3)
      workLRef.current.target.position.set(0, y, 0)
      workRRef.current.target.position.set(0, y * 0.9, 0)
      workLRef.current.target.updateMatrixWorld()
      workRRef.current.target.updateMatrixWorld()
    }

    if (sunRef.current) {
      const t =
        sceneId === 'golden' ? 4.2 :
        sceneId === 'dashboard' ? 2.4 :
        ['gallery', 'skyline', 'cta'].includes(sceneId) ? 1.15 :
        sceneId === 'steel' ? 0.45 :
        0
      sunRef.current.intensity += (t - sunRef.current.intensity) * L
      const sunAngle = scrollProg * Math.PI * 0.52 + sceneProgress * 0.22
      sunRef.current.position.set(
        Math.cos(sunAngle) * 85 + 18,
        Math.sin(sunAngle) * 70 + 24,
        46
      )
    }

    if (towerGlowRef.current) {
      const topY = buildProg * 48 * 3 + 7
      const t = glowAmt * 4.8
      towerGlowRef.current.intensity += (t - towerGlowRef.current.intensity) * L
      towerGlowRef.current.position.set(0, topY, -2)
    }

    if (sweepRef.current) {
      const active = sceneId === 'construct' || sceneId === 'steel'
      const y = Math.max(4, buildProg * 48 * 3)
      sweepRef.current.position.set(Math.sin(sceneProgress * Math.PI * 2) * 9, y + 3, -7)
      sweepRef.current.intensity += ((active ? 1.6 : 0) - sweepRef.current.intensity) * L
    }
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.2} color="#090A10" />

      <hemisphereLight
        ref={fillRef}
        args={['#182138', '#1C0A02', 0.18]}
        position={[0, 55, 0]}
      />

      <directionalLight
        ref={blueprintRef}
        intensity={0}
        color="#2F6BFF"
        position={[-70, 85, -60]}
      />

      <spotLight
        ref={workLRef}
        intensity={0}
        color="#FF8A2A"
        position={[-58, 3, 56]}
        angle={Math.PI / 5.8}
        penumbra={0.72}
        distance={360}
        castShadow={false}
      />
      <spotLight
        ref={workRRef}
        intensity={0}
        color="#FFC06B"
        position={[62, 8, 50]}
        angle={Math.PI / 6.5}
        penumbra={0.75}
        distance={360}
        castShadow={false}
      />

      <directionalLight
        ref={sunRef}
        intensity={0}
        color="#FFBE6A"
        position={[80, 40, 50]}
        castShadow={false}
      />

      <pointLight
        ref={towerGlowRef}
        intensity={0}
        color="#E8C97E"
        position={[0, 80, -2]}
        distance={95}
        decay={2}
      />

      <pointLight
        ref={sweepRef}
        intensity={0}
        color="#FFB05A"
        position={[0, 12, -7]}
        distance={36}
        decay={2}
      />
    </>
  )
}
