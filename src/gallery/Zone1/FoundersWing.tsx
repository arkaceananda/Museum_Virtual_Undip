import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { Founder } from './data/exhibits'
import { UNDIP_FOUNDERS_5, UNDIP_LEADERSHIP_13 } from './data/exhibits'
import {
  FOUNDERS_FRAME_Y,
  FOUNDERS_WALL_X,
} from './layout'
import { createFounderPortraitTexture, createFounderPlaqueTexture } from './textures'
import { assetCache } from './cache'

export interface FounderCardProps {
  founder: Founder
  index: number
  position: [number, number, number]
  rotationY: number
  isMainFounder?: boolean
  isSelected: boolean
  isHovered: boolean
  isMobile?: boolean
  onSelect: (founder: Founder, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}

export function FounderCard({
  founder,
  index,
  position,
  rotationY,
  isMainFounder = false,
  isSelected,
  isHovered,
  isMobile = false,
  onSelect,
  onHover,
}: FounderCardProps) {
  const generatedTexture = useMemo(
    () => createFounderPortraitTexture(founder, index),
    [founder, index],
  )
  const plaqueTexture = useMemo(
    () => createFounderPlaqueTexture(founder, isMainFounder),
    [founder, isMainFounder],
  )
  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(null)

  useEffect(() => {
    if (!founder.imagePath) return
    let active = true
    const cached = assetCache.loadExternalTexture(founder.imagePath, (tex) => {
      if (active) setLoadedTexture(tex)
    })
    if (cached) setLoadedTexture(cached)
    return () => {
      active = false
    }
  }, [founder.imagePath])

  const texture = loadedTexture ?? generatedTexture

  const frameWidth = isMainFounder ? 1.38 : 1.25
  const frameHeight = isMainFounder ? 1.76 : 1.62
  const prefix = isMainFounder ? 'fc-main' : 'fc-sub'

  const geos = useMemo(() => {
    return {
      backing: assetCache.getGeometry(`${prefix}-backing`, () => new THREE.BoxGeometry(frameWidth + 0.08, frameHeight + 0.08, 0.04)),
      outerFrame: assetCache.getGeometry(`${prefix}-outer-frame`, () => new THREE.BoxGeometry(frameWidth, frameHeight, 0.09)),
      navyMat: assetCache.getGeometry(`${prefix}-navy-mat`, () => new THREE.BoxGeometry(frameWidth - 0.12, frameHeight - 0.12, 0.03)),
      passePartout: assetCache.getGeometry(`${prefix}-passe-partout`, () => new THREE.BoxGeometry(frameWidth - 0.2, frameHeight - 0.2, 0.012)),
      canvas: assetCache.getGeometry(`${prefix}-canvas`, () => new THREE.PlaneGeometry(frameWidth - 0.26, frameHeight - 0.26)),
      plaqueBox: assetCache.getGeometry(`${prefix}-plaque-box-v3`, () => new THREE.BoxGeometry(frameWidth * 0.95, 0.22, 0.02)),
      sconceBase: assetCache.getGeometry('fc-sconce-base', () => new THREE.BoxGeometry(0.1, 0.06, 0.02)),
      sconceArm: assetCache.getGeometry('fc-sconce-arm', () => new THREE.CylinderGeometry(0.008, 0.008, 0.22, 12)),
      sconceBody: assetCache.getGeometry(`${prefix}-sconce-body`, () => new THREE.CylinderGeometry(0.038, 0.038, frameWidth * 0.58, 16)),
      sconceCap: assetCache.getGeometry('fc-sconce-cap', () => new THREE.CylinderGeometry(0.042, 0.042, 0.02, 16)),
      sconceEmitter: assetCache.getGeometry(`${prefix}-sconce-emitter`, () => new THREE.PlaneGeometry(frameWidth * 0.52, 0.04)),
      sconceSheen: assetCache.getGeometry(`${prefix}-sconce-sheen`, () => new THREE.PlaneGeometry(frameWidth * 0.65, 0.2)),
      hoverHighlight: assetCache.getGeometry(`${prefix}-hover-hi`, () => new THREE.BoxGeometry(frameWidth * 0.95, 0.04, 0.02)),
    }
  }, [prefix, frameWidth, frameHeight])

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(founder.id)
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        onHover(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(founder, e)
      }}
    >
      {/* 1. Dark Walnut Backing Board (Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, -0.04]} geometry={geos.backing} castShadow>
          <meshStandardMaterial color="#22150d" roughness={0.7} />
        </mesh>
      )}

      {/* 2. Outer Sculpted Frame (Gilded Gold for 5 Main Founders, Teak & Gold for Leadership) */}
      <mesh position={[0, 0, 0]} geometry={geos.outerFrame} castShadow={!isMobile} receiveShadow={!isMobile}>
        <meshStandardMaterial
          color={
            isSelected
              ? '#ffd700'
              : isHovered
                ? '#fadb68'
                : isMainFounder
                  ? '#d4af37'
                  : '#3d2516'
          }
          emissive={
            isSelected
              ? 0xd4af37
              : isHovered
                ? 0xb58a22
                : isMainFounder
                  ? 0x221a08
                  : 0x000000
          }
          emissiveIntensity={isSelected ? 0.45 : isHovered ? 0.25 : 0.05}
          roughness={isMainFounder ? 0.28 : 0.45}
          metalness={isMainFounder ? 0.85 : 0.25}
        />
      </mesh>

