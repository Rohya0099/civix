// @ts-nocheck
'use client'

import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneStore } from '@/store/useSceneStore'

const PATH_POINTS = [
  new THREE.Vector3(34, 6, 48),    // foundation: low, heavy reveal
  new THREE.Vector3(28, 16, 62),   // blueprint: clean tower silhouette
  new THREE.Vector3(40, 28, 48),   // construct: controlled push toward active floors
  new THREE.Vector3(-34, 46, 54),  // steel: orbit around skeleton
  new THREE.Vector3(22, 70, 68),   // facade: crane-height reveal
  new THREE.Vector3(8, 60, 90),    // completed: premium pull-back
  new THREE.Vector3(-18, 42, 96),  // gallery: wide context
  new THREE.Vector3(0, 30, 118),   // skyline
  new THREE.Vector3(0, 22, 96),    // cta
]

const LOOKAT_POINTS = [
  new THREE.Vector3(0, 6, 0),
  new THREE.Vector3(0, 22, 0),
  new THREE.Vector3(0, 34, 0),
  new THREE.Vector3(0, 48, 0),
  new THREE.Vector3(0, 72, 0),
  new THREE.Vector3(0, 52, 0),
  new THREE.Vector3(0, 22, 0),
  new THREE.Vector3(0, 14, 0),
  new THREE.Vector3(0, 14, 0),
]

const camSpline = new THREE.CatmullRomCurve3(PATH_POINTS, false, 'catmullrom', 0.38)
const lookAtSpline = new THREE.CatmullRomCurve3(LOOKAT_POINTS, false, 'catmullrom', 0.38)

const lf = (speed: number, dt: number) => 1 - Math.pow(speed, dt)
const smoothstep = (x: number) => x * x * (3 - 2 * x)
const smootherstep = (x: number) => {
  const t = THREE.MathUtils.clamp(x, 0, 1)
  return t * t * t * (t * (t * 6 - 15) + 10)
}

function cinematicOffset(p: number, sceneId: string, sceneProgress: number, time: number) {
  const sp = smootherstep(sceneProgress)
  const orbit =
    sceneId === 'construct' ? sp * 0.42 :
    sceneId === 'steel' ? 0.42 + sp * 0.72 :
    sceneId === 'golden' ? 1.1 + Math.sin(time * 0.16) * 0.18 :
    sceneId === 'dashboard' ? 0.9 :
    0

  const push =
    sceneId === 'construct' ? -3.2 * sp :
    sceneId === 'golden' ? 9 * sp :
    0

  return { orbit, push, lift: Math.sin(smootherstep(p) * Math.PI) * 2.6 }
}

export function CameraRig() {
  const { camera } = useThree()

  const smoothP = useRef(0)
  const smoothMX = useRef(0)
  const smoothMY = useRef(0)
  const rawMX = useRef(0)
  const rawMY = useRef(0)
  const camPos = useRef(new THREE.Vector3().copy(PATH_POINTS[0]!))
  const lookAt = useRef(new THREE.Vector3().copy(LOOKAT_POINTS[0]!))
  const scrollRef = useRef(0)
  const sceneRef = useRef(useSceneStore.getState().scene)
  const timeRef = useRef(0)

  useEffect(() => {
    const unsubScroll = useSceneStore.subscribe(
      s => s.scrollProgress,
      p => { scrollRef.current = p }
    )
    const unsubScene = useSceneStore.subscribe(
      s => s.scene,
      scene => { sceneRef.current = scene }
    )
    return () => {
      unsubScroll()
      unsubScene()
    }
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawMX.current = (e.clientX / window.innerWidth) * 2 - 1
      rawMY.current = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05)
    timeRef.current += dt

    smoothP.current += (scrollRef.current - smoothP.current) * lf(0.012, dt)
    smoothMX.current += (rawMX.current - smoothMX.current) * lf(0.018, dt)
    smoothMY.current += (rawMY.current - smoothMY.current) * lf(0.018, dt)

    const p = THREE.MathUtils.clamp(smoothP.current, 0, 1)
    const scene = sceneRef.current
    const targetCam = camSpline.getPointAt(p)
    const targetLookAt = lookAtSpline.getPointAt(p)
    const { orbit, push, lift } = cinematicOffset(p, scene.sceneId, scene.sceneProgress, timeRef.current)

    const radiusOffset = new THREE.Vector3(Math.sin(orbit) * 10, lift, Math.cos(orbit) * push)
    targetCam.add(radiusOffset)
    targetCam.x += smoothMX.current * 2.6
    targetCam.y += smoothMY.current * 1.25
    targetLookAt.y += smootherstep(scene.buildProgress) * 8

    camPos.current.lerp(targetCam, lf(0.0045, dt))
    lookAt.current.lerp(targetLookAt, lf(0.0045, dt))

    const fovTarget =
      scene.sceneId === 'construct' ? 40 :
      scene.sceneId === 'golden' ? 48 :
      scene.sceneId === 'skyline' ? 52 :
      45
    camera.fov += (fovTarget - camera.fov) * lf(0.007, dt)
    camera.position.copy(camPos.current)
    camera.lookAt(lookAt.current)
    camera.updateProjectionMatrix()
  })

  return null
}
