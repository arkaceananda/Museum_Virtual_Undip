import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GodRaysShaderProps {
  /** Jumlah berkas cahaya matahari (default: 4 berkas dari jendela atas) */
  intensity?: number
  isMobile?: boolean
}

/**
 * GodRaysShader — Berkas Cahaya Matahari Volumetrik Menembus Jendela (R3F Custom Shader)
 *
 * Menggunakan GLSL ShaderMaterial dengan:
 * - Falloff lateral halus (smoothstep) tanpa tepi poligon tajam
 * - Gradien vertikal alami (terang di sumber jendela, memudar lembut ke lantai)
 * - Turbulensi atmosferik prosedural dua lapis (simulasi aliran udara & debu mikroskopis)
 * - View-angle grazing attenuation (mencegah clipping tajam saat kamera mendekat)
 * - Additive blending murni dengan zero depth-write untuk performa tinggi 60 FPS
 */
export function GodRaysShader({ intensity = 1.0, isMobile = false }: GodRaysShaderProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  // Shader uniforms
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#fff0d0') },
      uIntensity: { value: intensity },
      uNoiseScale: { value: 0.12 },
    }),
    [intensity],
  )

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta * 0.45
    }
  })

  // Geometri berkas cahaya: 4 shaft trapezoid memanjang dari jendela atas (Y ~12.5) menuju lantai atrium (Y ~0)
  const beamConfigs = useMemo(
    () => [
      { startPos: [13.8, 12.2, -10.0] as [number, number, number], rotY: 0.1, length: 18.0, widthTop: 2.2, widthBottom: 4.8 },
      { startPos: [13.8, 12.2, -4.0] as [number, number, number], rotY: 0.05, length: 18.5, widthTop: 2.4, widthBottom: 5.2 },
      { startPos: [13.8, 12.2, 2.5] as [number, number, number], rotY: -0.05, length: 18.0, widthTop: 2.2, widthBottom: 4.8 },
      { startPos: [13.8, 12.2, 8.5] as [number, number, number], rotY: -0.1, length: 17.5, widthTop: 2.0, widthBottom: 4.5 },
    ],
    [],
  )

  const beamGeometries = useMemo(() => {
    return beamConfigs.map((cfg) => {
      // Buat silinder atau plane trapezoid 3D
      const geom = new THREE.CylinderGeometry(
        cfg.widthTop * 0.5,
        cfg.widthBottom * 0.5,
        cfg.length,
        isMobile ? 12 : 20,
        1,
        true,
      )
      // Geser pivot ke puncak sumber cahaya jendela
      geom.translate(0, -cfg.length / 2, 0)
      return geom
    })
  }, [beamConfigs, isMobile])

  const customShaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uNoiseScale;

        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          // 1. Vertical Gradient: Terang di puncak (jendela), memudar lembut ke arah lantai
          float vGrad = pow(1.0 - vUv.y, 1.4);

          // 2. Lateral Soft Falloff (Silinder/Cone rim soften)
          // Menggunakan sudut pandang normal terhadap pandangan mata (fresnel lembut)
          float rim = abs(dot(vViewDir, vNormal));
          float beamRim = smoothstep(0.0, 0.45, rim);

          // 3. Dual-layer Animated Atmospheric Turbulence
          float noise1 = sin(vWorldPos.y * 0.7 - uTime * 0.8 + vWorldPos.z * 0.5) * 0.5 + 0.5;
          float noise2 = cos(vWorldPos.y * 1.3 + uTime * 0.6 + vWorldPos.x * 0.6) * 0.5 + 0.5;
          float turbulence = mix(0.78, 1.22, (noise1 + noise2) * 0.5);

          // 4. Perhitungan Alpha akhir
          float alpha = vGrad * beamRim * turbulence * uIntensity * 0.38;

          // Lembutkan agar tidak ada artefak clipping
          if (alpha < 0.005) discard;

          // Warna cahaya matahari hangat keemasan
          vec3 finalColor = uColor * (1.0 + vGrad * 0.4);

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
  }, [uniforms])

  return (
    <group name="museum-god-rays-group">
      {beamConfigs.map((cfg, idx) => (
        <mesh
          key={`godray-beam-${idx}`}
          position={cfg.startPos}
          // Kemiringan sinar matahari diagonal ~52 derajat dari dinding kanan atas ke lantai kiri tengah
          rotation={[0.15, cfg.rotY, 0.86]}
          geometry={beamGeometries[idx]}
          material={customShaderMaterial}
        />
      ))}
    </group>
  )
}
