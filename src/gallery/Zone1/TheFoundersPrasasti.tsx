import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { Founder } from './data/exhibits'
import { assetCache } from './cache'
import { getCleanOfficialUndipLogo } from './textures'

interface TheFoundersPrasastiProps {
  founders: Founder[]
  position: [number, number, number]
  rotationY?: number
  selectedFounderId: string | null
  hoveredId: string | null
  isMobile?: boolean
  onSelectFounder: (founder: Founder, event?: ThreeEvent<MouseEvent>) => void
  onHover: (id: string | null) => void
}

const MEDALLION_NAMES = [
  'MR. SOEDARTO',
  'MR. DAN SULAIMAN',
  'MR. SOESANTO KARTOATMODJO',
  'ACHMAD TJOKROKUSUMO',
  'MR. IMAM BARDJO',
  'MR. GOENAWAN',
  'MR. TAN TJING HAK',
  'MR. KOO SWAN IK',
]

/**
 * Mengonversi kanvas logo UNDIP resmi yang transparan menjadi kanvas relief emas berukir
 * dengan tetap mempertahankan seluruh detail interior (siluet Diponegoro, keris, sayap, teks).
 */
function createGoldEmbossedEmblemCanvas(sourceCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const size = 256
  const out = document.createElement('canvas')
  out.width = size
  out.height = size
  const octx = out.getContext('2d')
  if (!octx) return out

  octx.drawImage(sourceCanvas, 0, 0, size, size)
  const imgData = octx.getImageData(0, 0, size, size)
  const data = imgData.data

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3]
    if (a < 16) continue

    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255

    // Map luminance ke spektrum emas metalik (gelap = perunggu tua, terang = emas berkilau)
    const t = Math.pow(lum, 0.78)
    data[i] = Math.round(118 + t * 135) // R: 118..253
    data[i + 1] = Math.round(84 + t * 144) // G: 84..228
    data[i + 2] = Math.round(18 + t * 116) // B: 18..134
  }

  octx.putImageData(imgData, 0, 0)
  return out
}

/**
 * Menggambar satu bilah sayap bergelombang (S-curve flame/wave) dengan perut bawah melingkar
 * dan ujung luar runcing mencuat ke atas, sesuai foto close-up prasasti asli.
 */
function drawWavyWingSegment(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  length: number,
  thickness: number,
  angleRad: number,
  tipCurl: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angleRad)

  const L = length
  const T = thickness
  const curl = tipCurl

  const grad = ctx.createLinearGradient(-L * 0.45, T * 0.5, L * 0.55, -T * 0.6)
  grad.addColorStop(0, '#9a731c')
  grad.addColorStop(0.28, '#d4af37')
  grad.addColorStop(0.58, '#fae496')
  grad.addColorStop(0.85, '#c79b2b')
  grad.addColorStop(1, '#8c6614')

  ctx.shadowColor = 'rgba(0, 0, 0, 0.72)'
  ctx.shadowBlur = 7
  ctx.shadowOffsetY = 3

  ctx.fillStyle = grad
  ctx.beginPath()
  // Mulai dari ujung luar runcing yang mencuat ke atas-kiri: (-L * 0.52, -T * curl)
  ctx.moveTo(-L * 0.52, -T * curl)
  // Sisi atas bergelombang (turun sedikit lalu naik lembut menuju ekor dalam yang runcing)
  ctx.bezierCurveTo(
    -L * 0.25,
    T * 0.18,
    L * 0.05,
    -T * 0.58,
    L * 0.50,
    -T * 0.08,
  )
  // Ekor dalam yang meruncing / terpahat rapi
  ctx.lineTo(L * 0.42, T * 0.16)
  // Sisi bawah bergelombang: melingkar penuh di bagian perut bawah lalu melengkung naik ke ujung runcing
  ctx.bezierCurveTo(
    L * 0.10,
    T * 0.12,
    -L * 0.06,
    T * 0.92,
    -L * 0.34,
    T * 0.62,
  )
  ctx.bezierCurveTo(
    -L * 0.48,
    T * 0.46,
    -L * 0.54,
    T * 0.05,
    -L * 0.52,
    -T * curl,
  )
  ctx.closePath()
  ctx.fill()

  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0
  ctx.strokeStyle = 'rgba(255, 244, 194, 0.7)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  ctx.restore()
}

/**
 * Menggambar ukiran sayap bergelombang emas di sisi kiri & kanan judul:
 * 7 kepingan S-wave dari bawah besar-melebar semakin ke atas semakin kecil & tegak.
 */