      {/* 3. Deep Navy Matboard Inset (Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, 0.035]} geometry={geos.navyMat} receiveShadow>
          <meshStandardMaterial color="#0e2343" roughness={0.6} metalness={0.25} />
        </mesh>
      )}

      {/* 4. Fine Ivory Passe-Partout Inlay (Desktop only) */}
      {!isMobile && (
        <mesh position={[0, 0, 0.046]} geometry={geos.passePartout}>
          <meshStandardMaterial color="#f7f4eb" roughness={0.85} />
        </mesh>
      )}

      {/* 5. Portrait Canvas Texture */}
      <mesh position={[0, 0, 0.056]} geometry={geos.canvas}>
        <meshStandardMaterial map={texture} roughness={0.6} />
      </mesh>

      {/* 6. Gold Plaque Label Beneath (Tampilan Lebih Besar & Tulisan Jelas) */}
      <group position={[0, -frameHeight / 2 - 0.14, 0.03]}>
        <mesh geometry={geos.plaqueBox}>
          <meshStandardMaterial
            map={plaqueTexture}
            roughness={0.4}
            metalness={0.25}
          />
        </mesh>
      </group>

      {/* 7. Gallery Sconce Downlight above the Portrait (Lampu Sconce Menyala Terang) */}
      <group position={[0, frameHeight / 2 + 0.18, 0.1]}>
        {/* Brass Mounting Base Plate onto Wall */}
        <mesh position={[0, -0.04, -0.1]} rotation={[0, 0, 0]} geometry={geos.sconceBase}>
          <meshStandardMaterial color="#c5a059" metalness={0.9} roughness={0.25} />
        </mesh>
        {/* Curved / Angled Brass Support Arms (Dual Rods) */}
        {[-0.08, 0.08].map((armX, armIdx) => (
          <mesh key={armIdx} position={[armX, 0.02, -0.04]} rotation={[0.45, 0, 0]} geometry={geos.sconceArm}>
            <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
        {/* Horizontal Brass Tubular / Hood Lamp Body */}
        <mesh position={[0, 0.07, 0.05]} rotation={[0, 0, Math.PI / 2]} geometry={geos.sconceBody}>
          <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* End Caps Kuningan Berkilau */}
        {[-frameWidth * 0.29, frameWidth * 0.29].map((capX, capIdx) => (
          <mesh key={capIdx} position={[capX, 0.07, 0.05]} rotation={[0, 0, Math.PI / 2]} geometry={geos.sconceCap}>
            <meshStandardMaterial color="#f0d57e" metalness={0.95} roughness={0.15} />
          </mesh>
        ))}
        {/* VISIBLY ON: Luminous Soft Warm Gold / Ivory LED Emitter Facing Downward onto Painting */}
        <mesh position={[0, 0.045, 0.05]} rotation={[-0.5, 0, 0]} geometry={geos.sconceEmitter}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#fff7db"
            emissiveIntensity={6.0}
            roughness={0.1}
          />
        </mesh>
        {/* Soft Warm Wall-Grazing Downlight Sheen */}
        <mesh position={[0, -0.05, 0.02]} rotation={[-0.8, 0, 0]} geometry={geos.sconceSheen}>
          <meshBasicMaterial
            color="#ffecba"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Interactive Spotlight down onto Canvas (only when hovered or selected to avoid GPU light overhead) */}
        {!isMobile && (isSelected || isHovered) && (
          <pointLight
            position={[0, 0.02, 0.18]}
            color="#ffecba"
            intensity={isSelected ? 4.5 : 3.8}
            distance={4.2}
            decay={1.8}
          />
        )}
      </group>

      {/* 8. Hover Highlight Underneath */}
      {(isHovered || isSelected) && (
        <mesh position={[0, -frameHeight / 2 - 0.16, 0.05]} geometry={geos.hoverHighlight}>
          <meshBasicMaterial color="#d4af37" />
        </mesh>
      )}
    </group>
  )
}

