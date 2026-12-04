import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { HALL, MEZZANINE_HEIGHT, MEZZANINE_Z_BRIDGE, MEZZANINE_Z_BACK } from './layout'
import { assetCache } from './cache'
import { createPhysicalRefractiveGlassMaterial } from './GlassRefraction'

/**
 * AtriumGrandStaircase — Tangga Imperial Melengkung (S-Curve Flush Landing) & Mezzanine Lantai 2
 * Dioptimalkan dengan BufferGeometryUtils.mergeGeometries, InstancedMesh & assetCache:
 * - 42 blok anak tangga solid digabung menjadi 1 BufferGeometry (1 Draw Call, di-cache di GPU).
 * - 42 gold trim, 84 panel kaca tempered, 44 tiang baluster, dan 84 handrail dijadikan InstancedMesh.
 * - Draw calls terpangkas dari ~336 menjadi ~6 draw calls.
 */
export function AtriumGrandStaircase() {
  const mats = useMemo(() => {
    return {
      marbleFloor: assetCache.getPBRMaterial('shared-floor-light', 'marble-light', {
        color: '#f8f5ee',
        repeat: [12, 12],
        roughness: 0.16,
        metalness: 0.08,
        normalScale: 0.35,
      }),
      marbleStepSide: assetCache.getPBRMaterial('shared-stone-accent', 'marble-accent', {
        color: '#eae3d5',
        repeat: [4, 4],
        roughness: 0.28,
        metalness: 0.08,
      }),
      goldTrim: assetCache.getMaterial('atr-gold-trim', () => new THREE.MeshStandardMaterial({
        color: '#c9a25b',
        roughness: 0.25,
        metalness: 0.88,
      })),
      brushedMetal: assetCache.getMaterial('atr-brushed-stainless', () => new THREE.MeshStandardMaterial({
        color: '#d4d8dd',
        roughness: 0.22,
        metalness: 0.9,
      })),
      temperedGlass: createPhysicalRefractiveGlassMaterial('stair-glass', {
        transmission: 0.95,
        roughness: 0.04,
        ior: 1.52,
        thickness: 0.35,
        tint: '#e8f4fa',
      }),
      underSoffit: assetCache.getMaterial('atr-under-soffit', () => new THREE.MeshStandardMaterial({
        color: '#dfd7c8',
        roughness: 0.45,
      })),
      columnMarble: assetCache.getPBRMaterial('shared-column-marble', 'marble-light', {
        color: '#ede6d8',
        repeat: [2, 6],
        roughness: 0.25,
      }),
    }
  }, [])

  const stepsCount = 21
  const mezzanineDepth = Math.abs(MEZZANINE_Z_BACK - MEZZANINE_Z_BRIDGE) // 7.8m
  const mezzanineTopY = MEZZANINE_HEIGHT + 0.14 // 4.94m
  const stairWidth = 3.2
  const treadDepth = 0.68

  // Geometri terbagi (Shared Geometries) dari assetCache
  const geoms = useMemo(() => ({
    goldTrimStep: assetCache.getGeometry('atr-geom-gold-trim-step', () => new THREE.BoxGeometry(stairWidth + 0.04, 0.03, 0.025)),
    balusterPost: assetCache.getGeometry('atr-geom-baluster-post', () => new THREE.CylinderGeometry(0.025, 0.025, 1.1, 8)),
    glassStepPanel: assetCache.getGeometry('atr-geom-glass-step-panel', () => new THREE.BoxGeometry(0.02, 0.95, 0.72)),
    handrailStep: assetCache.getGeometry('atr-geom-handrail-step', () => new THREE.BoxGeometry(0.06, 0.04, 0.76)),
    mallPost: assetCache.getGeometry('atr-geom-mall-post', () => new THREE.BoxGeometry(0.045, 1.12, 0.065)),
    mallPostBase: assetCache.getGeometry('atr-geom-mall-post-base', () => new THREE.BoxGeometry(0.08, 0.08, 0.1)),
    colBridgeShaft: assetCache.getGeometry('atr-geom-col-bridge-shaft', () => new THREE.CylinderGeometry(0.38, 0.42, MEZZANINE_HEIGHT - 0.28, 16)),
    colBridgeBase: assetCache.getGeometry('atr-geom-col-bridge-base', () => new THREE.BoxGeometry(1.0, 0.36, 1.0)),
    colBridgeCap: assetCache.getGeometry('atr-geom-col-bridge-cap', () => new THREE.BoxGeometry(0.95, 0.32, 0.95)),
  }), [stairWidth])

  // Perhitungan tapak anak tangga melengkung
  const leftSteps = useMemo(() => {
    const list = []
    for (let i = 0; i < stepsCount; i++) {
      const t = i / (stepsCount - 1)
      const s = 0.5 - 0.5 * Math.cos(t * Math.PI)
      const topY = ((i + 1) / stepsCount) * mezzanineTopY
      const cx = -6.5 - 6.5 * s
      const cz = -6.5 - 7.16 * t
      const dxDt = 6.5 * 0.5 * Math.PI * Math.sin(t * Math.PI)
      const rotY = Math.atan2(dxDt, 7.16) * 0.65
      list.push({ topY, cx, cz, rotY, t, idx: i, side: -1 })
    }
    return list
  }, [mezzanineTopY, stepsCount])

  const rightSteps = useMemo(() => {
    const list = []
    for (let i = 0; i < stepsCount; i++) {
      const t = i / (stepsCount - 1)
      const s = 0.5 - 0.5 * Math.cos(t * Math.PI)
      const topY = ((i + 1) / stepsCount) * mezzanineTopY
      const cx = 6.5 + 6.5 * s
      const cz = -6.5 - 7.16 * t
      const dxDt = 6.5 * 0.5 * Math.PI * Math.sin(t * Math.PI)
      const rotY = -Math.atan2(dxDt, 7.16) * 0.65
      list.push({ topY, cx, cz, rotY, t, idx: i, side: 1 })
    }
    return list
  }, [mezzanineTopY, stepsCount])

  const allSteps = useMemo(() => [...leftSteps, ...rightSteps], [leftSteps, rightSteps])

  // Gabungkan seluruh 42 blok padat anak tangga menjadi 1 BufferGeometry statis di assetCache
  const mergedStairsGeometry = useMemo(() => {
    return assetCache.getGeometry('atr-merged-solid-stairs', () => {
      const parts: THREE.BufferGeometry[] = []
      const matrix = new THREE.Matrix4()
      const pos = new THREE.Vector3()
      const rot = new THREE.Euler()
      const scale = new THREE.Vector3(1, 1, 1)

      allSteps.forEach((step) => {
        const blockHeight = step.topY
        const box = new THREE.BoxGeometry(stairWidth, blockHeight, treadDepth)
        rot.set(0, step.rotY, 0)
        pos.set(step.cx, blockHeight / 2, step.cz)
        matrix.compose(pos, new THREE.Quaternion().setFromEuler(rot), scale)
        box.applyMatrix4(matrix)
        parts.push(box)
      })

      const merged = mergeGeometries(parts, false)
      parts.forEach((g) => g.dispose())
      return merged
    })
  }, [allSteps, stairWidth, treadDepth])

  // Refs untuk instanced meshes
  const goldTrimInstRef = useRef<THREE.InstancedMesh>(null)
  const glassInstRef = useRef<THREE.InstancedMesh>(null)
  const balusterInstRef = useRef<THREE.InstancedMesh>(null)
  const handrailInstRef = useRef<THREE.InstancedMesh>(null)
  const mallPostInstRef = useRef<THREE.InstancedMesh>(null)
  const mallPostBaseInstRef = useRef<THREE.InstancedMesh>(null)

  // Prekomputasi matriks transformasi untuk setiap komponen tangga
  const instanceData = useMemo(() => {
    const dummy = new THREE.Object3D()
    const goldTrimMats: THREE.Matrix4[] = []
    const glassMats: THREE.Matrix4[] = []
    const balusterMats: THREE.Matrix4[] = []
    const handrailMats: THREE.Matrix4[] = []

    allSteps.forEach((step) => {
      const blockHeight = step.topY
      const stepParent = new THREE.Object3D()
      stepParent.position.set(step.cx, blockHeight / 2, step.cz)
      stepParent.rotation.set(0, step.rotY, 0)
      stepParent.updateMatrix()

      // 1. Gold Trim di tepi depan tapak
      dummy.position.set(0, blockHeight / 2 - 0.015, treadDepth / 2)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      goldTrimMats.push(stepParent.matrix.clone().multiply(dummy.matrix))

      // 2. Balusters, Glass, Handrail untuk kedua sisi (inner & outer)
      const sides = [stairWidth / 2 - 0.1, -stairWidth / 2 + 0.1]
      sides.forEach((sideX) => {
        // Glass Panel
        dummy.position.set(sideX, blockHeight / 2 + 0.52, 0)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        glassMats.push(stepParent.matrix.clone().multiply(dummy.matrix))

        // Handrail
        dummy.position.set(sideX, blockHeight / 2 + 1.08, 0)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        handrailMats.push(stepParent.matrix.clone().multiply(dummy.matrix))

        // Baluster (tiap 2 step)
        if (step.idx % 2 === 0) {
          dummy.position.set(sideX, blockHeight / 2 + 0.55, 0)
          dummy.rotation.set(0, 0, 0)
          dummy.scale.set(1, 1, 1)
          dummy.updateMatrix()
          balusterMats.push(stepParent.matrix.clone().multiply(dummy.matrix))
        }
      })
    })

    // 3. Mall Railing Posts di Dek Lantai 2
    const mallPostMats: THREE.Matrix4[] = []
    const mallPostBaseMats: THREE.Matrix4[] = []

    // Center Railing (17 posts)
    for (let i = 0; i < 17; i++) {
      const px = -11.2 + i * 1.4
      dummy.position.set(px, mezzanineTopY + 0.58, MEZZANINE_Z_BRIDGE)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      mallPostMats.push(dummy.matrix.clone())

      dummy.position.set(px, mezzanineTopY + 0.08, MEZZANINE_Z_BRIDGE)
      dummy.updateMatrix()
      mallPostBaseMats.push(dummy.matrix.clone())
    }

    // Left Wing (3 posts)
    ;[-1.5, 0, 1.5].forEach((offset) => {
      dummy.position.set(-16.3 + offset, mezzanineTopY + 0.58, MEZZANINE_Z_BRIDGE)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      mallPostMats.push(dummy.matrix.clone())
    })

    // Right Wing (3 posts)
    ;[-1.5, 0, 1.5].forEach((offset) => {
      dummy.position.set(16.3 + offset, mezzanineTopY + 0.58, MEZZANINE_Z_BRIDGE)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      mallPostMats.push(dummy.matrix.clone())
    })

    return {
      goldTrimMats,
      glassMats,
      balusterMats,
      handrailMats,
      mallPostMats,
      mallPostBaseMats,
    }
  }, [allSteps, mezzanineTopY, stairWidth, treadDepth])

  useEffect(() => {
    if (goldTrimInstRef.current) {
      instanceData.goldTrimMats.forEach((m, i) => goldTrimInstRef.current!.setMatrixAt(i, m))
      goldTrimInstRef.current.instanceMatrix.needsUpdate = true
    }
    if (glassInstRef.current) {
      instanceData.glassMats.forEach((m, i) => glassInstRef.current!.setMatrixAt(i, m))
      glassInstRef.current.instanceMatrix.needsUpdate = true
    }
    if (balusterInstRef.current) {
      instanceData.balusterMats.forEach((m, i) => balusterInstRef.current!.setMatrixAt(i, m))
      balusterInstRef.current.instanceMatrix.needsUpdate = true
    }
    if (handrailInstRef.current) {
      instanceData.handrailMats.forEach((m, i) => handrailInstRef.current!.setMatrixAt(i, m))
      handrailInstRef.current.instanceMatrix.needsUpdate = true
    }
    if (mallPostInstRef.current) {
      instanceData.mallPostMats.forEach((m, i) => mallPostInstRef.current!.setMatrixAt(i, m))
      mallPostInstRef.current.instanceMatrix.needsUpdate = true
    }
    if (mallPostBaseInstRef.current) {
      instanceData.mallPostBaseMats.forEach((m, i) => mallPostBaseInstRef.current!.setMatrixAt(i, m))
      mallPostBaseInstRef.current.instanceMatrix.needsUpdate = true
    }
  }, [instanceData])

  return (
    <group>
      {/* ========================================================
          1. LANTAI MEZZANINE LANTAI 2 (Z = -14.0 s/d -21.8)
          ======================================================== */}
      <group position={[0, MEZZANINE_HEIGHT, (MEZZANINE_Z_BRIDGE + MEZZANINE_Z_BACK) / 2]}>
        <mesh position={[0, 0, 0]} receiveShadow material={mats.marbleFloor}>
          <boxGeometry args={[HALL.halfWidth * 2 - 0.2, 0.28, mezzanineDepth]} />
        </mesh>
        <mesh position={[0, -0.2, 0]} material={mats.underSoffit}>
          <boxGeometry args={[HALL.halfWidth * 2 - 0.3, 0.12, mezzanineDepth - 0.1]} />
        </mesh>
        <mesh position={[0, 0.08, mezzanineDepth / 2]} material={mats.goldTrim}>
          <boxGeometry args={[HALL.halfWidth * 2, 0.14, 0.08]} />
        </mesh>
      </group>

      {/* ========================================================
          2. PILAR PENOPANG MEZZANINE DI BAWAH
          ======================================================== */}
      {[-11.0, -4.0, 4.0, 11.0].map((colX, idx) => (
        <group key={`col-bridge-${idx}`} position={[colX, MEZZANINE_HEIGHT / 2, MEZZANINE_Z_BRIDGE]}>
          <mesh material={mats.columnMarble} geometry={geoms.colBridgeShaft} />
          <mesh position={[0, -MEZZANINE_HEIGHT / 2 + 0.18, 0]} material={mats.marbleStepSide} geometry={geoms.colBridgeBase} />
          <mesh position={[0, MEZZANINE_HEIGHT / 2 - 0.18, 0]} material={mats.goldTrim} geometry={geoms.colBridgeCap} />
        </group>
      ))}

      {/* ========================================================
          3. SELURUH BLOK ANAK TANGGA SOLID (1 MERGED DRAW CALL)
          ======================================================== */}
      <mesh
        geometry={mergedStairsGeometry}
        material={mats.marbleFloor}
        receiveShadow
        castShadow
      />

      {/* ========================================================
          4. INSTANCED MESH TANGGA (TRIM, KACA, BALUSTER, HANDRAIL)
          ======================================================== */}
      {/* Gold Trim Tepi Anak Tangga (42 instances -> 1 Draw Call) */}
      <instancedMesh
        ref={goldTrimInstRef}
        args={[geoms.goldTrimStep, mats.goldTrim, instanceData.goldTrimMats.length]}
        frustumCulled={false}
      />

      {/* Panel Kaca Tempered Tangga (84 instances -> 1 Draw Call) */}
      <instancedMesh
        ref={glassInstRef}
        args={[geoms.glassStepPanel, mats.temperedGlass, instanceData.glassMats.length]}
        frustumCulled={false}
      />

      {/* Tiang Baluster Tangga (44 instances -> 1 Draw Call) */}
      <instancedMesh
        ref={balusterInstRef}
        args={[geoms.balusterPost, mats.brushedMetal, instanceData.balusterMats.length]}
        frustumCulled={false}
      />

      {/* Handrail Tangga (84 instances -> 1 Draw Call) */}
      <instancedMesh
        ref={handrailInstRef}
        args={[geoms.handrailStep, mats.brushedMetal, instanceData.handrailMats.length]}
        frustumCulled={false}
      />

      {/* ========================================================
          5. PEMBATAS KACA TEMPERED STANDAR MALL (LANTAI 2)
          ======================================================== */}
      {/* 5A. Rel Kaca Tengah Depan */}
      <group position={[0, mezzanineTopY, MEZZANINE_Z_BRIDGE]}>
        <mesh position={[0, 0.05, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[22.6, 0.1, 0.08]} />
        </mesh>
        <mesh position={[0, 0.6, 0]} material={mats.temperedGlass}>
          <boxGeometry args={[22.56, 1.04, 0.028]} />
        </mesh>
        <mesh position={[0, 1.14, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[22.7, 0.055, 0.08]} />
        </mesh>
        <mesh position={[0, 1.17, 0]} material={mats.goldTrim}>
          <boxGeometry args={[22.7, 0.012, 0.05]} />
        </mesh>
      </group>

      {/* 5B. Rel Kaca Sayap Kiri */}
      <group position={[-16.3, mezzanineTopY, MEZZANINE_Z_BRIDGE]}>
        <mesh position={[0, 0.05, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[3.2, 0.1, 0.08]} />
        </mesh>
        <mesh position={[0, 0.6, 0]} material={mats.temperedGlass}>
          <boxGeometry args={[3.16, 1.04, 0.028]} />
        </mesh>
        <mesh position={[0, 1.14, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[3.25, 0.055, 0.08]} />
        </mesh>
      </group>

      {/* 5C. Rel Kaca Sayap Kanan */}
      <group position={[16.3, mezzanineTopY, MEZZANINE_Z_BRIDGE]}>
        <mesh position={[0, 0.05, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[3.2, 0.1, 0.08]} />
        </mesh>
        <mesh position={[0, 0.6, 0]} material={mats.temperedGlass}>
          <boxGeometry args={[3.16, 1.04, 0.028]} />
        </mesh>
        <mesh position={[0, 1.14, 0]} material={mats.brushedMetal}>
          <boxGeometry args={[3.25, 0.055, 0.08]} />
        </mesh>
      </group>

      {/* Instanced Tiang Mall Railing Lantai 2 (23 tiang -> 1 Draw Call) */}
      <instancedMesh
        ref={mallPostInstRef}
        args={[geoms.mallPost, mats.brushedMetal, instanceData.mallPostMats.length]}
        frustumCulled={false}
      />
      {/* Base Tiang Mall Railing Lantai 2 (17 base -> 1 Draw Call) */}
      <instancedMesh
        ref={mallPostBaseInstRef}
        args={[geoms.mallPostBase, mats.goldTrim, instanceData.mallPostBaseMats.length]}
        frustumCulled={false}
      />
    </group>
  )
}