function drawGoldenWingHorn(
  ctx: CanvasRenderingContext2D,
  anchorX: number,
  anchorY: number,
  side: 'left' | 'right',
) {
  ctx.save()
  ctx.translate(anchorX, anchorY)
  if (side === 'right') {
    ctx.scale(-1, 1)
  }

  // 7 segmen bergelombang dari bawah (besar, landai) ke atas (semakin kecil & vertikal)
  const segments = [
    { x: 20, y: 118, length: 138, thickness: 64, angle: -0.44, curl: 0.42 },
    { x: -16, y: 82, length: 132, thickness: 56, angle: -0.26, curl: 0.52 },
    { x: -42, y: 36, length: 122, thickness: 48, angle: -0.02, curl: 0.58 },
    { x: -52, y: -12, length: 108, thickness: 40, angle: 0.28, curl: 0.60 },
    { x: -50, y: -56, length: 92, thickness: 33, angle: 0.56, curl: 0.58 },
    { x: -42, y: -96, length: 74, thickness: 26, angle: 0.84, curl: 0.54 },
    { x: -30, y: -130, length: 56, thickness: 19, angle: 1.08, curl: 0.50 },
  ]

  segments.forEach((seg) => {
    drawWavyWingSegment(ctx, seg.x, seg.y, seg.length, seg.thickness, seg.angle, seg.curl)
  })

  ctx.restore()
}

/**
 * Menggambar teks melengkung di sepanjang busur lingkaran bawah medali emas.
 */
function drawCurvedBottomText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
) {
  ctx.save()
  ctx.font = 'bold 27px "Times New Roman", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const chars = text.split('')
  const totalSpread = Math.PI * 0.72
  const step = totalSpread / Math.max(1, chars.length - 1)
  const startAngle = Math.PI / 2 + totalSpread / 2

  chars.forEach((ch, idx) => {
    const angle = startAngle - idx * step
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle - Math.PI / 2)

    ctx.fillStyle = '#3d2a07'
    ctx.fillText(ch, 1.5, 1.5)
    ctx.fillStyle = '#fbe38e'
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  })
  ctx.restore()
}

