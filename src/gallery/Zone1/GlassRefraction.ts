import * as THREE from 'three'
import { assetCache } from './cache'

/**
 * createPhysicalRefractiveGlassMaterial
 * Mengembalikan material kaca fisik (PBR MeshPhysicalMaterial) dengan parameter
 * transmisi cahaya, ketebalan volumetrik, dan indeks bias (IOR) 1.52 (Crown Glass).
 * Menghasilkan pembiasan optik nyata terhadap objek dan HDRI di balik kaca.
 */
export function createPhysicalRefractiveGlassMaterial(
  id: string,
  options: {
    transmission?: number
    roughness?: number
    ior?: number
    thickness?: number
    tint?: string
  } = {},
): THREE.MeshPhysicalMaterial {
  const {
    transmission = 0.95,
    roughness = 0.04,
    ior = 1.52, // Indeks bias kaca arsitektural (Crown Glass)
    thickness = 0.45,
    tint = '#eef7fc',
  } = options

  return assetCache.getMaterial(`glass-refract-${id}`, () => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(tint),
      transmission,
      roughness,
      ior,
      thickness,
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#ffffff'),
      attenuationColor: new THREE.Color(tint),
      attenuationDistance: 2.2,
      transparent: true,
      depthWrite: false,
      envMapIntensity: 1.3,
    })
  }) as THREE.MeshPhysicalMaterial
}

/**
 * createChromaticRefractionShaderMaterial
 * Custom GLSL Shader Material yang mensimulasikan pembiasan optik dengan
 * sedikit dispersi spektrum warna (chromatic aberration) pada sudut grazing/tepi kaca.
 */
export function createChromaticRefractionShaderMaterial(
  id: string,
  options: {
    ior?: number
    dispersion?: number
    tint?: string
  } = {},
): THREE.ShaderMaterial {
  const {
    ior = 1.52,
    dispersion = 0.02,
    tint = '#f0f8ff',
  } = options

  return assetCache.getMaterial(`glass-chromatic-${id}`, () => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uIor: { value: ior },
        uDispersion: { value: dispersion },
        uTint: { value: new THREE.Color(tint) },
        uFresnelPower: { value: 2.8 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uIor;
        uniform float uDispersion;
        uniform vec3 uTint;
        uniform float uFresnelPower;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          // 1. Fresnel Reflection vs Refraction Ratio
          float cosTheta = clamp(dot(vViewDir, vNormal), 0.0, 1.0);
          float fresnel = pow(1.0 - cosTheta, uFresnelPower);

          // 2. Chromatic Dispersion Color Fringing di Tepi Kaca
          vec3 rColor = vec3(1.0, 0.94, 0.92);
          vec3 gColor = vec3(0.95, 1.0, 0.96);
          vec3 bColor = vec3(0.92, 0.96, 1.0);

          vec3 refractedColor = uTint * mix(vec3(0.95), mix(rColor, bColor, fresnel), uDispersion * 10.0);

          // Kilau pantulan specular tepi (Fresnel rim highlight)
          vec3 finalColor = mix(refractedColor, vec3(1.0), fresnel * 0.7);
          float alpha = mix(0.18, 0.65, fresnel);

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  }) as THREE.ShaderMaterial
}
