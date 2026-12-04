import { useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import { Text, useGLTF } from '@react-three/drei'
import type { HistoryExhibit } from './data/exhibits'
import { SalonItem } from './HistoryArchivesWing'
import { PortalDoor } from './PortalDoor'
import { assetCache } from './cache'

useGLTF.preload('/assets/models/muladi_dome_draco.glb', '/draco/')

interface GalleryRoom05Props {
  histories: HistoryExhibit[]
  selectedHistoryId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectHistory: (exhibit: HistoryExhibit, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
  onExitRoom: () => void
}

const C = {
  royalNavy: '#1b3a60',
  deepNavy: '#12243d',
  portalNavy: '#162e4d',
  ivory: '#E9E1D3',
  pureWhite: '#ffffff',
  greige: '#B8AA96',
  gold: '#B2935D',
  brightGold: '#d4af37',
  floorLight: '#e6ded4',
  screenBlue: '#13355c',
  screenGlow: '#1c4a80',
  glass: '#d6edf0',
  nicheRed: '#7c1d1d',
  nicheGlow: '#ff4d4d',
  ceilingDark: '#16191f',
}

/**
 * PanoramicPhotoRibbon: Pita Foto & Arsip Teriluminasi Sepanjang Dinding Kiri
 * Persis seperti di foto referensi 1:
 * - Deretan foto arsip sejarah berjejer di sepanjang dinding atas
 * - Kotak etalase tersembunyi dengan pendar biru di bawahnya
 */
function PanoramicPhotoRibbon({
  length,
  halfWidth,
  histories,
  wisudaPerdana,
  selectedHistoryId,
  hoveredId,
  isMobile,
  onSelectHistory,
  onHover,
}: {
  length: number
  halfWidth: number
  histories: HistoryExhibit[]
  wisudaPerdana?: HistoryExhibit
  selectedHistoryId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectHistory: (exhibit: HistoryExhibit, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}) {
  const wallX = -halfWidth

  const ribbonExhibits = useMemo(() => {
    const ids = [
      'archives-notary-1956',
      'archives-statuta-1957',
      'early-photo-panti-budaya',
      'early-photo-students-1957',
      'decree-sk-1961',
      'decree-lembaran-negara',
      'early-campus-pleburan',
      'history-masterplan-tembalang',
      'history-groundbreaking-tembalang',
      'history-widya-puraya',
    ]
    const xPositions = [-6.2, -4.8, -3.4, -2.0, -0.6, 0.8, 2.2, 3.6, 5.0, 6.4]
    return ids.map((id, idx) => {
      const ex = histories.find((h) => h.id === id)
      return {
        id,
        x: xPositions[idx],
        exhibit: ex,
        title: ex?.title || 'Arsip Sejarah Undip',
        period: ex?.period || '',
      }
    })
  }, [histories])

  const nicheExhibits = useMemo(() => {
    const ids = [
      'archives-soekarno-1960',
      'early-photo-soekarno-visit',
      'history-rsnd',
      'history-waduk-undip',
    ]
    const xPositions = [-5.0, -2.8, 2.8, 5.0]
    return ids.map((id, idx) => {
      const ex = histories.find((h) => h.id === id)
      return {
        id,
        x: xPositions[idx],
        exhibit: ex,
        title: ex?.title || 'Dokumen Sejarah Undip',
        shortLabel: ex?.shortLabel || ex?.period || '',
      }
    })
  }, [histories])

  const mats = useMemo(() => {
    return {
      ribbonBackdrop: assetCache.getMaterial('r5-ribbon-back', () => new THREE.MeshStandardMaterial({ color: '#ede7de', roughness: 0.7 })),
      showcaseNavy: assetCache.getMaterial('r5-showcase-navy', () => new THREE.MeshStandardMaterial({
        color: '#133154',
        roughness: 0.6,
      })),
      photoFrame: assetCache.getMaterial('r5-photo-frame', () => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.4 })),
      photoSepia: assetCache.getMaterial('r5-photo-sepia', () => new THREE.MeshStandardMaterial({ color: '#3d3126', roughness: 0.8 })),
      photoColor: assetCache.getMaterial('r5-photo-color', () => new THREE.MeshStandardMaterial({ color: '#2d4b68', roughness: 0.8 })),
      goldTrim: assetCache.getMaterial('r5-ribbon-gold', () => new THREE.MeshStandardMaterial({ color: C.gold, roughness: 0.35, metalness: 0.85 })),
      hoverGold: assetCache.getMaterial('r5-ribbon-hover-gold', () => new THREE.MeshStandardMaterial({
        color: '#ffd700',
        emissive: '#d4af37',
        emissiveIntensity: 0.9,
        roughness: 0.25,
        metalness: 0.9,
      })),
      tooltipBg: assetCache.getMaterial('r5-tooltip-bg', () => new THREE.MeshStandardMaterial({
        color: '#0d1d33',
        roughness: 0.3,
      })),
      glass: assetCache.getMaterial('r5-ribbon-glass', () => new THREE.MeshStandardMaterial({
        color: C.glass,
        transparent: true,
        opacity: 0.25,
        roughness: 0.1,
      })),
      coveLed: assetCache.getMaterial('r5-cove-led', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#dbeeff',
        emissiveIntensity: 3.2,
      })),
    }
  }, [])

  const geos = useMemo(() => {
    return {
      backdrop: assetCache.getGeometry('r5-pr-backdrop', () => new THREE.BoxGeometry(length - 2.0, 3.8, 0.06)),
      photoStrip: assetCache.getGeometry('r5-pr-photo-strip', () => new THREE.BoxGeometry(length - 2.4, 0.95, 0.03)),
      photoPlane: assetCache.getGeometry('r5-pr-photo-plane', () => new THREE.PlaneGeometry(1.25, 0.82)),
      photoTrim: assetCache.getGeometry('r5-pr-photo-trim', () => new THREE.BoxGeometry(1.28, 0.02, 0.01)),
      tooltipPlaque: assetCache.getGeometry('r5-pr-tooltip-plaque', () => new THREE.BoxGeometry(1.3, 0.18, 0.02)),
      nicheBox: assetCache.getGeometry('r5-pr-niche-box', () => new THREE.BoxGeometry(length - 2.4, 1.6, 0.14)),
      nicheTrim: assetCache.getGeometry('r5-pr-niche-trim', () => new THREE.BoxGeometry(length - 2.4, 0.04, 0.02)),
      docBack: assetCache.getGeometry('r5-pr-doc-back', () => new THREE.BoxGeometry(1.4, 1.1, 0.02)),
      docPlane: assetCache.getGeometry('r5-pr-doc-plane', () => new THREE.PlaneGeometry(1.3, 1.0)),
      coveStrip: assetCache.getGeometry('r5-pr-cove-strip', () => new THREE.BoxGeometry(length - 2.0, 0.06, 0.04)),
    }
  }, [length])

  return (
    <group position={[wallX, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      {/* 1. Panel Dinding Latar Belakang Putih Gading */}
      <mesh position={[0, 2.7, 0.04]} material={mats.ribbonBackdrop} geometry={geos.backdrop} />

      {/* 2. Pita Atas: Deretan Foto Arsip Berkelanjutan (Semua Interaktif) */}
      <mesh position={[0, 3.85, 0.08]} material={mats.photoFrame} geometry={geos.photoStrip} />
      {ribbonExhibits.map((item) => {
        const isSel = selectedHistoryId === item.id
        const isHov = hoveredId === item.id
        return (
          <group
            key={item.id}
            position={[item.x, 3.85, 0.1]}
            onClick={(e) => {
              e.stopPropagation()
              if (item.exhibit) onSelectHistory(item.exhibit, e)
            }}
            onPointerOver={(e) => {
              e.stopPropagation()
              onHover(item.id)
            }}
            onPointerOut={() => onHover(null)}
          >
            <mesh material={item.id.includes('photo') ? mats.photoColor : mats.photoSepia} geometry={geos.photoPlane} />
            <mesh
              position={[0, 0, 0.005]}
              material={isSel || isHov ? mats.hoverGold : mats.goldTrim}
              geometry={geos.photoTrim}
            />
            {isHov && (
              <group position={[0, -0.52, 0.04]}>
                <mesh geometry={geos.tooltipPlaque} material={mats.tooltipBg} />
                <Text position={[0, 0, 0.015]} fontSize={0.048} color="#ffd700" anchorX="center" anchorY="middle" maxWidth={1.22} textAlign="center">
                  {item.period ? `${item.period} • ${item.title}` : item.title}
                </Text>
              </group>
            )}
          </group>
        )
      })}

      {/* 3. Pita Tengah-Bawah: Niche Etalase Pameran Dokumen Biru Navy Bercahaya */}
      <mesh position={[0, 2.4, 0.08]} material={mats.showcaseNavy} geometry={geos.nicheBox} />
      <mesh position={[0, 3.22, 0.16]} material={mats.goldTrim} geometry={geos.nicheTrim} />
      <mesh position={[0, 1.58, 0.16]} material={mats.goldTrim} geometry={geos.nicheTrim} />

      {/* Label Header Pameran */}
      <group position={[0, 4.45, 0.14]}>
        <Text
          fontSize={isMobile ? 0.14 : 0.18}
          color={C.deepNavy}
          anchorX="center"
          anchorY="middle"
          maxWidth={isMobile ? 9.0 : 13.5}
          textAlign="center"
          outlineWidth={0.004}
          outlineColor="#ffffff"
        >
          MILESTONE HISTORIS &amp; REKAM PERJALANAN INSTITUSI UNIVERSITAS DIPONEGORO
        </Text>
      </group>

      {/* Dokumen Arsip Fisik & Ijazah Bersejarah di Dalam Etalase (Semua Interaktif) */}
      {nicheExhibits.map((item) => {
        const isSel = selectedHistoryId === item.id
        const isHov = hoveredId === item.id
        return (
          <group
            key={item.id}
            position={[item.x, 2.3, 0.16]}
            onClick={(e) => {
              e.stopPropagation()
              if (item.exhibit) onSelectHistory(item.exhibit, e)
            }}
            onPointerOver={(e) => {
              e.stopPropagation()
              onHover(item.id)
            }}
            onPointerOut={() => onHover(null)}
          >
            <mesh
              rotation={[0, 0, 0]}
              material={isSel || isHov ? mats.hoverGold : mats.photoFrame}
              geometry={geos.docBack}
            />
            <mesh position={[0, 0, 0.012]} material={mats.photoSepia} geometry={geos.docPlane} />
            <Text position={[0, -0.62, 0.025]} fontSize={isMobile ? 0.062 : 0.075} color={isHov ? '#ffd700' : C.ivory} anchorX="center" anchorY="middle" maxWidth={1.25} textAlign="center">
              {item.shortLabel || item.title}
            </Text>
            {isHov && (
              <Text position={[0, -0.76, 0.02]} fontSize={0.046} color="#38bdf8" anchorX="center" anchorY="middle">
                ▶ Klik untuk Membuka Arsip
              </Text>
            )}
          </group>
        )
      })}

      {/* Pusat Pameran Wisuda Perdana 1962 (Interaktif) */}
      {wisudaPerdana && (
        <group position={[0, 2.35, 0.18]}>
          <SalonItem
            config={{
              exhibitId: wisudaPerdana.id,
              z: 0,
              y: 2.35,
              width: 2.5,
              height: 1.6,
              frameColor: C.gold,
            }}
            exhibit={wisudaPerdana}
            position={[0, 0, 0]}
            rotationY={0}
            isSelected={selectedHistoryId === wisudaPerdana.id}
            isHovered={hoveredId === wisudaPerdana.id}
            isMobile={isMobile}
            onSelect={onSelectHistory}
            onHover={onHover}
          />
        </group>
      )}

      {/* 4. Strip Lampu LED Cove Bawah Dinding */}
      <mesh position={[0, 0.06, 0.1]} geometry={geos.coveStrip} material={mats.coveLed} />
    </group>
  )
}

/**
 * IlluminatedArtifactNiches: Niche Vertikal Teriluminasi Merah/Emas & Layar PTN-BH (Dinding Kanan)
 */
function IlluminatedArtifactNiches({
  length,
  halfWidth,
  transformasiPtnBh,
  selectedHistoryId,
  hoveredId,
  isMobile,
  onSelectHistory,
  onHover,
}: {
  length: number
  halfWidth: number
  transformasiPtnBh?: HistoryExhibit
  selectedHistoryId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectHistory: (exhibit: HistoryExhibit, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}) {
  const wallX = halfWidth

  const mats = useMemo(() => {
    return {
      wallNavy: assetCache.getMaterial('r5-niche-navy', () => new THREE.MeshStandardMaterial({ color: C.royalNavy, roughness: 0.85 })),
      nicheInterior: assetCache.getMaterial('r5-niche-red', () => new THREE.MeshStandardMaterial({
        color: C.nicheRed,
        emissive: '#991b1b',
        emissiveIntensity: 0.85,
        roughness: 0.4,
      })),
      artifactGold: assetCache.getMaterial('r5-niche-artifact', () => new THREE.MeshStandardMaterial({
        color: '#ffdd77',
        emissive: '#ffbe3b',
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.9,
      })),
      goldTrim: assetCache.getMaterial('r5-niche-gold', () => new THREE.MeshStandardMaterial({ color: C.gold, roughness: 0.35, metalness: 0.85 })),
      displayGlass: assetCache.getMaterial('r5-niche-glass', () => new THREE.MeshStandardMaterial({
        color: C.glass,
        transparent: true,
        opacity: 0.3,
        roughness: 0.05,
      })),
      screenSurface: assetCache.getMaterial('r5-niche-screen', () => new THREE.MeshStandardMaterial({
        color: '#102947',
        emissive: '#183e6b',
        emissiveIntensity: 0.7,
        roughness: 0.2,
      })),
      coveLed: assetCache.getMaterial('r5-cove-led', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#dbeeff',
        emissiveIntensity: 3.2,
      })),
    }
  }, [])

  const geos = useMemo(() => {
    return {
      wallNavy: assetCache.getGeometry('r5-ian-wall-navy', () => new THREE.BoxGeometry(length - 1.0, 5.8, 0.08)),
      nicheBox: assetCache.getGeometry('r5-ian-niche-box', () => new THREE.BoxGeometry(1.1, 2.6, 0.25)),
      nicheTrim: assetCache.getGeometry('r5-ian-niche-trim', () => new THREE.BoxGeometry(1.14, 2.64, 0.02)),
      nicheGlass: assetCache.getGeometry('r5-ian-niche-glass', () => new THREE.PlaneGeometry(1.06, 2.56)),
      screenBox: assetCache.getGeometry('r5-ian-screen-box', () => new THREE.BoxGeometry(6.8, 2.8, 0.06)),
      screenTrim: assetCache.getGeometry('r5-ian-screen-trim', () => new THREE.BoxGeometry(6.84, 0.04, 0.02)),
      coveStrip: assetCache.getGeometry('r5-ian-cove-strip', () => new THREE.BoxGeometry(length - 1.0, 0.06, 0.04)),
      // Artefak
      pedelRod: assetCache.getGeometry('r5-ian-pedel-rod', () => new THREE.CylinderGeometry(0.025, 0.03, 1.8, 12)),
      pedelHead: assetCache.getGeometry('r5-ian-pedel-head', () => new THREE.SphereGeometry(0.09, 12, 12)),
      cupUpper: assetCache.getGeometry('r5-ian-cup-up', () => new THREE.CylinderGeometry(0.18, 0.06, 0.5, 12)),
      cupLower: assetCache.getGeometry('r5-ian-cup-low', () => new THREE.CylinderGeometry(0.14, 0.16, 0.2, 12)),
      garudaBody: assetCache.getGeometry('r5-ian-garuda-body', () => new THREE.BoxGeometry(0.35, 0.45, 0.15)),
      garudaPlinth: assetCache.getGeometry('r5-ian-garuda-plinth', () => new THREE.BoxGeometry(0.45, 0.35, 0.2)),
    }
  }, [length])

  return (
    <group position={[wallX, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
      {/* 1. Dinding Utama Royal Navy */}
      <mesh position={[0, 2.9, 0.04]} material={mats.wallNavy} geometry={geos.wallNavy} />

      {/* 2. Tiga Relung Artefak Vertikal Menyala Merah/Coral (Illuminated Niches) */}
      {[-5.4, -3.8, -2.2].map((nx, i) => (
        <group key={i} position={[nx, 2.6, 0.08]}>
          {/* Relung Tembok */}
          <mesh material={mats.nicheInterior} geometry={geos.nicheBox} />
          {/* Bingkai Emas Sekeliling Relung */}
          <mesh position={[0, 0, 0.13]} material={mats.goldTrim} geometry={geos.nicheTrim} />
          {/* Kaca Penutup Relung */}
          <mesh position={[0, 0, 0.12]} material={mats.displayGlass} geometry={geos.nicheGlass} />

          {/* Artefak 3D di Dalam Relung */}
          {i === 0 && (
            <group position={[0, 0, 0]}>
              <mesh material={mats.artifactGold} geometry={geos.pedelRod} />
              <mesh position={[0, 0.95, 0]} material={mats.artifactGold} geometry={geos.pedelHead} />
              <Text position={[0, -1.05, 0.06]} fontSize={isMobile ? 0.055 : 0.065} color={C.ivory} anchorX="center" anchorY="middle" maxWidth={1.0} textAlign="center">
                Tongkat Pedel Kehormatan
              </Text>
            </group>
          )}
          {i === 1 && (
            <group position={[0, -0.1, 0]}>
              <mesh position={[0, 0.35, 0]} material={mats.artifactGold} geometry={geos.cupUpper} />
              <mesh position={[0, 0, 0]} material={mats.artifactGold} geometry={geos.cupLower} />
              <Text position={[0, -0.95, 0.06]} fontSize={isMobile ? 0.055 : 0.065} color={C.ivory} anchorX="center" anchorY="middle" maxWidth={1.0} textAlign="center">
                Trofi Keunggulan Riset
              </Text>
            </group>
          )}
          {i === 2 && (
            <group position={[0, 0.1, 0]}>
              <mesh position={[0, 0.2, 0]} material={mats.artifactGold} geometry={geos.garudaBody} />
              <mesh position={[0, -0.2, 0]} material={mats.goldTrim} geometry={geos.garudaPlinth} />
              <Text position={[0, -1.15, 0.06]} fontSize={isMobile ? 0.055 : 0.065} color={C.ivory} anchorX="center" anchorY="middle" maxWidth={1.0} textAlign="center">
                Lencana Mahaguru Undip
              </Text>
            </group>
          )}
        </group>
      ))}

      {/* 3. Layar Digital Lebar: Pencapaian Prestasi Undip Tingkat Nasional & Dunia */}
      <group position={[2.5, 2.6, 0.1]}>
        <mesh material={mats.screenSurface} geometry={geos.screenBox} />
        <mesh position={[0, 1.42, 0.04]} material={mats.goldTrim} geometry={geos.screenTrim} />
        <mesh position={[0, -1.42, 0.04]} material={mats.goldTrim} geometry={geos.screenTrim} />

        {/* Teks Informasi Pencapaian Prestasi Nasional & Dunia */}
        <group position={[0, 0.94, 0.08]}>
          <Text
            fontSize={isMobile ? 0.135 : 0.175}
            color={C.brightGold}
            anchorX="center"
            anchorY="middle"
            maxWidth={isMobile ? 5.8 : 6.4}
            textAlign="center"
          >
            PENCAPAIAN PRESTASI UNDIP TINGKAT NASIONAL &amp; DUNIA
          </Text>
          <Text
            position={[0, isMobile ? -0.34 : -0.3, 0]}
            fontSize={isMobile ? 0.085 : 0.105}
            color={C.ivory}
            anchorX="center"
            anchorY="middle"
            maxWidth={isMobile ? 5.8 : 6.4}
            textAlign="center"
          >
            Dunia: QS World University Rankings • UI GreenMetric • THE Impact Rankings{'\n'}
            Nasional: PTN-BH • Akreditasi Unggul BAN-PT • Badan Publik Informatif &amp; Riset Unggulan
          </Text>
        </group>

        {/* Koleksi Interaktif PTN-BH */}
        {transformasiPtnBh && (
          <group position={[0, -0.35, 0.06]}>
            <SalonItem
              config={{
                exhibitId: transformasiPtnBh.id,
                z: 0,
                y: 0,
                width: 3.2,
                height: 1.4,
                frameColor: C.gold,
              }}
              exhibit={transformasiPtnBh}
              position={[0, 0, 0]}
              rotationY={0}
              isSelected={selectedHistoryId === transformasiPtnBh.id}
              isHovered={hoveredId === transformasiPtnBh.id}
              isMobile={isMobile}
              onSelect={onSelectHistory}
              onHover={onHover}
            />
          </group>
        )}
      </group>

      {/* 4. Strip Pendar Cove Bawah Dinding Kanan */}
      <mesh position={[0, 0.06, 0.1]} geometry={geos.coveStrip} material={mats.coveLed} />
    </group>
  )
}

/**
 * RotundaInformationTotem: Pilar Totem Informasi Sirkular di Zona Depan
 */
function RotundaInformationTotem({
  position,
  radius = 0.65,
  height = 4.2,
  isMobile = false,
  onHover,
}: {
  position: [number, number, number]
  radius?: number
  height?: number
  isMobile?: boolean
  onHover?: (id: string | null) => void
}) {
  const mats = useMemo(() => {
    return {
      totemColumn: assetCache.getPBRMaterial('shared-plaster-white', 'plaster-white', {
        color: '#fafafa',
        repeat: [2, 4],
        roughness: 0.4,
      }),
      totemPlinth: assetCache.getPBRMaterial('shared-granite-pedestal', 'granite-dark', {
        color: '#f0ede6',
        repeat: [2, 2],
        roughness: 0.6,
      }),
      graphicNavy: assetCache.getMaterial('r5-totem-navy', () => new THREE.MeshStandardMaterial({
        color: '#132c4a',
        roughness: 0.5,
      })),
      goldRing: assetCache.getMaterial('r5-totem-gold', () => new THREE.MeshStandardMaterial({
        color: C.gold,
        roughness: 0.35,
        metalness: 0.85,
      })),
    }
  }, [])

  const geos = useMemo(() => {
    const key = `r5-totem-${radius}-${height}`
    return {
      plinth: assetCache.getGeometry(`${key}-plinth`, () => new THREE.CylinderGeometry(radius * 2.1, radius * 2.2, 0.4, 24)),
      goldRing: assetCache.getGeometry(`${key}-ring`, () => new THREE.CylinderGeometry(radius * 2.12, radius * 2.12, 0.02, 24)),
      column: assetCache.getGeometry(`${key}-column`, () => new THREE.CylinderGeometry(radius, radius, height, 24)),
      graphicPlane: assetCache.getGeometry('r5-totem-graphic-plane', () => new THREE.PlaneGeometry(1.1, 2.2)),
      crown: assetCache.getGeometry(`${key}-crown`, () => new THREE.CylinderGeometry(radius * 1.25, radius * 1.25, 0.08, 24)),
    }
  }, [radius, height])

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.('totem-informasi')
      }}
      onPointerOut={() => onHover?.(null)}
    >
      {/* 1. Undakan Plinth Melingkar di Bawah Pilar */}
      <mesh position={[0, 0.2, 0]} material={mats.totemPlinth} geometry={geos.plinth} />
      <mesh position={[0, 0.41, 0]} material={mats.goldRing} geometry={geos.goldRing} />

      {/* 2. Tiang Kolom Silinder Utama */}
      <mesh position={[0, height / 2 + 0.4, 0]} material={mats.totemColumn} geometry={geos.column} />

      {/* 3. Panel Grafis Biru Membungkus Sisi Depan Pilar */}
      <mesh position={[0, 2.2, radius + 0.01]} geometry={geos.graphicPlane} material={mats.graphicNavy} />

      {/* Tipografi Pada Totem */}
      <group position={[0, 2.5, radius + 0.035]}>
        <Text
          fontSize={isMobile ? 0.065 : 0.075}
          color={C.brightGold}
          anchorX="center"
          anchorY="middle"
          maxWidth={0.88}
          textAlign="center"
        >
          UNIVERSITAS DIPONEGORO
        </Text>
        <Text
          position={[0, -0.16, 0]}
          fontSize={isMobile ? 0.050 : 0.058}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.88}
          textAlign="center"
        >
          UNDIP BERMARTABAT
        </Text>
        <Text
          position={[0, -0.29, 0]}
          fontSize={isMobile ? 0.050 : 0.058}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.88}
          textAlign="center"
        >
          UNDIP BERMANFAAT
        </Text>
        <Text
          position={[0, -0.58, 0]}
          fontSize={isMobile ? 0.038 : 0.044}
          color={C.ivory}
          maxWidth={0.88}
          textAlign="center"
          anchorX="center"
          anchorY="middle"
        >
          "Pusat keunggulan riset, inovasi teknologi, dan pendidikan karakter bangsa."
        </Text>
      </group>

      {/* Ring Mahkota Atas Pilar */}
      <mesh position={[0, height + 0.35, 0]} material={mats.goldRing} geometry={geos.crown} />
    </group>
  )
}

