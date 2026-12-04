import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { HistoryExhibit } from './data/exhibits'
import { HISTORY_EXHIBITS } from './data/exhibits'
import { HISTORY_WALL_X } from './layout'
import { createHistoryPanelTexture } from './textures'
import { assetCache } from './cache'

interface SalonFrameConfig {
  exhibitId: string
  z: number
  y: number
  width: number
  height: number
  frameColor?: string
}

/**
 * Spacious Museum Gallery Wall Layout for History & Archives Wing:
 * Situated along the right wall directly flanking and spanning the 3D Miniature Map.
 * Standardized with generous gaps of at least 55cm–100cm (>50cm) between frames horizontally
 * and 60cm (>50cm) between upper and lower rows for an airy, elegant aesthetic.
 */
const SALON_LAYOUT: SalonFrameConfig[] = [
  // --- COLUMN 1 (Z = 5.6): Era Prakarsa & Statuta 1956-1957 ---
  { exhibitId: 'archives-notary-1956', z: 5.6, y: 3.9, width: 1.15, height: 1.25, frameColor: '#d4af37' },
  { exhibitId: 'archives-statuta-1957', z: 5.6, y: 2.05, width: 1.15, height: 1.25, frameColor: '#3d2516' },

  // --- COLUMN 2 (Z = 3.3): Kuliah Perdana di Panti Budaya & Mahasiswa 1957 ---
  { exhibitId: 'early-photo-panti-budaya', z: 3.3, y: 3.9, width: 1.15, height: 1.2, frameColor: '#3d2516' },
  { exhibitId: 'early-photo-students-1957', z: 3.3, y: 2.05, width: 1.15, height: 1.15, frameColor: '#2b1a10' },

  // --- COLUMN 3: MONUMENTAL CENTERPIECE 1 (Z = 1.1) ---
  { exhibitId: 'artwork-diponegoro-center', z: 1.1, y: 2.95, width: 2.0, height: 1.5, frameColor: '#d4af37' },

  // --- COLUMN 4 (Z = -1.5): Payung Hukum & Penegerian 1961 ---
  { exhibitId: 'decree-sk-1961', z: -1.5, y: 3.9, width: 1.15, height: 1.25, frameColor: '#d4af37' },
  { exhibitId: 'decree-lembaran-negara', z: -1.5, y: 2.05, width: 1.15, height: 1.2, frameColor: '#3d2516' },

  // --- COLUMN 5 (Z = -3.5): DIRECTLY FACING CENTRAL MULADI DOME & CAMPUS MAKET ---
  { exhibitId: 'history-muladi-dome', z: -3.5, y: 3.9, width: 1.25, height: 1.25, frameColor: '#d4af37' },
  { exhibitId: 'history-widya-puraya', z: -3.5, y: 2.05, width: 1.25, height: 1.25, frameColor: '#3d2516' },

  // --- COLUMN 6: MONUMENTAL CENTERPIECE 2 (Z = -5.7): Pidato Presiden Soekarno ---
  { exhibitId: 'archives-soekarno-1960', z: -5.7, y: 2.95, width: 2.0, height: 1.5, frameColor: '#d4af37' },

  // --- COLUMN 7 (Z = -7.9): Kunjungan Presiden & Kampus Pleburan Lama ---
  { exhibitId: 'early-photo-soekarno-visit', z: -7.9, y: 3.9, width: 1.15, height: 1.2, frameColor: '#3d2516' },
  { exhibitId: 'early-campus-pleburan', z: -7.9, y: 2.05, width: 1.15, height: 1.15, frameColor: '#2b1a10' },

  // --- COLUMN 8 (Z = -10.1): Masterplan & Peletakan Batu Pertama Tembalang ---
  { exhibitId: 'history-masterplan-tembalang', z: -10.1, y: 3.9, width: 1.15, height: 1.25, frameColor: '#3d2516' },
  { exhibitId: 'history-groundbreaking-tembalang', z: -10.1, y: 2.05, width: 1.15, height: 1.15, frameColor: '#d4af37' },

  // --- COLUMN 9 (Z = -12.3): Rumah Sakit RSND & Waduk Edukasi Undip ---
  { exhibitId: 'history-rsnd', z: -12.3, y: 3.9, width: 1.15, height: 1.2, frameColor: '#3d2516' },
  { exhibitId: 'history-waduk-undip', z: -12.3, y: 2.05, width: 1.15, height: 1.12, frameColor: '#2b1a10' },

  // --- COLUMN 10 (Z = -14.5): Wisuda Perdana & Transformasi PTN-BH ---
  { exhibitId: 'history-wisuda-perdana', z: -14.5, y: 3.9, width: 1.15, height: 1.25, frameColor: '#3d2516' },
  { exhibitId: 'history-transformation', z: -14.5, y: 2.05, width: 1.2, height: 1.2, frameColor: '#d4af37' },
]

