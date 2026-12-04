import { useMemo } from 'react'
import * as THREE from 'three'
import { createProceduralRoughnessMap, QUALITY } from '../graphics'

interface DirectoryBoardProps {
  position: [number, number, number]
  rotationY?: number
  isNear: boolean
}

function createDirectoryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1280
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D

  // 1. Deep Royal Navy museum background
  ctx.fillStyle = '#0e1828'
  ctx.fillRect(0, 0, 1024, 1280)

  // 2. Double Architectural Gold Trim
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 8
  ctx.strokeRect(28, 28, 968, 1224)
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)'
  ctx.lineWidth = 2
  ctx.strokeRect(42, 42, 940, 1196)

  // 3. Header Section
  ctx.textAlign = 'center'
  ctx.fillStyle = '#d4af37'
  ctx.font = 'bold 28px sans-serif'
  ctx.fillText('DIREKTORI & PANDUAN DENAH PAMERAN', 512, 105)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 44px Georgia, serif'
  ctx.fillText('MUSEUM VIRTUAL UNDIP', 512, 165)

  ctx.fillStyle = '#dcd4c5'
  ctx.font = 'italic 22px Georgia, serif'
  ctx.fillText('Denah Tata Letak Aula Utama (Base Zone 1)', 512, 210)

  // Divider Line
  ctx.fillStyle = '#d4af37'
  ctx.fillRect(100, 238, 824, 3)

  // 4. Illustrated Floor Plan Graphic Box
  const mapX = 100
  const mapY = 265
  const mapW = 824
  const mapH = 510

  ctx.fillStyle = '#08101a'
  ctx.fillRect(mapX, mapY, mapW, mapH)
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 2
  ctx.strokeRect(mapX, mapY, mapW, mapH)

  // Grid background subtle
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)'
  ctx.lineWidth = 1
  for (let gx = mapX + 40; gx < mapX + mapW; gx += 40) {
    ctx.beginPath()
    ctx.moveTo(gx, mapY)
    ctx.lineTo(gx, mapY + mapH)
    ctx.stroke()
  }
  for (let gy = mapY + 40; gy < mapY + mapH; gy += 40) {
    ctx.beginPath()
    ctx.moveTo(mapX, gy)
    ctx.lineTo(mapX + mapW, gy)
    ctx.stroke()
  }

  // Back Wall & Mezzanine Bridge at Top
  ctx.fillStyle = 'rgba(212, 175, 55, 0.18)'
  ctx.fillRect(mapX + 220, mapY + 25, 384, 85)
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 2
  ctx.strokeRect(mapX + 220, mapY + 25, 384, 85)
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 16px sans-serif'
  ctx.fillText('MEZZANINE LANTAI 2 & TANGGA KEMBAR', mapX + 412, mapY + 58)
  ctx.fillStyle = '#d4af37'
  ctx.font = '13px sans-serif'
  ctx.fillText('Akses ke Ruang 05 & Papan Nama Undip', mapX + 412, mapY + 84)

  // Central Statue Box
  ctx.fillStyle = '#1c2838'
  ctx.fillRect(mapX + 352, mapY + 160, 120, 68)
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 2
  ctx.strokeRect(mapX + 352, mapY + 160, 120, 68)
  ctx.fillStyle = '#d4af37'
  ctx.font = 'bold 15px sans-serif'
  ctx.fillText('PATUNG', mapX + 412, mapY + 188)
  ctx.fillStyle = '#ffffff'
  ctx.font = '13px sans-serif'
  ctx.fillText('DIPONEGORO', mapX + 412, mapY + 210)

  // Central Floor Medallion Circle
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(mapX + 412, mapY + 310, 48, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = 'rgba(212, 175, 55, 0.12)'
  ctx.fill()
  ctx.fillStyle = '#d4af37'
  ctx.font = 'bold 13px sans-serif'
  ctx.fillText('MEDALLION', mapX + 412, mapY + 315)

  // Visitor Spawn Point ("ANDA DI SINI")
  ctx.fillStyle = '#22c55e'
  ctx.beginPath()
  ctx.arc(mapX + 412, mapY + 445, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 14px sans-serif'
  ctx.fillText('▲ ANDA DI SINI (Pintu Masuk Utama)', mapX + 412, mapY + 480)

  // LEFT WALL DOORS (SISI KIRI - LANTAI 1)
  const leftDoors = [
    { num: 'PINTU 02', title: 'Patriotisme Diponegoro', sub: 'Penegerian 1960–1961', y: mapY + 140 },
    { num: 'PINTU 01', title: 'Undip For All', sub: 'The Founders 1956', y: mapY + 300 },
  ]
  leftDoors.forEach((d) => {
    ctx.fillStyle = '#182638'
    ctx.fillRect(mapX + 20, d.y, 185, 95)
    ctx.strokeStyle = '#d4af37'
    ctx.lineWidth = 2
    ctx.strokeRect(mapX + 20, d.y, 185, 95)
    ctx.fillStyle = '#d4af37'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText(d.num, mapX + 112, d.y + 30)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText(d.title, mapX + 112, d.y + 55)
    ctx.fillStyle = '#c5ccd6'
    ctx.font = '12px sans-serif'
    ctx.fillText(d.sub, mapX + 112, d.y + 78)
  })

  // RIGHT WALL DOORS (SISI KANAN - LANTAI 1 & MEZZANINE)
  const rightDoors = [
    { num: 'PINTU 05 (Lt. 2)', title: 'Makin Jaya', sub: 'Milestone & Prestasi', y: mapY + 30 },
    { num: 'PINTU 04', title: 'Widya Puraya', sub: 'Maket Ikonik Undip', y: mapY + 160 },
    { num: 'PINTU 03', title: 'Dharma Rektorat', sub: 'Rektor & Masa Jabatan', y: mapY + 300 },
  ]
  rightDoors.forEach((d) => {
    ctx.fillStyle = '#182638'
    ctx.fillRect(mapX + mapW - 205, d.y, 185, 95)
    ctx.strokeStyle = '#d4af37'
    ctx.lineWidth = 2
    ctx.strokeRect(mapX + mapW - 205, d.y, 185, 95)
    ctx.fillStyle = '#d4af37'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText(d.num, mapX + mapW - 112, d.y + 30)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText(d.title, mapX + mapW - 112, d.y + 55)
    ctx.fillStyle = '#c5ccd6'
    ctx.font = '12px sans-serif'
    ctx.fillText(d.sub, mapX + mapW - 112, d.y + 78)
  })

  // 5. Detailed Room Directory List (Bawah Denah)
  ctx.textAlign = 'left'
  ctx.fillStyle = '#d4af37'
  ctx.font = 'bold 26px Georgia, serif'
  ctx.fillText('Daftar Ruangan Galeri Pameran:', 100, 835)

  const directoryList = [
    { tag: '01', name: 'Ruang Prakarsa — Undip For All', loc: 'Dinding Kiri • Depan', desc: 'Prasasti The Founders (8 Pendiri) & Akta Yayasan 1956.' },
    { tag: '02', name: 'Ruang Patriotisme Diponegoro', loc: 'Dinding Kiri • Belakang', desc: 'Nilai Jujur, Berani, Adil & Penegerian Universitas Diponegoro.' },
    { tag: '03', name: 'Ruang Dharma Kepemimpinan', loc: 'Dinding Kanan • Depan', desc: 'Jejak kepemimpinan para Rektor Undip beserta masa bakti.' },
    { tag: '04', name: 'Ruang Widya Puraya', loc: 'Dinding Kanan • Belakang', desc: 'Maket ikonik Undip & transformasi kampus Pleburan–Tembalang.' },
    { tag: '05', name: 'Ruang Pernah Jaya, Tetap Jaya, Makin Jaya', loc: 'Balkon Mezzanine Lt. 2', desc: 'Milestone, Muladi Dome, & Prestasi Nasional hingga Dunia.' },
  ]

  directoryList.forEach((item, idx) => {
    const iy = 875 + idx * 62
    // Number badge
    ctx.fillStyle = '#d4af37'
    ctx.fillRect(100, iy - 20, 36, 26)
    ctx.fillStyle = '#08101a'
    ctx.font = 'bold 15px sans-serif'
    ctx.fillText(item.tag, 108, iy - 2)

    // Room title
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 18px sans-serif'
    ctx.fillText(item.name, 150, iy - 2)

    // Location badge
    ctx.fillStyle = '#d4af37'
    ctx.font = '14px sans-serif'
    ctx.fillText(`[ ${item.loc} ]`, 640, iy - 2)

    // Description
    ctx.fillStyle = '#9ea8b5'
    ctx.font = '14px sans-serif'
    ctx.fillText(item.desc, 150, iy + 22)
  })

  // 6. Bottom Instruction Callout
  ctx.fillStyle = 'rgba(212, 175, 55, 0.12)'
  ctx.fillRect(100, 1180, 824, 60)
  ctx.strokeStyle = '#d4af37'
  ctx.lineWidth = 1.5
  ctx.strokeRect(100, 1180, 824, 60)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 18px sans-serif'
  ctx.fillText('✦ Dekati pintu ruangan galeri dan klik pintu untuk menjelajahi pameran ✦', 512, 1218)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/**
 * 3D Standing Directory Board (Papan Petunjuk Arah)
 * Triggers the "Mau kemana??" navigation tab popup when the visitor walks close to it.
 */
export function DirectoryBoard({
  position,
  rotationY = 0,
  isNear,
}: DirectoryBoardProps) {
  const texture = useMemo(() => createDirectoryTexture(), [])

  const materials = useMemo(() => {
    const boardRough = createProceduralRoughnessMap(0.45, 0.18)
    return {
      heritageWood: new THREE.MeshStandardMaterial({
        color: '#392D25',
        roughness: 0.5,
        metalness: 0.1,
      }),
      goldTrim: new THREE.MeshStandardMaterial({
        color: isNear ? '#C6A870' : '#B2935D',
        emissive: isNear ? '#B2935D' : '#000000',
        emissiveIntensity: isNear ? 0.22 : 0,
        roughness: 0.36,
        metalness: 0.78,
        roughnessMap: QUALITY.current.physicalMaterials ? boardRough : null,
      }),
      navyBacking: new THREE.MeshStandardMaterial({
        color: '#23364F',
        roughness: 0.5,
      }),
      lampWarm: new THREE.MeshStandardMaterial({
        color: '#fffaf2',
        emissive: '#fff6e8',
        emissiveIntensity: 1.8,
      }),
    }
  }, [isNear])

  const bw = 1.4 // board width
  const bh = 1.7 // board height

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 1. Base Stand Plinth (Heritage Brown & Gold) */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.1, 0.7]} />
        <primitive object={materials.heritageWood} attach="material" />
      </mesh>
      <mesh position={[0, 0.105, 0]}>
        <boxGeometry args={[1.06, 0.02, 0.66]} />
        <primitive object={materials.goldTrim} attach="material" />
      </mesh>

      {/* 2. Dual Supporting Posts */}
      {[-0.32, 0.32].map((px, pi) => (
        <mesh key={pi} position={[px, 0.68, 0]} castShadow>
          <boxGeometry args={[0.07, 1.15, 0.07]} />
          <primitive object={materials.heritageWood} attach="material" />
        </mesh>
      ))}

      {/* 3. Angled Display Board Enclosure */}
      <group position={[0, 1.48, 0.06]} rotation={[-0.22, 0, 0]}>
        {/* Rear enclosure */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[bw + 0.08, bh + 0.08, 0.08]} />
          <primitive object={materials.heritageWood} attach="material" />
        </mesh>

        {/* Gold Border Rim */}
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[bw + 0.02, bh + 0.02, 0.03]} />
          <primitive object={materials.goldTrim} attach="material" />
        </mesh>

        {/* Printed Directory Canvas */}
        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[bw - 0.04, bh - 0.04]} />
          <meshStandardMaterial map={texture} roughness={0.6} />
        </mesh>

        {/* Overhead Spot Sconce on Board */}
        <group position={[0, bh / 2 + 0.18, 0.12]}>
          <mesh rotation={[0.5, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.22, 12]} />
            <primitive object={materials.goldTrim} attach="material" />
          </mesh>
          <mesh position={[0, -0.06, 0.08]} rotation={[-0.8, 0, 0]}>
            <boxGeometry args={[0.34, 0.06, 0.1]} />
            <primitive object={materials.heritageWood} attach="material" />
          </mesh>
          <mesh position={[0, -0.08, 0.08]} rotation={[-0.8, 0, 0]}>
            <planeGeometry args={[0.3, 0.06]} />
            <primitive object={materials.lampWarm} attach="material" />
          </mesh>
        </group>
      </group>

      {/* Proximity Halo Glow on floor when visitor is near */}
      {isNear && (
        <mesh position={[0, 0.015, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 0.96, 32]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  )
}
