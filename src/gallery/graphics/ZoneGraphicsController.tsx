import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ZoneGraphicsManager } from './ZoneGraphicsManager'
import { useGraphicsQuality } from './GraphicsQualityContext'
import type { ZoneId } from './zoneGfxConfig'

interface ZoneGraphicsControllerProps {
  zone: ZoneId
}

/**
 * ZoneGraphicsController
 * Ditempatkan di dalam <Canvas> tiap zona. Mengaitkan WebGLRenderer aktif
 * ke ZoneGraphicsManager untuk setup shadow map, tone mapping, PMREM, dan per-frame telemetry.
 */
export function ZoneGraphicsController({ zone }: ZoneGraphicsControllerProps) {
  const { gl, scene, camera } = useThree()
  const { quality } = useGraphicsQuality()
  const frameCount = useRef(0)

  useEffect(() => {
    // 1. Terapkan konfigurasi zona aktif & mode kualitas grafis (high/low)
    ZoneGraphicsManager.applyZone(zone, gl, scene, camera)

    // 2. Minta kalkulasi shadow map jika aktif
    ZoneGraphicsManager.requestShadowUpdate(gl)

    return () => {
      // Bersihkan zona saat unmount
      ZoneGraphicsManager.releaseZone(zone)
    }
  }, [zone, quality, gl, scene, camera])

  // Sample performa dan update telemetry setiap 15 frame
  useFrame((_, delta) => {
    frameCount.current++
    if (frameCount.current % 15 === 0) {
      ZoneGraphicsManager.sampleFrame(gl, delta)
    }
  })

  return null
}