/**
 * MuladiDomeVitrineMiniature: Maket Miniatur Asli 3D Arsitektur Gedung Muladi Dome
 * Memuat model 3D GLB resmi (muladi_dome_draco.glb) di dalam etalase kaca full (museum glass vitrine showcase).
 * Dilengkapi podium marmer & plinth granit, plat kuningan resmi,
 * pencahayaan hangat, serta material PBR detail atap anyaman besek dan fasad louvers.
 */
function MuladiDomeVitrineMiniature({
  position = [0, 0, 0],
  rotationY = 0,
  isSelected = false,
  isHovered = false,
  isMobile = false,
  onSelect,
  onHover,
}: {
  position?: [number, number, number]
  rotationY?: number
  isSelected?: boolean
  isHovered?: boolean
  isMobile?: boolean
  onSelect?: () => void
  onHover?: (id: string | null) => void
}) {
  // Muat model 3D GLB resmi Muladi Dome terkompresi Draco
  const { scene } = useGLTF('/assets/models/muladi_dome_draco.glb', '/draco/')

  // Kumpulan Material PBR Otentik Muladi Dome
  const domeMaterials = useMemo(() => {
    return {
      roofBesekPbr: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.15,
      }),
      roofCrownPbr: new THREE.MeshStandardMaterial({
        color: 0xf5eedc,
        roughness: 0.35,
        metalness: 0.65,
      }),
      louverSilver: new THREE.MeshStandardMaterial({
        color: 0xbed2e6,
        roughness: 0.28,
        metalness: 0.65,
      }),
      architecturalGlass: new THREE.MeshPhysicalMaterial({
        color: 0x182434,
        roughness: 0.08,
        metalness: 0.3,
        transmission: 0.45,
        transparent: true,
        opacity: 0.88,
      }),
      whiteComposite: new THREE.MeshStandardMaterial({
        color: 0xfafcff,
        roughness: 0.38,
        metalness: 0.05,
      }),
      spandrelDark: new THREE.MeshStandardMaterial({
        color: 0x28323e,
        roughness: 0.5,
        metalness: 0.2,
      }),
      signGold: new THREE.MeshStandardMaterial({
        color: 0xffd966,
        emissive: 0xd4af37,
        emissiveIntensity: 0.4,
        roughness: 0.22,
        metalness: 0.88,
      }),
      signWhite: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfff6ea,
        emissiveIntensity: 0.3,
        roughness: 0.25,
        metalness: 0.2,
      }),
      plazaPaving: new THREE.MeshStandardMaterial({
        color: 0xded8ce,
        roughness: 0.75,
        metalness: 0.05,
      }),
    }
  }, [])

  // Clone Scene & Terapkan Material PBR Realistis ke Tiap Mesh Berdasarkan Nama
  const domeModel = useMemo(() => {
    const clone = scene.clone(true)

    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      child.castShadow = true
      child.receiveShadow = true

      const name = child.name.toLowerCase()

      if (name.includes('besek_3d_weave') || name.includes('roof_besek_white')) {
        child.material = domeMaterials.roofBesekPbr
      } else if (name.includes('besek_dome') || name.includes('roof_crown')) {
        child.material = domeMaterials.roofCrownPbr
      } else if (name.includes('louver')) {
        child.material = domeMaterials.louverSilver
      } else if (name.includes('glass') || name.includes('skylight')) {
        child.material = domeMaterials.architecturalGlass
      } else if (
        name.includes('column') ||
        name.includes('rim') ||
        name.includes('overhanging') ||
        name.includes('plinth') ||
        name.includes('ramp')
      ) {
        child.material = domeMaterials.whiteComposite
      } else if (
        name.includes('spandrel') ||
        name.includes('vent') ||
        name.includes('channel') ||
        name.includes('mechanical')
      ) {
        child.material = domeMaterials.spandrelDark
      } else if (name.includes('sign_muladi') || name.includes('text.029') || name.includes('logo')) {
        child.material = domeMaterials.signGold
      } else if (name.includes('universitas') || name.includes('text.030')) {
        child.material = domeMaterials.signWhite
      } else if (name.includes('plaza') || name.includes('apron') || name.includes('forecourt')) {
        child.material = domeMaterials.plazaPaving
      }
    })

    return clone
  }, [scene, domeMaterials])

  // Material Meja Showcase & Vitrine Kaca Museum
  const mats = useMemo(() => {
    return {
      pedestalWhite: assetCache.getPBRMaterial('r5-dome-ped-white', 'plaster-white', {
        color: '#ffffff',
        roughness: 0.35,
      }),
      pedestalBase: assetCache.getPBRMaterial('r5-dome-ped-base', 'granite-dark', {
        color: '#1a1e29',
        roughness: 0.5,
      }),
      goldTrim: assetCache.getPBRMaterial('r5-dome-gold-trim', 'metal-gold', {
        color: '#d4af37',
        roughness: 0.25,
        metalness: 0.9,
      }),
      plaqueBrass: assetCache.getPBRMaterial('r5-dome-plaque', 'metal-gold', {
        color: '#f59e0b',
        roughness: 0.28,
        metalness: 0.88,
      }),
      vitrineGlass: assetCache.getMaterial('r5-vitrine-glass-box', () => new THREE.MeshPhysicalMaterial({
        color: '#f0f9ff',
        transparent: true,
        opacity: 0.25,
        roughness: 0.05,
        transmission: 0.8,
        thickness: 0.05,
        ior: 1.5,
        metalness: 0.05,
      })),
      vitrineFrame: assetCache.getMaterial('r5-vitrine-frame', () => new THREE.MeshStandardMaterial({
        color: isSelected || isHovered ? '#ffd700' : '#b45309',
        emissive: isSelected || isHovered ? '#d4af37' : '#000000',
        emissiveIntensity: isSelected || isHovered ? 0.6 : 0,
        roughness: 0.25,
        metalness: 0.9,
      })),
    }
  }, [isSelected, isHovered])

  // Dimensi Meja & Vitrine Kaca
  const pw = 3.4 // Lebar meja
  const pl = 3.0 // Panjang meja
  const ph = 0.74 // Tinggi meja
  const gw = 3.0 // Lebar kaca
  const gl = 2.6 // Panjang kaca
  const gh = 0.95 // Tinggi kaca

  const geos = useMemo(() => {
    return {
      pedestalBase: assetCache.getGeometry('r5-dome-ped-base-geo', () => new THREE.BoxGeometry(pw + 0.16, 0.08, pl + 0.16)),
      pedestalBody: assetCache.getGeometry('r5-dome-ped-body-geo', () => new THREE.BoxGeometry(pw, ph, pl)),
      pedestalRim: assetCache.getGeometry('r5-dome-ped-rim-geo', () => new THREE.BoxGeometry(pw + 0.06, 0.03, pl + 0.06)),
      plaqueBox: assetCache.getGeometry('r5-dome-plaque-geo', () => new THREE.BoxGeometry(1.65, 0.32, 0.02)),
      vitrineGlassTop: assetCache.getGeometry('r5-vitrine-gtop-geo', () => new THREE.BoxGeometry(gw, 0.02, gl)),
      vitrineGlassSideZ: assetCache.getGeometry('r5-vitrine-gsidez-geo', () => new THREE.BoxGeometry(gw, gh, 0.02)),
      vitrineGlassSideX: assetCache.getGeometry('r5-vitrine-gsidex-geo', () => new THREE.BoxGeometry(0.02, gh, gl - 0.04)),
      vitrineFrameCorner: assetCache.getGeometry('r5-vitrine-fcorner-geo', () => new THREE.BoxGeometry(0.03, gh, 0.03)),
      vitrineFrameRailX: assetCache.getGeometry('r5-vitrine-frailx-geo', () => new THREE.BoxGeometry(gw + 0.04, 0.03, 0.03)),
      vitrineFrameRailZ: assetCache.getGeometry('r5-vitrine-frailz-geo', () => new THREE.BoxGeometry(0.03, 0.03, gl + 0.04)),
    }
  }, [pw, pl, ph, gw, gl, gh])

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.('vitrine-muladi-dome')
      }}
      onPointerOut={() => onHover?.(null)}
    >
      {/* 1. Base Pedestal Putih & Plinth Granit Gelap */}
      <mesh position={[0, 0.04, 0]} material={mats.pedestalBase} geometry={geos.pedestalBase} />
      <mesh position={[0, ph / 2 + 0.04, 0]} material={mats.pedestalWhite} geometry={geos.pedestalBody} />
      <mesh position={[0, ph + 0.04, 0]} material={mats.goldTrim} geometry={geos.pedestalRim} />

      {/* 2. Plat Inskripsi Emas Kuningan di Muka Depan */}
      <group position={[0, ph - 0.22, pl / 2 + 0.025]}>
        <mesh material={mats.plaqueBrass} geometry={geos.plaqueBox} />
        <Text
          position={[0, 0.075, 0.018]}
          fontSize={isMobile ? 0.040 : 0.046}
          color="#0f1928"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.52}
          textAlign="center"
        >
          MAKET ARSITEKTUR GEDUNG MULADI DOME
        </Text>
        <Text
          position={[0, 0.005, 0.018]}
          fontSize={isMobile ? 0.026 : 0.029}
          color="#1e293b"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.52}
          textAlign="center"
        >
          Convention &amp; Expo Hall Terbesar Kampus Undip • Kapasitas 4.500 Orang
        </Text>
        <Text
          position={[0, -0.070, 0.018]}
          fontSize={isMobile ? 0.024 : 0.027}
          color="#b45309"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.52}
          textAlign="center"
        >
          ✦ KLIK ETALASE UNTUK CETAK BIRU &amp; ARSIP SEJARAH ✦
        </Text>
      </group>

      {/* 3. Model 3D GLB Resmi Muladi Dome di Dalam Vitrine */}
      <group position={[0, ph + 0.07, 0]} scale={0.108} rotation={[0, 0, 0]}>
        <primitive object={domeModel} />
      </group>

      {/* Pencahayaan Lembut Pameran Maket */}
      <pointLight position={[0, ph + 1.2, 0]} color="#fff7e6" intensity={3.5} distance={3.8} decay={1.5} />

      {/* 4. Etalase Kaca Penuh (Full Glass Vitrine Box) */}
      <group position={[0, ph + 0.05 + gh / 2, 0]}>
        {/* Atap Kaca */}
        <mesh position={[0, gh / 2, 0]} material={mats.vitrineGlass} geometry={geos.vitrineGlassTop} />

        {/* 4 Dinding Kaca Vertikal */}
        <mesh position={[0, 0, gl / 2]} material={mats.vitrineGlass} geometry={geos.vitrineGlassSideZ} />
        <mesh position={[0, 0, -gl / 2]} material={mats.vitrineGlass} geometry={geos.vitrineGlassSideZ} />
        <mesh position={[-gw / 2, 0, 0]} material={mats.vitrineGlass} geometry={geos.vitrineGlassSideX} />
        <mesh position={[gw / 2, 0, 0]} material={mats.vitrineGlass} geometry={geos.vitrineGlassSideX} />

        {/* 4 Tiang Sudut Perunggu/Emas */}
        <mesh position={[-gw / 2, 0, -gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameCorner} />
        <mesh position={[gw / 2, 0, -gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameCorner} />
        <mesh position={[-gw / 2, 0, gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameCorner} />
        <mesh position={[gw / 2, 0, gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameCorner} />

        {/* Bingkai Profil Atas */}
        <mesh position={[0, gh / 2, gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameRailX} />
        <mesh position={[0, gh / 2, -gl / 2]} material={mats.vitrineFrame} geometry={geos.vitrineFrameRailX} />
        <mesh position={[-gw / 2, gh / 2, 0]} material={mats.vitrineFrame} geometry={geos.vitrineFrameRailZ} />
        <mesh position={[gw / 2, gh / 2, 0]} material={mats.vitrineFrame} geometry={geos.vitrineFrameRailZ} />
      </group>
    </group>
  )
}

/**
 * ModernArchitecturalFinPortal: Portal Bersudut Modern & Baffle Fins di Belakang (Foto 1 & 3)
 */
function ModernArchitecturalFinPortal({
  length,
  halfWidth,
  muladiDome,
  isMobile = false,
  onSelectHistory,
  onHover,
}: {
  length: number
  halfWidth: number
  muladiDome?: HistoryExhibit
  isMobile?: boolean
  onSelectHistory: (exhibit: HistoryExhibit, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}) {
  const zBack = -length / 2

  const mats = useMemo(() => {
    return {
      portalNavy: assetCache.getMaterial('r5-portal-navy', () => new THREE.MeshStandardMaterial({
        color: C.portalNavy,
        roughness: 0.75,
      })),
      finDark: assetCache.getMaterial('r5-fin-dark', () => new THREE.MeshStandardMaterial({
        color: '#0d1824',
        roughness: 0.6,
        metalness: 0.5,
      })),
      mediaScreen: assetCache.getMaterial('r5-media-screen', () => new THREE.MeshStandardMaterial({
        color: '#0b192b',
        emissive: '#13355c',
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })),
      goldTrim: assetCache.getMaterial('r5-portal-gold', () => new THREE.MeshStandardMaterial({
        color: C.gold,
        roughness: 0.35,
        metalness: 0.85,
      })),
      ledStrip: assetCache.getMaterial('r5-portal-led', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#cbe3ff',
        emissiveIntensity: 4.5,
      })),
    }
  }, [])

  const geos = useMemo(() => {
    return {
      backWall: assetCache.getGeometry('r5-mafp-backwall', () => new THREE.PlaneGeometry(halfWidth * 2, 5.8)),
      finBox: assetCache.getGeometry('r5-mafp-finbox', () => new THREE.BoxGeometry(0.14, 5.4, 0.85)),
      finLed: assetCache.getGeometry('r5-mafp-finled', () => new THREE.BoxGeometry(0.02, 5.4, 0.03)),
      portalBeam: assetCache.getGeometry('r5-mafp-beam', () => new THREE.BoxGeometry(7.8, 0.7, 0.4)),
      portalTrim: assetCache.getGeometry('r5-mafp-trim', () => new THREE.BoxGeometry(7.8, 0.04, 0.02)),
      portalPost: assetCache.getGeometry('r5-mafp-post', () => new THREE.BoxGeometry(0.55, 4.8, 0.4)),
      mediaScreen: assetCache.getGeometry('r5-mafp-screen', () => new THREE.BoxGeometry(6.8, 4.0, 0.06)),
    }
  }, [halfWidth])

  return (
    <group position={[0, 0, zBack]}>
      {/* 1. Dinding Belakang Navy Utama */}
      <mesh position={[0, 2.9, 0.02]} material={mats.portalNavy} geometry={geos.backWall} />

      {/* 2. Sayap Baffle Fins Vertikal di Sisi Kiri & Kanan Belakang */}
      {[-6.2, -5.2, -4.2].map((fx, i) => (
        <group key={`l-fin-${i}`} position={[fx, 2.9, 0.45]} rotation={[0, 0.45, 0]}>
          <mesh material={mats.finDark} geometry={geos.finBox} />
          <mesh position={[0.075, 0, 0.42]} material={mats.ledStrip} geometry={geos.finLed} />
        </group>
      ))}
      {[4.2, 5.2, 6.2].map((fx, i) => (
        <group key={`r-fin-${i}`} position={[fx, 2.9, 0.45]} rotation={[0, -0.45, 0]}>
          <mesh material={mats.finDark} geometry={geos.finBox} />
          <mesh position={[-0.075, 0, 0.42]} material={mats.ledStrip} geometry={geos.finLed} />
        </group>
      ))}

      {/* 3. Portal Bersudut Arsitektural (Angled Arch Portal di Tengah) */}
      <group position={[0, 2.9, 0.25]}>
        {/* Balok Portal Atas */}
        <mesh position={[0, 2.4, 0]} material={mats.portalNavy} geometry={geos.portalBeam} />
        <mesh position={[0, 2.02, 0.21]} material={mats.goldTrim} geometry={geos.portalTrim} />

        {/* Tiang Portal Kiri & Kanan */}
        <mesh position={[-3.7, 0, 0]} material={mats.portalNavy} geometry={geos.portalPost} />
        <mesh position={[3.7, 0, 0]} material={mats.portalNavy} geometry={geos.portalPost} />

        {/* Layar Digital Raksasa Muladi Dome di Tengah Portal */}
        <mesh
          position={[0, 0, 0.05]}
          material={mats.mediaScreen}
          geometry={geos.mediaScreen}
          onClick={(e) => {
            e.stopPropagation()
            if (muladiDome) onSelectHistory(muladiDome, e)
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            onHover?.('media-wall-muladi-dome')
          }}
          onPointerOut={() => onHover?.(null)}
        />

        {/* Header Teks Monumental Layar Media */}
        <group position={[0, 1.25, 0.14]}>
          <Text
            fontSize={isMobile ? 0.15 : 0.19}
            color={C.brightGold}
            anchorX="center"
            anchorY="middle"
            maxWidth={isMobile ? 5.8 : 6.4}
            textAlign="center"
          >
            GEDUNG MULADI DOME: MAHEKARYA ARSITEKTUR KAMPUS UNDIP
          </Text>
          <Text
            position={[0, isMobile ? -0.26 : -0.28, 0]}
            fontSize={isMobile ? 0.095 : 0.12}
            color={C.ivory}
            anchorX="center"
            anchorY="middle"
            maxWidth={isMobile ? 5.8 : 6.4}
            textAlign="center"
          >
            Convention &amp; Expo Hall Megah Penunjang Prestasi &amp; Wisuda Akbar
          </Text>
        </group>

        {/* Kutipan & Tombol Interaktif */}
        <group position={[0, -0.4, 0.14]}>
          <Text
            fontSize={isMobile ? 0.095 : 0.115}
            color="#ffffff"
            maxWidth={isMobile ? 5.8 : 6.2}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
          >
            Dinamai untuk menghormati Prof. Dr. Muladi, S.H. (Mantan Rektor Undip &amp; Menteri Kehakiman RI).{'\n'}
            Salah satu gedung serbaguna beratap kubah terbesar dan termodern di Asia Tenggara.
          </Text>
          <Text
            position={[0, isMobile ? -0.65 : -0.72, 0]}
            fontSize={isMobile ? 0.085 : 0.105}
            color={C.brightGold}
            anchorX="center"
            anchorY="middle"
            maxWidth={isMobile ? 5.8 : 6.2}
            textAlign="center"
          >
            ✦ KLIK LAYAR UNTUK DOKUMEN CETAK BIRU MULADI DOME ✦
          </Text>
        </group>
      </group>
    </group>
  )
}

/**
 * GalleryRoom05: Transformasi Total Ruang 05
 * "Institutional Legacy Gallery: Transformasi Institusi dan Masa Depan"
 * Sesuai foto referensi 1, 2, dan 3:
 * - Dinding Kiri: Pita Foto & Etalase Arsip Panoramik Berkelanjutan (Foto 1)
 * - Dinding Kanan: Niche Artefak Menyala Merah/Coral & Layar PTN-BH (Foto 3)
 * - Dinding Belakang: Portal Bersudut Arsitektural, Baffle Fins & Video Wall Muladi Dome (Foto 1 & 3)
 * - Koridor Tengah: Meja Sentuh Digital Interaktif Monolitik (Foto 1) & Bangku Pita Gelombang (Foto 3)
 * - Zona Depan: Pilar Totem Informasi Sirkular Bertingkat (Foto 2)
 * - Plafon: Strip Lampu LED Linier Modern Bersudut
 */
export function GalleryRoom05({
  histories,
  selectedHistoryId,
  hoveredId,
  isMobile = false,
  onSelectHistory,
  onHover,
  onExitRoom,
}: GalleryRoom05Props) {
  const roomW = 15.0
  const roomL = 18.0
  const roomH = 5.8
  const halfW = roomW / 2
  const zFront = roomL / 2
  const zBack = -roomL / 2

  // Ambil 3 data spesifik Ruang 05
  const muladiDome = useMemo(
    () => histories.find((h) => h.id === 'history-muladi-dome'),
    [histories],
  )
  const wisudaPerdana = useMemo(
    () => histories.find((h) => h.id === 'history-wisuda-perdana'),
    [histories],
  )
  const transformasiPtnBh = useMemo(
    () => histories.find((h) => h.id === 'history-transformation'),
    [histories],
  )

  const mats = useMemo(() => {
    return {
      floorTile: assetCache.getPBRMaterial('shared-floor-light', 'marble-light', {
        color: '#f5f0e6',
        repeat: [10, 10],
        roughness: 0.18,
        metalness: 0.08,
        normalScale: 0.35,
      }),
      ceilingLinear: assetCache.getMaterial('r5-ceiling-linear', () => new THREE.MeshStandardMaterial({ color: C.ceilingDark, roughness: 0.9 })),
      ledLinearStrip: assetCache.getMaterial('r5-led-linear', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#e6f1ff',
        emissiveIntensity: 4.8,
      })),
      greigeWall: assetCache.getPBRMaterial('shared-plaster-ivory', 'plaster-white', { color: C.greige, repeat: [4, 4], roughness: 0.85 }),
      benchWhite: assetCache.getPBRMaterial('shared-plaster-white', 'plaster-white', { color: '#f8f8fa', repeat: [2, 2], roughness: 0.35 }),
      benchGlow: assetCache.getMaterial('r5-bench-glow', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#d4e8ff',
        emissiveIntensity: 1.8,
      })),
    }
  }, [])

  const geos = useMemo(() => {
    return {
      floor: assetCache.getGeometry('r5-floor', () => new THREE.PlaneGeometry(roomW, roomL)),
      frontWall: assetCache.getGeometry('r5-front-wall-geo', () => new THREE.PlaneGeometry(roomW, roomH)),
      benchTop: assetCache.getGeometry('r5-bench-top', () => new THREE.BoxGeometry(0.9, 0.12, 5.2)),
      benchLeg: assetCache.getGeometry('r5-bench-leg', () => new THREE.BoxGeometry(0.65, 0.4, 0.18)),
      benchGlow: assetCache.getGeometry('r5-bench-glow-geo', () => new THREE.BoxGeometry(0.7, 0.04, 4.8)),
      ceiling: assetCache.getGeometry('r5-ceiling-geo', () => new THREE.PlaneGeometry(roomW, roomL)),
      linearLed: assetCache.getGeometry('r5-linear-led', () => new THREE.BoxGeometry(0.14, 0.04, roomL - 2.5)),
    }
  }, [roomW, roomL, roomH])

  return (
    <group>
      {/* 1. Lantai Ubin Arsitektur Terang Bersih (*Light Blond Architectural Tile*) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} material={mats.floorTile} geometry={geos.floor} />

      {/* 2. Dinding Depan (Arah Pintu Keluar) */}
      <mesh position={[0, roomH / 2, zFront]} rotation={[0, Math.PI, 0]} material={mats.greigeWall} geometry={geos.frontWall} />

      {/* 3. DINDING KIRI: Pita Foto & Etalase Arsip Panoramik Berkelanjutan (Foto 1) */}
      <PanoramicPhotoRibbon
        length={roomL}
        halfWidth={halfW}
        histories={histories}
        wisudaPerdana={wisudaPerdana}
        selectedHistoryId={selectedHistoryId}
        hoveredId={hoveredId}
        isMobile={isMobile}
        onSelectHistory={onSelectHistory}
        onHover={onHover}
      />

      {/* 4. DINDING KANAN: Relung Vertikal Menyala Merah/Coral & Layar PTN-BH (Foto 3) */}
      <IlluminatedArtifactNiches
        length={roomL}
        halfWidth={halfW}
        transformasiPtnBh={transformasiPtnBh}
        selectedHistoryId={selectedHistoryId}
        hoveredId={hoveredId}
        isMobile={isMobile}
        onSelectHistory={onSelectHistory}
        onHover={onHover}
      />

      {/* 5. DINDING BELAKANG: Portal Arsitektural Bersudut, Baffle Fins & Video Wall Muladi Dome (Foto 1 & 3) */}
      <ModernArchitecturalFinPortal
        length={roomL}
        halfWidth={halfW}
        muladiDome={muladiDome}
        isMobile={isMobile}
        onSelectHistory={onSelectHistory}
        onHover={onHover}
      />

      {/* 6. PILAR TOTEM INFORMASI SIRKULAR DI ZONA DEPAN (Foto 2) */}
      <RotundaInformationTotem
        position={[4.2, 0, 4.6]}
        radius={0.62}
        height={4.2}
        isMobile={isMobile}
        onHover={onHover}
      />

      {/* 7. KORIDOR TENGAH: MINIATUR 3D ARSITEKTUR GEDUNG MULADI DOME DIBINGKAI ETALASE KACA FULL */}
      <MuladiDomeVitrineMiniature
        position={[0, 0, -0.5]}
        rotationY={0}
        isSelected={selectedHistoryId === 'history-muladi-dome'}
        isHovered={hoveredId === 'vitrine-muladi-dome'}
        isMobile={isMobile}
        onSelect={() => {
          if (muladiDome) onSelectHistory(muladiDome)
        }}
        onHover={onHover}
      />

      {/* Sepasang Bangku Galeri Modern di Sisi Kiri & Kanan Meja Maket */}
      <group position={[-3.6, 0, -0.5]}>
        <mesh position={[0, 0.46, 0]} material={mats.benchWhite} geometry={geos.benchTop} />
        {[-1.6, 0, 1.6].map((bz, i) => (
          <mesh key={i} position={[0, 0.2, bz]} material={mats.benchWhite} geometry={geos.benchLeg} />
        ))}
        <mesh position={[0, 0.05, 0]} geometry={geos.benchGlow} material={mats.benchGlow} />
      </group>
      <group position={[3.6, 0, -0.5]}>
        <mesh position={[0, 0.46, 0]} material={mats.benchWhite} geometry={geos.benchTop} />
        {[-1.6, 0, 1.6].map((bz, i) => (
          <mesh key={i} position={[0, 0.2, bz]} material={mats.benchWhite} geometry={geos.benchLeg} />
        ))}
        <mesh position={[0, 0.05, 0]} geometry={geos.benchGlow} material={mats.benchGlow} />
      </group>

      {/* 8. Plafon dengan Jalur Lampu LED Linier Kontemporer Bersudut (Foto 1 & 3) */}
      <mesh position={[0, roomH, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.ceilingLinear} geometry={geos.ceiling} />
      {/* 4 Strip Lampu LED Linier Memanjang Bersudut di Plafon */}
      {[-4.2, -1.4, 1.4, 4.2].map((lx) => (
        <mesh key={lx} position={[lx, roomH - 0.02, 0]} material={mats.ledLinearStrip} geometry={geos.linearLed} />
      ))}

      {/* 9. Pintu Keluar ke Base Zone (Dinding Depan) */}
      <PortalDoor
        id="exit-to-base-zone-05"
        doorNumber="KELUAR"
        title="Kembali ke Aula Utama"
        subtitle="Base Zone 1"
        position={[0, 0, zFront - 0.04]}
        rotationY={Math.PI}
        isHovered={hoveredId === 'exit-to-base-zone-05'}
        onSelect={onExitRoom}
        onHover={onHover}
        variant="exit"
      />

      {/* 10. Tata Cahaya Galeri Terang Netral & Teroptimasi 60 FPS */}
      <ambientLight color="#ffffff" intensity={1.35} />
      <directionalLight position={[0, roomH - 0.5, 2]} color="#eef5ff" intensity={0.65} />
      {!isMobile && (
        <>
          {/* Spotlight Fokus ke Digital Media Wall Muladi Dome */}
          <spotLight
            position={[0, roomH - 0.8, zBack + 4.5]}
            target-position={[0, 2.9, zBack]}
            color="#e8f3ff"
            intensity={14}
            angle={0.68}
            penumbra={0.55}
            decay={1.6}
            distance={14}
          />
          {/* Cahaya Wash Merata Sisi Kiri (Pita Foto) */}
          <pointLight position={[-halfW + 2.5, 3.8, 0]} color="#f2f8ff" intensity={4.5} distance={13} decay={1.6} />
          {/* Cahaya Wash Merata Sisi Kanan (Niche Merah & Layar PTN-BH) */}
          <pointLight position={[halfW - 2.5, 3.8, 0]} color="#fff3ea" intensity={4.5} distance={13} decay={1.6} />
        </>
      )}
    </group>
  )
}