function createBlackCoralSlabTexture(goldEmblem: HTMLCanvasElement | null): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1176
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D

  // 1. Background Black-Coral Granite
  const bgGrad = ctx.createLinearGradient(0, 0, 2048, 1176)
  bgGrad.addColorStop(0, '#181c22')
  bgGrad.addColorStop(0.5, '#20252d')
  bgGrad.addColorStop(1, '#15191f')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, 2048, 1176)

  // Subtle black-coral granite mineral grain
  for (let i = 0; i < 4200; i++) {
    const x = (i * 197 + (i % 13) * 37) % 2048
    const y = (i * 263 + (i % 17) * 29) % 1176
    const alpha = (i % 5) * 0.012 + 0.015
    ctx.fillStyle = i % 3 === 0 ? `rgba(210, 220, 235, ${alpha})` : `rgba(12, 14, 18, ${alpha * 2})`
    ctx.fillRect(x, y, 2, 2)
  }

  // Subtle vertical stone seam line in center
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(1024, 0)
  ctx.lineTo(1024, 1176)
  ctx.stroke()

  // Thin outer gold inlay border
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)'
  ctx.lineWidth = 4
  ctx.strokeRect(26, 26, 1996, 1124)

  // 2. Top Center Logo UNDIP Emas (Digambar langsung di permukaan + bingkai emas 3D di sekelilingnya)
  if (goldEmblem) {
    ctx.save()
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 4
    ctx.drawImage(goldEmblem, 1024 - 68, 48, 136, 136)
    ctx.restore()
  }

  // 3. Title: THE FOUNDERS OF DIPONEGORO UNIVERSITY
  ctx.textAlign = 'center'
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)'
  ctx.shadowBlur = 8
  ctx.shadowOffsetY = 4

  const titleGrad = ctx.createLinearGradient(580, 200, 1470, 340)
  titleGrad.addColorStop(0, '#f4d97c')
  titleGrad.addColorStop(0.5, '#d4af37')
  titleGrad.addColorStop(1, '#fbe698')
  ctx.fillStyle = titleGrad

  ctx.font = 'bold 54px "Times New Roman", Georgia, serif'
  ctx.fillText('THE FOUNDERS OF', 1024, 246)
  ctx.font = 'bold 62px "Times New Roman", Georgia, serif'
  ctx.fillText('DIPONEGORO UNIVERSITY', 1024, 318)

  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // 4. Sayap / Tanduk Emas di Sisi Kiri & Kanan Judul
  drawGoldenWingHorn(ctx, 430, 290, 'left')
  drawGoldenWingHorn(ctx, 1618, 290, 'right')

  // 5. Bottom Quote: UNDIP FOR ALL + "We found this university..."
  // Baris 2 kepingan berada di sekitar y=732 (tepi bawah ~824px), diberi gap ~32px ke teks bawah
  ctx.textAlign = 'center'
  ctx.fillStyle = '#e6c25b'
  ctx.font = 'bold 34px "Trebuchet MS", sans-serif'
  ctx.fillText('UNDIP FOR ALL', 1024, 882)

  ctx.fillStyle = '#d8b454'
  ctx.font = 'italic 31px Georgia, serif'
  ctx.fillText('"We found this university', 1024, 932)
  ctx.fillText('to provide higher education', 1024, 974)
  ctx.fillText('for the whole nations"', 1024, 1016)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function createMedallionFaceTexture(
  name: string,
  goldEmblem: HTMLCanvasElement | null,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D

  // Brushed Gold Metallic Coin Base
  const baseGrad = ctx.createRadialGradient(210, 190, 20, 256, 256, 256)
  baseGrad.addColorStop(0, '#f9e496')
  baseGrad.addColorStop(0.55, '#d4af37')
  baseGrad.addColorStop(0.88, '#a47c20')
  baseGrad.addColorStop(1, '#7a5912')
  ctx.fillStyle = baseGrad
  ctx.fillRect(0, 0, 512, 512)

  // Subtle concentric brushed-brass sheen
  ctx.strokeStyle = 'rgba(255, 245, 200, 0.14)'
  ctx.lineWidth = 1.5
  for (let r = 24; r < 250; r += 8) {
    ctx.beginPath()
    ctx.arc(256, 256, r, 0, Math.PI * 2)
    ctx.stroke()
  }

  // Concentric Circle Borders (Garis Lingkaran di Dalamnya)
  ctx.strokeStyle = '#5c4009'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.arc(256, 256, 236, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#fbe8a4'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(256, 256, 224, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#6c4b0c'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.arc(256, 256, 174, 0, Math.PI * 2)
  ctx.stroke()

  // Engraved Gold UNDIP Logo above the name
  if (goldEmblem) {
    ctx.save()
    ctx.shadowColor = 'rgba(60, 38, 4, 0.65)'
    ctx.shadowBlur = 4
    ctx.shadowOffsetY = 2
    ctx.drawImage(goldEmblem, 256 - 38, 100, 76, 76)
    ctx.restore()
  }

  // Center Ribbon Banner for Founder Name
  ctx.save()
  ctx.fillStyle = '#b98f28'
  ctx.strokeStyle = '#573c08'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(46, 224)
  ctx.lineTo(466, 224)
  ctx.lineTo(448, 256)
  ctx.lineTo(466, 288)
  ctx.lineTo(46, 288)
  ctx.lineTo(64, 256)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()

  // Founder Name inside Ribbon
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const fontSize = name.length > 20 ? 20 : name.length > 16 ? 23 : 27
  ctx.font = `bold ${fontSize}px "Times New Roman", Georgia, serif`
  ctx.fillStyle = '#3b2605'
  ctx.fillText(name, 257, 258)
  ctx.fillStyle = '#fff0b3'
  ctx.fillText(name, 256, 256)

  // Curved Text along bottom circle: DIPONEGORO UNIVERSITY
  drawCurvedBottomText(ctx, 'DIPONEGORO UNIVERSITY', 256, 256, 200)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Prasasti Monumental "THE FOUNDERS OF DIPONEGORO UNIVERSITY" (8 Tokoh Pendiri)
 * Menggunakan latar Black-Coral Granite & Aksen Gold Emas sesuai referensi asli di UNDIP.
 */
export function TheFoundersPrasasti({
  founders,
  position,
  rotationY = 0,
  selectedFounderId,
  hoveredId,
  isMobile = false,
  onSelectFounder,
  onHover,
}: TheFoundersPrasastiProps) {
  const [goldEmblem, setGoldEmblem] = useState<HTMLCanvasElement | null>(null)

  useEffect(() => {
    let active = true
    getCleanOfficialUndipLogo((cleanCanvas) => {
      if (active) {
        setGoldEmblem(createGoldEmbossedEmblemCanvas(cleanCanvas))
      }
    })
    return () => {
      active = false
    }
  }, [])

  const slabTexture = useMemo(() => createBlackCoralSlabTexture(goldEmblem), [goldEmblem])
  const medallionTextures = useMemo(
    () => MEDALLION_NAMES.map((name) => createMedallionFaceTexture(name, goldEmblem)),
    [goldEmblem],
  )
  const topEmblemTexture = useMemo(() => {
    if (!goldEmblem) return null
    const tex = new THREE.CanvasTexture(goldEmblem)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [goldEmblem])

  const mats = useMemo(() => {
    return {
      blackCoralFrame: assetCache.getMaterial(
        'prasasti-black-coral-frame',
        () =>
          new THREE.MeshStandardMaterial({
            color: '#181c22',
            roughness: 0.42,
            metalness: 0.14,
          }),
      ),
      goldMetal: assetCache.getMaterial(
        'prasasti-gold-metal',
        () =>
          new THREE.MeshStandardMaterial({
            color: '#d4af37',
            roughness: 0.24,
            metalness: 0.88,
          }),
      ),
      goldHover: assetCache.getMaterial(
        'prasasti-gold-hover',
        () =>
          new THREE.MeshStandardMaterial({
            color: '#ffe17d',
            emissive: '#d4af37',
            emissiveIntensity: 0.38,
            roughness: 0.2,
            metalness: 0.9,
          }),
      ),
    }
  }, [])

  // Proporsi diperbesar seiring tingginya Ruang 1 (7.2m) agar memiliki banyak ruang vertikal
  const slabW = 9.4
  const slabH = 5.4

  // 8 kepingan emas: 2 baris x 4 kolom di tengah prasasti
  const colPositions = [-2.22, -0.74, 0.74, 2.22]
  const rowPositions = [0.34, -0.66]

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 1. Pedestal Dasar Black-Coral & Lis Emas */}
      <mesh position={[0, 0.25, 0.08]} material={mats.blackCoralFrame} receiveShadow={!isMobile}>
        <boxGeometry args={[slabW + 0.6, 0.5, 0.48]} />
      </mesh>
      <mesh position={[0, 0.52, 0.08]} material={mats.goldMetal}>
        <boxGeometry args={[slabW + 0.66, 0.045, 0.52]} />
      </mesh>

      {/* 2. Bingkai Luar Prasasti & Lempengan Granit Black-Coral */}
      <group position={[0, 3.35, 0]}>
        <mesh material={mats.goldMetal} castShadow={!isMobile}>
          <boxGeometry args={[slabW + 0.18, slabH + 0.18, 0.14]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} material={mats.blackCoralFrame} receiveShadow={!isMobile}>
          <boxGeometry args={[slabW, slabH, 0.14]} />
        </mesh>

        {/* Permukaan Prasasti Resolusi Tinggi */}
        <mesh position={[0, 0, 0.095]}>
          <planeGeometry args={[slabW - 0.04, slabH - 0.04]} />
          <meshStandardMaterial
            map={slabTexture}
            roughness={0.34}
            metalness={0.18}
          />
        </mesh>

        {/* 3. Logo UNDIP Bentuk Emas Timbul di Puncak Tengah */}
        <group position={[0, 2.16, 0.115]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.goldMetal}>
            <cylinderGeometry args={[0.31, 0.33, 0.03, 36]} />
          </mesh>
          {topEmblemTexture && (
            <mesh position={[0, 0, 0.018]}>
              <planeGeometry args={[0.58, 0.58]} />
              <meshStandardMaterial
                map={topEmblemTexture}
                transparent
                roughness={0.28}
                metalness={0.65}
              />
            </mesh>
          )}
        </group>

        {/* 4. 8 Kepingan Emas Interaktif (2 Baris x 4 Kolom) */}
        {MEDALLION_NAMES.map((_label, idx) => {
          const row = Math.floor(idx / 4)
          const col = idx % 4
          const mx = colPositions[col]
          const my = rowPositions[row]
          const founder = founders[idx] ?? founders[0]
          const fId = founder?.id ?? `founder-${idx}`
          const isSel = selectedFounderId === fId
          const isHov = hoveredId === fId

          return (
            <group
              key={fId}
              position={[mx, my, 0.12]}
              onPointerOver={(e) => {
                e.stopPropagation()
                onHover(fId)
              }}
              onPointerOut={(e) => {
                e.stopPropagation()
                onHover(null)
              }}
              onClick={(e) => {
                e.stopPropagation()
                if (founder) onSelectFounder(founder, e)
              }}
            >
              {/* Badan Koin/Kepingan Emas 3D */}
              <mesh
                rotation={[Math.PI / 2, 0, 0]}
                material={isSel || isHov ? mats.goldHover : mats.goldMetal}
                castShadow={!isMobile}
              >
                <cylinderGeometry args={[0.41, 0.42, 0.045, 36]} />
              </mesh>
              {/* Wajah Medali dengan Garis Lingkaran, Logo UNDIP Ukir Emas, Nama, & Diponegoro University */}
              <mesh position={[0, 0, 0.025]}>
                <circleGeometry args={[0.395, 36]} />
                <meshStandardMaterial
                  map={medallionTextures[idx]}
                  roughness={0.28}
                  metalness={0.62}
                  emissive={isSel || isHov ? '#b3871c' : '#000000'}
                  emissiveIntensity={isSel || isHov ? 0.25 : 0}
                />
              </mesh>
            </group>
          )
        })}
      </group>
    </group>
  )
}
