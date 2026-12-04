import { useRef } from 'react'
import * as THREE from 'three'
import { HALL } from './layout'
import { museumPalette } from '../graphics'

interface GalleryLightingProps {
  castShadows?: boolean
  isMobile?: boolean
  isLowQuality?: boolean
}

/**
 * GalleryLighting — Sistem Pencahayaan Hibrida Galeri Museum:
 * - Cahaya Matahari Utama (Directional Light R3F) dengan PCF Soft Shadows
 * - Cahaya Langit Sekunder (Diffuse Sky Fill)
 * - Pencahayaan Suasana Lembut (Ambient & Hemisphere) seimbang dengan HDRI
 * - Point Light Plafon Strategis untuk aksen kristal & lorong
 */
export function GalleryLighting({
  castShadows = true,
  isMobile = false,
  isLowQuality = false,
}: GalleryLightingProps) {
  const sunTargetRef = useRef<THREE.Object3D>(null)

  return (
    <group>
      {/* Target Arah Sinar Matahari (Mengarah ke area tengah aula & patung monumental) */}
      <object3D ref={sunTargetRef} position={[0, 1.2, -6.0]} />

      {/* 1. CAHAYA MATAHARI UTAMA (Directional Light R3F) */}
      <directionalLight
        position={[14, 20, 10]}
        target={sunTargetRef.current || undefined}
        color="#fff4e0"
        intensity={isLowQuality ? 1.8 : 2.1}
        castShadow={castShadows && !isLowQuality}
        shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
        shadow-camera-near={1.0}
        shadow-camera-far={48.0}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.00015}
        shadow-normalBias={0.025}
      />

      {/* 2. CAHAYA PANTULAN LANGIT (Cool Sky Dome Fill) */}
      <directionalLight
        position={[-12, 14, -8]}
        color="#c8dcfa"
        intensity={0.42}
      />

      {/* 3. AMBIENT & HEMISPHERE (Dinaikkan pada mode Low untuk kompensasi tanpa HDRI) */}
      <ambientLight color="#fff6eb" intensity={isLowQuality ? 0.85 : 0.5} />
      <hemisphereLight args={['#f4f8ff', museumPalette.floor, isLowQuality ? 0.85 : 0.55]} />

      {/* 4. POIN AKSEN PLAFON (Pendaran lampu hangat di bawah langit-langit atrium) */}
      {!isMobile && !isLowQuality && (
        <>
          <pointLight
            position={[0, HALL.height - 1.2, 4.0]}
            color="#fff2db"
            intensity={10.0}
            distance={26}
            decay={1.8}
          />
          <pointLight
            position={[0, HALL.height - 1.2, -12.0]}
            color="#fff2db"
            intensity={10.0}
            distance={26}
            decay={1.8}
          />
        </>
      )}
    </group>
  )
}
