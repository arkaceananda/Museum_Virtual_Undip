import * as THREE from 'three'
import { QUALITY } from '../graphics/MaterialLibrary'

const LOW_PBR_FALLBACK_COLORS: Record<PBRTextureType, string> = {
  'marble-light': '#efe8dc',
  'marble-accent': '#d8cdbb',
  'marble-undip': '#d8cdbb',
  'wood-dark': '#4a382b',
  'wood-light': '#6b4f35',
  'metal-gold': '#b89438',
  'coffee-table': '#5a4231',
  'plaster-white': '#e9e1d3',
  'granite-dark': '#444444',
  'fabric-velvet': '#1d3557',
}

/**
 * Museum Virtual Undip - Master Memory Cache
 * Prevents redundant object/texture/geometry re-renders and GPU re-allocations.
 * Caches all canvas textures, external PBR maps, shared geometries, and materials in memory.
 */

export type PBRTextureType =
  | 'marble-light'
  | 'marble-accent'
  | 'marble-undip'
  | 'wood-dark'
  | 'wood-light'
  | 'metal-gold'
  | 'coffee-table'
  | 'plaster-white'
  | 'granite-dark'
  | 'fabric-velvet'

export interface PBRMaterialOptions {
  color?: string | number
  repeat?: [number, number]
  roughness?: number
  metalness?: number
  normalScale?: number
}

class AssetCache {
  private textures = new Map<string, THREE.CanvasTexture>()
  private externalTextures = new Map<string, THREE.Texture>()
  private geometries = new Map<string, THREE.BufferGeometry>()
  private materials = new Map<string, THREE.Material>()

  // Antrean loader bertahap (maks 3 unduhan paralel) agar tidak terjadi N+1 load sekaligus
  private loadQueue: Array<{
    url: string
    isColor: boolean
    repeat?: [number, number]
    onLoaded?: (tex: THREE.Texture) => void
  }> = []
  private activeLoads = 0
  private readonly maxConcurrentLoads = 3
  private loader = new THREE.TextureLoader()

  /**
   * Get or create a cached CanvasTexture.
   * Ensures canvas drawing and GPU texture upload happen strictly once.
   */
  getTexture(key: string, factory: () => THREE.CanvasTexture): THREE.CanvasTexture {
    let tex = this.textures.get(key)
    if (!tex) {
      tex = factory()
      this.textures.set(key, tex)
    }
    return tex
  }

  private pumpQueue() {
    while (this.activeLoads < this.maxConcurrentLoads && this.loadQueue.length > 0) {
      const item = this.loadQueue.shift()!
      const cacheKey = item.repeat ? `${item.url}_rep_${item.repeat[0]}_${item.repeat[1]}` : item.url
      const cached = this.externalTextures.get(cacheKey)
      if (cached) {
        item.onLoaded?.(cached)
        continue
      }

      this.activeLoads++
      this.loader.load(
        item.url,
        (tex) => {
          tex.colorSpace = item.isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
          tex.anisotropy = Math.min(8, this.loader.manager ? 8 : 4)
          if (item.repeat) {
            tex.wrapS = THREE.RepeatWrapping
            tex.wrapT = THREE.RepeatWrapping
            tex.repeat.set(item.repeat[0], item.repeat[1])
          }
          tex.generateMipmaps = true
          tex.minFilter = THREE.LinearMipmapLinearFilter
          tex.needsUpdate = true

          this.externalTextures.set(cacheKey, tex)
          item.onLoaded?.(tex)
          this.activeLoads--
          this.pumpQueue()
        },
        undefined,
        () => {
          this.activeLoads--
          this.pumpQueue()
        },
      )
    }
  }

  /**
   * Asynchronously load and cache external image textures with bounded concurrency.
   * Prevents loading dozens of high-res textures simultaneously on mount.
   */
  loadExternalTexture(
    url: string,
    onLoaded?: (tex: THREE.Texture) => void,
    isColor = true,
    repeat?: [number, number],
  ): THREE.Texture | null {
    const cacheKey = repeat ? `${url}_rep_${repeat[0]}_${repeat[1]}` : url
    const cached = this.externalTextures.get(cacheKey)
    if (cached) {
      if (onLoaded) onLoaded(cached)
      return cached
    }

    this.loadQueue.push({ url, isColor, repeat, onLoaded })
    this.pumpQueue()
    return null
  }

  /**
   * Unified PBR Material Factory with Progressive Asset Streaming.
   * Creates a valid MeshStandardMaterial immediately, then streams color, normal,
   * and roughness WebP textures from the cached PBR asset repository.
   */
  getPBRMaterial(
    key: string,
    pbrType: PBRTextureType,
    options: PBRMaterialOptions = {},
  ): THREE.MeshStandardMaterial {
    if (!QUALITY.current.physicalMaterials) {
      return this.getMaterial(`${key}-low`, () => {
        const rawColor = options.color
        const resolvedColor =
          !rawColor || rawColor === '#ffffff' || rawColor === 0xffffff
            ? LOW_PBR_FALLBACK_COLORS[pbrType]
            : rawColor
        return new THREE.MeshStandardMaterial({
          color: resolvedColor,
          roughness: Math.max(options.roughness ?? 0.65, 0.55),
          metalness: Math.min(options.metalness ?? 0.05, 0.25),
        })
      })
    }

    return this.getMaterial(key, () => {
      const mat = new THREE.MeshStandardMaterial({
        color: options.color ?? '#ffffff',
        roughness: options.roughness ?? 0.5,
        metalness: options.metalness ?? 0.05,
      })

      const basePath = `/textures/pbr/${pbrType}`

      // 1. Color / Albedo Map (sRGB Color Space)
      this.loadExternalTexture(
        `${basePath}/color.webp`,
        (tex) => {
          mat.map = tex
          mat.needsUpdate = true
        },
        true,
        options.repeat,
      )

      // 2. Normal Map (NoColorSpace - Linear Data)
      this.loadExternalTexture(
        `${basePath}/normal.webp`,
        (tex) => {
          mat.normalMap = tex
          const ns = options.normalScale ?? 0.5
          mat.normalScale.set(ns, ns)
          mat.needsUpdate = true
        },
        false,
        options.repeat,
      )

      // 3. Roughness Map (NoColorSpace - Linear Grayscale)
      this.loadExternalTexture(
        `${basePath}/roughness.webp`,
        (tex) => {
          mat.roughnessMap = tex
          mat.needsUpdate = true
        },
        false,
        options.repeat,
      )

      return mat
    })
  }

  /**
   * Get or create a cached BufferGeometry.
   */
  getGeometry<T extends THREE.BufferGeometry>(key: string, factory: () => T): T {
    let geom = this.geometries.get(key) as T | undefined
    if (!geom) {
      geom = factory()
      this.geometries.set(key, geom)
    }
    return geom
  }

  /**
   * Get or create a cached Material.
   */
  getMaterial<T extends THREE.Material>(key: string, factory: () => T): T {
    let mat = this.materials.get(key) as T | undefined
    if (!mat) {
      mat = factory()
      this.materials.set(key, mat)
    }
    return mat
  }

  /**
   * Clear cache if explicitly needed (e.g. on full app reload).
   */
  clear() {
    this.textures.forEach((tex) => tex.dispose())
    this.externalTextures.forEach((tex) => tex.dispose())
    this.geometries.forEach((geom) => geom.dispose())
    this.materials.forEach((mat) => mat.dispose())
    this.textures.clear()
    this.externalTextures.clear()
    this.geometries.clear()
    this.materials.clear()
  }
}

export const assetCache = new AssetCache()
