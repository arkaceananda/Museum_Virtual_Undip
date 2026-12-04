import { useEffect, useState } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js'
import { useGraphicsQuality } from '../graphics'

let cachedExrTexture: THREE.DataTexture | null = null

interface MuseumHDRIEnvironmentProps {
  /** Intensitas pencahayaan IBL dari HDRI (Default 0.72 untuk keseimbangan museum hangat) */
  intensity?: number
  /** Rotasi Y lingkungan dalam radian untuk menyelaraskan arah cahaya jendela HDRI */
  rotationY?: number
}

/**
 * MuseumHDRIEnvironment
 * Memuat tekstur 32-bit float HDRI 'sculpture_exhibition_2k.exr' dari Poly Haven / ambientCG.
 * Menyediakan Image-Based Lighting (IBL) fisik realistis untuk material marmer, emas, kayu, dan kaca.
 */
export function MuseumHDRIEnvironment({
  intensity = 0.72,
  rotationY = -Math.PI / 3,
}: MuseumHDRIEnvironmentProps) {
  const { scene } = useThree()
  const { isLowQuality } = useGraphicsQuality()
  const [, setLoaded] = useState(Boolean(cachedExrTexture))

  useEffect(() => {
    if (isLowQuality) {
      scene.environment = null
      return
    }

    let isMounted = true

    if (cachedExrTexture) {
      cachedExrTexture.mapping = THREE.EquirectangularReflectionMapping
      scene.environment = cachedExrTexture
      scene.environmentIntensity = intensity
      scene.environmentRotation.set(0, rotationY, 0)
      setLoaded(true)
      return
    }

    const loader = new EXRLoader()
    loader.load(
      '/textures/hdri/sculpture_exhibition_2k.exr',
      (texture) => {
        if (!isMounted) return
        texture.mapping = THREE.EquirectangularReflectionMapping
        cachedExrTexture = texture
        scene.environment = texture
        scene.environmentIntensity = intensity
        scene.environmentRotation.set(0, rotationY, 0)
        setLoaded(true)
      },
      undefined,
      (err) => {
        console.warn('Info: HDRI EXR loading fallback to warm gallery ambient:', err)
      },
    )

    return () => {
      isMounted = false
    }
  }, [intensity, isLowQuality, rotationY, scene])

  useEffect(() => {
    if (!isLowQuality && scene.environment) {
      scene.environmentIntensity = intensity
      scene.environmentRotation.set(0, rotationY, 0)
    }
  }, [intensity, isLowQuality, rotationY, scene])

  return null
}
