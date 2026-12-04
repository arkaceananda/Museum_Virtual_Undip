import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HALL, HALL_LENGTH } from './layout'

interface VolumetricFogShaderProps {
  density?: number
  isMobile?: boolean
}

/**
 * VolumetricFogShader — Shader Atmosfer & Kabut Volumetrik Galeri Museum (R3F Custom Shader)
 *
 * Menghasilkan kedalaman visual dramatis melalui:
 * - Exponential vertical height decay (lebih pekat di dekat lantai 0-3.5m, memudar ke plafon tinggi)
 * - Radial atmospheric depth separation (foreground tetap tajam, sudut & lorong jauh tampak megah)
 * - Gradien warna atmosferik (kombinasi navy gelap #0a1322 di bayangan dan amber lembut #dfc99e di area terpapar cahaya)
 * - Zero CPU footprint: seluruh kalkulasi kabut dilakukan murni di GPU fragment shader
 */
export function VolumetricFogShader({ density = 1.0, isMobile = false }: VolumetricFogShaderProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDensity: { value: density * 0.42 },
      uColorShadow: { value: new THREE.Color('#0b1524') },
      uColorScatter: { value: new THREE.Color('#e2cfab') },
      uSunDir: { value: new THREE.Vector3(0.58, 0.75, 0.3).normalize() },
      uHallBounds: { value: new THREE.Vector4(-HALL.halfWidth, HALL.halfWidth, HALL.zBack, HALL.zFront) },
    }),
    [density],
  )

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta * 0.2
    }
  })

  // Slab volume atmosfer yang mencakup aula lantai 1 hingga awal mezzanine
  const fogGeometry = useMemo(() => {
    const geom = new THREE.BoxGeometry(HALL.halfWidth * 2 - 0.4, 6.5, HALL_LENGTH - 0.4, 1, 1, 1)
    return geom
  }, [])

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vViewDir;

        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uDensity;
        uniform vec3 uColorShadow;
        uniform vec3 uColorScatter;
        uniform vec3 uSunDir;

        varying vec3 vWorldPos;
        varying vec3 vViewDir;

        void main() {
          // 1. Exponential Height Decay (Paling terasa di ketinggian 0.2m - 3.0m)
          float heightFactor = clamp(1.0 - (vWorldPos.y / 6.0), 0.0, 1.0);
          float heightDensity = pow(heightFactor, 2.2);

          // 2. Gentle Horizontal Drift
          float drift = sin(vWorldPos.x * 0.12 + uTime * 0.3) * cos(vWorldPos.z * 0.12 + uTime * 0.25) * 0.15 + 0.85;

          // 3. Directional Light Scattering (Mie-like forward scattering)
          // Menghadap arah datang cahaya matahari -> warna lebih hangat keemasan
          float sunDot = max(0.0, dot(-vViewDir, uSunDir));
          float scatterFactor = pow(sunDot, 3.0);
          vec3 fogColor = mix(uColorShadow, uColorScatter, scatterFactor * 0.65 + 0.15);

          // 4. Alpha Calculation (Sangat lembut dan atmosferik agar tidak menghalangi visibilitas)
          float alpha = heightDensity * drift * uDensity * 0.22;
          alpha = clamp(alpha, 0.0, 0.35);

          if (alpha < 0.003) discard;

          gl_FragColor = vec4(fogColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.BackSide, // Render sisi belakang agar tampak volumetrik saat kamera berada di dalam/luar
    })
  }, [uniforms])

  if (isMobile) return null

  return (
    <mesh
      position={[0, 3.25, (HALL.zFront + HALL.zBack) / 2]}
      geometry={fogGeometry}
      material={shaderMaterial}
    />
  )
}