interface FoundersWingProps {
  selectedFounderId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectFounder: (founder: Founder, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}

/**
 * Sayap Tokoh Pendiri & Kepemimpinan Undip (Left Side of Gallery)
 * Divided into two distinct curated sections:
 * 1. SECTION A: 5 Tokoh Pendiri Utama Undip (Pancamitra Pendiri 1956)
 * 2. SECTION B: 13 Tokoh Direktorat & Rektorat Undip (Pimpinan dari masa ke masa)
 */
export function FoundersWing({
  selectedFounderId,
  hoveredId,
  isMobile = false,
  onSelectFounder,
  onHover,
}: FoundersWingProps) {
  return (
    <group>
      {/* ============================================================
          SECTION A: 5 TOKOH PENDIRI UTAMA UNDIP (Z = 8.5 to 0.5)
          ============================================================ */}
      {/* Section A Banner Header */}
      <group position={[FOUNDERS_WALL_X + 0.1, 4.45, 4.5]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[9.5, 0.52, 0.08]} />
          <meshStandardMaterial color="#142e56" roughness={0.35} metalness={0.3} />
        </mesh>
        <mesh position={[0, -0.23, 0.04]}>
          <boxGeometry args={[9.5, 0.04, 0.02]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.23, 0.04]}>
          <boxGeometry args={[9.5, 0.04, 0.02]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
        </mesh>
      </group>

      {/* 5 Tokoh Pendiri Utama */}
      {UNDIP_FOUNDERS_5.map((founder, idx) => {
        const z = 8.5 - idx * 2.0
        return (
          <FounderCard
            key={founder.id}
            founder={founder}
            index={idx}
            position={[FOUNDERS_WALL_X, FOUNDERS_FRAME_Y, z]}
            rotationY={Math.PI / 2}
            isMainFounder={true}
            isSelected={selectedFounderId === founder.id}
            isHovered={hoveredId === founder.id}
            isMobile={isMobile}
            onSelect={onSelectFounder}
            onHover={onHover}
          />
        )
      })}

      {/* Architectural Fluted Divider Pilaster between Section A and Section B */}
      <group position={[FOUNDERS_WALL_X + 0.08, 2.5, -1.0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[0.3, 5.0, 0.12]} />
          <meshStandardMaterial color="#2d190d" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[0.08, 4.8, 0.02]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
        </mesh>
      </group>

      {/* ============================================================
          SECTION B: 13 TOKOH DIREKTORAT & REKTORAT (Z = -2.5 to -21.7)
          ============================================================ */}
      {/* Section B Banner Header */}
      <group position={[FOUNDERS_WALL_X + 0.1, 4.45, -12.1]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[20.5, 0.52, 0.08]} />
          <meshStandardMaterial color="#102646" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, -0.23, 0.04]}>
          <boxGeometry args={[20.5, 0.04, 0.02]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.23, 0.04]}>
          <boxGeometry args={[20.5, 0.04, 0.02]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
        </mesh>
      </group>

      {/* 13 Tokoh Direktorat & Rektorat */}
      {UNDIP_LEADERSHIP_13.map((founder, idx) => {
        const z = -2.5 - idx * 1.6
        return (
          <FounderCard
            key={founder.id}
            founder={founder}
            index={idx + 5}
            position={[FOUNDERS_WALL_X, FOUNDERS_FRAME_Y, z]}
            rotationY={Math.PI / 2}
            isMainFounder={false}
            isSelected={selectedFounderId === founder.id}
            isHovered={hoveredId === founder.id}
            isMobile={isMobile}
            onSelect={onSelectFounder}
            onHover={onHover}
          />
        )
      })}
    </group>
  )
}