export interface SalonItemProps {
  config: SalonFrameConfig
  exhibit: HistoryExhibit
  position?: [number, number, number]
  rotationY?: number
  isSelected: boolean
  isHovered: boolean
  isMobile?: boolean
  onSelect: (exhibit: HistoryExhibit, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}

export function SalonItem({
  config,
  exhibit,
  position,
  rotationY = -Math.PI / 2,
  isSelected,
  isHovered,
  isMobile = false,
  onSelect,
  onHover,
}: SalonItemProps) {
  const generatedTexture = useMemo(() => createHistoryPanelTexture(exhibit), [exhibit])
  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(null)

  useEffect(() => {
    if (!exhibit.imagePath) return
    let active = true
    const cached = assetCache.loadExternalTexture(exhibit.imagePath, (tex) => {
      if (active) setLoadedTexture(tex)
    })
    if (cached) setLoadedTexture(cached)
    return () => {
      active = false
    }
  }, [exhibit.imagePath])

  const texture = loadedTexture ?? generatedTexture
  const { width: fw, height: fh, frameColor = '#d4af37' } = config

  const resolvedPos: [number, number, number] = position ?? [HISTORY_WALL_X, config.y, config.z]
  const key = `salon-${fw.toFixed(2)}-${fh.toFixed(2)}`

  const geos = useMemo(() => {
    return {
      backboard: assetCache.getGeometry(`${key}-backboard`, () => new THREE.BoxGeometry(fw + 0.08, fh + 0.08, 0.04)),
      outerFrame: assetCache.getGeometry(`${key}-outer-frame`, () => new THREE.BoxGeometry(fw, fh, 0.09)),
      passePartout: assetCache.getGeometry(`${key}-passe-partout`, () => new THREE.BoxGeometry(fw - 0.12, fh - 0.12, 0.04)),
      goldTrim: assetCache.getGeometry(`${key}-gold-trim`, () => new THREE.BoxGeometry(fw - 0.2, fh - 0.2, 0.015)),
      canvas: assetCache.getGeometry(`${key}-canvas`, () => new THREE.PlaneGeometry(fw - 0.26, fh - 0.26)),
      plaque: assetCache.getGeometry(`${key}-plaque`, () => new THREE.BoxGeometry(Math.min(fw * 0.75, 1.2), 0.08, 0.015)),
      hoverLine: assetCache.getGeometry(`${key}-hover-line`, () => new THREE.BoxGeometry(fw * 0.9, 0.03, 0.01)),
    }
  }, [key, fw, fh])

  return (
    <group
      position={resolvedPos}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(exhibit.id)
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        onHover(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(exhibit, e)
      }}
    >
      {/* 1. Dark Wood Backboard (Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, -0.04]} geometry={geos.backboard} castShadow>
          <meshStandardMaterial color="#1a110a" roughness={0.7} />
        </mesh>
      )}

      {/* 2. Outer Moulded Frame (Gold or Heritage Teak) */}
      <mesh position={[0, 0, 0]} geometry={geos.outerFrame} castShadow={!isMobile} receiveShadow={!isMobile}>
        <meshStandardMaterial
          color={isSelected ? '#ffd966' : isHovered ? '#f5cf65' : frameColor}
          emissive={isSelected ? 0xd4af37 : isHovered ? 0xb58a22 : 0x000000}
          emissiveIntensity={isSelected ? 0.45 : isHovered ? 0.22 : 0}
          roughness={0.32}
          metalness={frameColor === '#d4af37' ? 0.85 : 0.2}
        />
      </mesh>

      {/* 3. Passe-Partout Matboard (Ivory/White museum matboard - Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, 0.035]} geometry={geos.passePartout} receiveShadow>
          <meshStandardMaterial color="#f8f5ee" roughness={0.9} />
        </mesh>
      )}

      {/* 4. Fine Inset Gold Foil Trim (Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, 0.048]} geometry={geos.goldTrim}>
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.85} />
        </mesh>
      )}

      {/* 5. Exhibition Canvas */}
      <mesh position={[0, 0, 0.06]} geometry={geos.canvas}>
        <meshStandardMaterial map={texture} roughness={0.65} />
      </mesh>

      {/* 6. Subtle Plaque Label Below Frame */}
      <group position={[0, -fh / 2 - 0.08, 0.02]}>
        <mesh geometry={geos.plaque}>
          <meshStandardMaterial color="#f7f4eb" roughness={0.8} />
        </mesh>
      </group>

      {/* 7. Hover Line */}
      {(isHovered || isSelected) && (
        <mesh position={[0, -fh / 2 - 0.15, 0.02]} geometry={geos.hoverLine}>
          <meshBasicMaterial color="#d4af37" />
        </mesh>
      )}
    </group>
  )
}

