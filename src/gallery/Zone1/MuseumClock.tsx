import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'

interface MuseumClockProps {
  position?: [number, number, number]
  rotationY?: number
  scale?: number
}

function ClockModel({ scale = 2.4 }: { scale: number }) {
  const { scene } = useGLTF('/assets/jam.glb', '/draco/')

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return clone
  }, [scene])

  // bboxMin.y ~ -0.5002, so offset Y by 0.5002 * scale to sit flush on floor y=0
  return <primitive object={clonedScene} position={[0, 0.5002 * scale, 0]} scale={scale} />
}

/**
 * Jam Antik Museum (jam.glb) untuk interior Central Orientation Hall.
 */
export function MuseumClock({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 2.4,
}: MuseumClockProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Suspense fallback={null}>
        <ClockModel scale={scale} />
      </Suspense>
    </group>
  )
}

useGLTF.preload('/assets/jam.glb', '/draco/')
