import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { assetCache } from './cache'

interface ChandelierDef {
  pos: [number, number, number]
  scale: number
}

const CHANDELIER_DEFS: ChandelierDef[] = [
  { pos: [0, 11.2, 0], scale: 1.25 },
  { pos: [0, 11.2, -6.0], scale: 1.1 },
  { pos: [0, 11.2, 8.0], scale: 1.1 },
]

/**
 * AtriumChandeliers — 3 Chandelier Kristal Bertingkat di Sumbu Tengah Aula Atrium.
 * Dioptimalkan dengan InstancedMesh & assetCache:
 * - 96 lilin, 96 api lilin, dan 96 kristal digabungkan menjadi 3 InstancedMesh (3 Draw Calls).
 * - Geometri dan material dicache secara tersentralisasi di assetCache.
 * - Point light dinamis dikonsolidasikan menjadi 1 lampu sentral hangat.
 */
export function AtriumChandeliers({ isMobile }: { isMobile?: boolean }) {
  const mats = useMemo(() => {
    return {
      brass: assetCache.getMaterial('chan-brass', () => new THREE.MeshStandardMaterial({
        color: '#d4af37',
        roughness: 0.25,
        metalness: 0.88,
      })),
      crystal: assetCache.getMaterial('chan-crystal-opt', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      })),
      candleBody: assetCache.getMaterial('chan-candle-body', () => new THREE.MeshStandardMaterial({
        color: '#fcf8f0',
        roughness: 0.45,
      })),
      candleFlame: assetCache.getMaterial('chan-flame', () => new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#fff2ce',
        emissiveIntensity: 4.5,
        roughness: 0.1,
      })),
    }
  }, [])

  // Geometri terbagi (Shared Geometries) dari assetCache
  const geoms = useMemo(() => ({
    chain: assetCache.getGeometry('chan-geom-chain', () => new THREE.CylinderGeometry(0.015, 0.015, 3.1, 6)),
    crown: assetCache.getGeometry('chan-geom-crown', () => new THREE.SphereGeometry(0.25, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2)),
    torus1: assetCache.getGeometry('chan-geom-torus1', () => new THREE.TorusGeometry(0.5, 0.025, 6, 16)),
    torus2: assetCache.getGeometry('chan-geom-torus2', () => new THREE.TorusGeometry(0.9, 0.03, 6, 20)),
    torus3: assetCache.getGeometry('chan-geom-torus3', () => new THREE.TorusGeometry(1.35, 0.035, 6, 24)),
    candle: assetCache.getGeometry('chan-geom-candle', () => new THREE.CylinderGeometry(0.02, 0.02, 0.12, 6)),
    flame: assetCache.getGeometry('chan-geom-flame', () => new THREE.SphereGeometry(0.025, 6, 6)),
    crystal: assetCache.getGeometry('chan-geom-crystal', () => new THREE.ConeGeometry(0.04, 0.28, 5)),
    bowl: assetCache.getGeometry('chan-geom-bowl', () => new THREE.SphereGeometry(0.18, 10, 8)),
    pendant: assetCache.getGeometry('chan-geom-pendant', () => new THREE.OctahedronGeometry(0.14, 0)),
  }), [])

  // Total instances = 3 chandelier * (6 + 10 + 16) = 96 instances
  const totalInstances = 3 * (6 + 10 + 16)

  const candleInstRef = useRef<THREE.InstancedMesh>(null)
  const flameInstRef = useRef<THREE.InstancedMesh>(null)
  const crystalInstRef = useRef<THREE.InstancedMesh>(null)

  const instanceMatrices = useMemo(() => {
    const dummy = new THREE.Object3D()
    const candleMats: THREE.Matrix4[] = []
    const flameMats: THREE.Matrix4[] = []
    const crystalMats: THREE.Matrix4[] = []

    CHANDELIER_DEFS.forEach((ch) => {
      const [px, py, pz] = ch.pos
      const s = ch.scale

      const tiers = [
        { count: 6, radius: 0.5, yOff: 0.1, candleY: 0.08, flameY: 0.16, crystalY: -0.15, crystalScale: 0.8 },
        { count: 10, radius: 0.9, yOff: -0.35, candleY: 0.08, flameY: 0.16, crystalY: -0.18, crystalScale: 0.95 },
        { count: 16, radius: 1.35, yOff: -0.85, candleY: 0.08, flameY: 0.18, crystalY: -0.22, crystalScale: 1.1 },
      ]

      tiers.forEach((t) => {
        for (let i = 0; i < t.count; i++) {
          const ang = (i / t.count) * Math.PI * 2
          const cx = px + Math.cos(ang) * t.radius * s
          const cz = pz + Math.sin(ang) * t.radius * s
          const baseY = py + t.yOff * s

          // 1. Candle Matrix
          dummy.position.set(cx, baseY + t.candleY * s, cz)
          dummy.rotation.set(0, 0, 0)
          dummy.scale.set(s, s, s)
          dummy.updateMatrix()
          candleMats.push(dummy.matrix.clone())

          // 2. Flame Matrix
          dummy.position.set(cx, baseY + t.flameY * s, cz)
          dummy.rotation.set(0, 0, 0)
          dummy.scale.set(s, s, s)
          dummy.updateMatrix()
          flameMats.push(dummy.matrix.clone())

          // 3. Crystal Matrix
          dummy.position.set(cx, baseY + t.crystalY * s, cz)
          dummy.rotation.set(0, 0, 0)
          dummy.scale.set(s * t.crystalScale, s * t.crystalScale, s * t.crystalScale)
          dummy.updateMatrix()
          crystalMats.push(dummy.matrix.clone())
        }
      })
    })

    return { candleMats, flameMats, crystalMats }
  }, [])

  useEffect(() => {
    if (candleInstRef.current && flameInstRef.current && crystalInstRef.current) {
      instanceMatrices.candleMats.forEach((mat, i) => {
        candleInstRef.current!.setMatrixAt(i, mat)
      })
      instanceMatrices.flameMats.forEach((mat, i) => {
        flameInstRef.current!.setMatrixAt(i, mat)
      })
      instanceMatrices.crystalMats.forEach((mat, i) => {
        crystalInstRef.current!.setMatrixAt(i, mat)
      })

      candleInstRef.current.instanceMatrix.needsUpdate = true
      flameInstRef.current.instanceMatrix.needsUpdate = true
      crystalInstRef.current.instanceMatrix.needsUpdate = true
    }
  }, [instanceMatrices])

  return (
    <group>
      {/* 1. Rangka Utama Chandelier (Kuningan, Rantai, Torus & Mangkuk Kristal) */}
      {CHANDELIER_DEFS.map((ch, idx) => {
        const s = ch.scale
        return (
          <group key={`ch-frame-${idx}`} position={ch.pos} scale={[s, s, s]}>
            <mesh position={[0, 1.55, 0]} geometry={geoms.chain} material={mats.brass} />
            <mesh position={[0, 0.4, 0]} geometry={geoms.crown} material={mats.brass} />
            <mesh position={[0, 0.1, 0]} geometry={geoms.torus1} material={mats.brass} />
            <mesh position={[0, -0.35, 0]} geometry={geoms.torus2} material={mats.brass} />
            <mesh position={[0, -0.85, 0]} geometry={geoms.torus3} material={mats.brass} />
            <mesh position={[0, -1.2, 0]} geometry={geoms.bowl} material={mats.crystal} />
            <mesh position={[0, -1.45, 0]} geometry={geoms.pendant} material={mats.crystal} />
          </group>
        )
      })}

      {/* 2. Seluruh Lilin Chandelier (1 Instanced Draw Call) */}
      <instancedMesh
        ref={candleInstRef}
        args={[geoms.candle, mats.candleBody, totalInstances]}
        frustumCulled={false}
      />

      {/* 3. Seluruh Api Lilin Chandelier (1 Instanced Draw Call) */}
      <instancedMesh
        ref={flameInstRef}
        args={[geoms.flame, mats.candleFlame, totalInstances]}
        frustumCulled={false}
      />

      {/* 4. Seluruh Untaian Kristal Chandelier (1 Instanced Draw Call) */}
      <instancedMesh
        ref={crystalInstRef}
        args={[geoms.crystal, mats.crystal, totalInstances]}
        frustumCulled={false}
      />

      {/* 5. Satu Cahaya Sentral Warm Amber Chandelier Teroptimasi */}
      {!isMobile && (
        <pointLight
          position={[0, 10.0, -1.0]}
          color="#fff2ce"
          intensity={6.0}
          distance={24}
          decay={1.8}
        />
      )}
    </group>
  )
}