interface HistoryArchivesWingProps {
  selectedExhibitId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectExhibit: (exhibit: HistoryExhibit) => void
  onHover: (id: string | null) => void
}

/**
 * Sayap Sejarah & Arsip Resmi Undip (Generously Spaced Museum Gallery Wall)
 * Spans smoothly with >= 55cm horizontal and vertical gaps alongside the 3D Miniature Map.
 */
interface ActiveTrackSpotlightProps {
  z: number
  isMobile?: boolean
}

function ActiveTrackSpotlight({ z, isMobile: _isMobile = false }: ActiveTrackSpotlightProps) {
  const mats = useMemo(() => {
    return {
      brassStem: assetCache.getMaterial('ats-brass-stem', () => new THREE.MeshStandardMaterial({ color: '#c5a059', metalness: 0.9, roughness: 0.2 })),
      body: assetCache.getMaterial('ats-body', () => new THREE.MeshStandardMaterial({ color: '#1f1d19', roughness: 0.35, metalness: 0.8 })),
      lens: assetCache.getMaterial('ats-lens', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#fff8ed',
        emissiveIntensity: 5.5,
        roughness: 0.1,
      })),
      bezel: assetCache.getMaterial('ats-bezel', () => new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.9, roughness: 0.2 })),
    }
  }, [])

  const geos = useMemo(() => {
    return {
      stem: assetCache.getGeometry('ats-stem', () => new THREE.CylinderGeometry(0.012, 0.012, 0.08, 8)),
      elbow: assetCache.getGeometry('ats-elbow', () => new THREE.SphereGeometry(0.022, 10, 10)),
      canister: assetCache.getGeometry('ats-canister', () => new THREE.CylinderGeometry(0.05, 0.07, 0.16, 12)),
      lens: assetCache.getGeometry('ats-lens-geo', () => new THREE.CylinderGeometry(0.052, 0.052, 0.025, 12)),
      bezel: assetCache.getGeometry('ats-bezel-geo', () => new THREE.CylinderGeometry(0.055, 0.055, 0.01, 12)),
    }
  }, [])

  return (
    <group position={[HISTORY_WALL_X - 0.8, 5.15, z]}>
      {/* Track Stem Connector attaching canister to horizontal pole */}
      <mesh position={[0, 0.045, 0]} geometry={geos.stem} material={mats.brassStem} />

      {/* Swivel Elbow */}
      <mesh position={[0, 0.01, 0]} geometry={geos.elbow} material={mats.brassStem} />

      {/* Spotlight Fixture Canister (Angled towards the wall) */}
      <mesh position={[0.03, -0.04, 0]} rotation={[0, 0, -0.45]} geometry={geos.canister} material={mats.body} />

      {/* Luminous Glowing Warm Ivory LED Lens / Bulb (VISIBLY ON & SHINING) */}
      <mesh position={[0.08, -0.095, 0]} rotation={[0, 0, -0.45]} geometry={geos.lens} material={mats.lens} />

      {/* Inner Gold Reflector Bezel */}
      <mesh position={[0.065, -0.08, 0]} rotation={[0, 0, -0.45]} geometry={geos.bezel} material={mats.bezel} />
    </group>
  )
}

export function HistoryArchivesWing({
  selectedExhibitId,
  hoveredId,
  isMobile = false,
  onSelectExhibit,
  onHover,
}: HistoryArchivesWingProps) {
  const exhibitMap = useMemo(() => {
    const map = new Map<string, HistoryExhibit>()
    HISTORY_EXHIBITS.forEach((ex) => map.set(ex.id, ex))
    return map
  }, [])

  const trackGeos = useMemo(() => {
    return {
      rail: assetCache.getGeometry('haw-rail', () => new THREE.BoxGeometry(0.07, 0.07, 23.0)),
      accent: assetCache.getGeometry('haw-accent', () => new THREE.BoxGeometry(0.03, 0.008, 22.9)),
      bracket: assetCache.getGeometry('haw-bracket', () => new THREE.CylinderGeometry(0.012, 0.012, 0.8, 10)),
    }
  }, [])

  const trackMats = useMemo(() => {
    return {
      rail: assetCache.getMaterial('haw-rail-mat', () => new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.3, metalness: 0.8 })),
      accent: assetCache.getMaterial('haw-accent-mat', () => new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.88, roughness: 0.25 })),
      bracket: assetCache.getMaterial('haw-bracket-mat', () => new THREE.MeshStandardMaterial({ color: '#2a2a2a', metalness: 0.8, roughness: 0.3 })),
    }
  }, [])

  return (
    <group>
      {/* Horizontal Museum Track-Lighting Beam running above the history gallery wall */}
      <group position={[HISTORY_WALL_X - 0.8, 5.2, -4.5]}>
        {/* Main Track Rail */}
        <mesh geometry={trackGeos.rail} material={trackMats.rail} />
        {/* Brass Accent Trim along bottom of rail */}
        <mesh position={[0, -0.036, 0]} geometry={trackGeos.accent} material={trackMats.accent} />
        {/* Wall Mounting Strut Brackets connecting beam to the right wall */}
        {[9.5, 4.5, -0.5, -5.5, -9.5].map((bz, bi) => (
          <mesh key={`bracket-${bi}`} position={[0.4, 0, bz]} rotation={[0, 0, Math.PI / 2]} geometry={trackGeos.bracket} material={trackMats.bracket} />
        ))}
      </group>

      {/* Rhythmic Focused Track Spotlights on the Clusters (Turned ON with Luminous Emitters) */}
      {[5.6, 3.3, 1.1, -1.5, -3.5, -5.7, -7.9, -10.1, -12.3, -14.5].map((spotZ, sIdx) => (
        <ActiveTrackSpotlight key={`active-track-spot-${sIdx}`} z={spotZ} isMobile={isMobile} />
      ))}

      {/* Museum Gallery Wall Items */}
      {SALON_LAYOUT.map((config) => {
        const exhibit = exhibitMap.get(config.exhibitId)
        if (!exhibit) return null
        return (
          <SalonItem
            key={config.exhibitId}
            config={config}
            exhibit={exhibit}
            isMobile={isMobile}
            isSelected={selectedExhibitId === exhibit.id}
            isHovered={hoveredId === exhibit.id}
            onSelect={onSelectExhibit}
            onHover={onHover}
          />
        )
      })}
    </group>
  )
}
