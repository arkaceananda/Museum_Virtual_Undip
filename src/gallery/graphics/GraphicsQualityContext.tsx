import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { QUALITY } from './MaterialLibrary'
import { ZoneGraphicsManager } from './ZoneGraphicsManager'

export type GraphicsQualityMode = 'high' | 'low'

const STORAGE_KEY = 'undip_museum_gfx_quality'

function readInitialQuality(): GraphicsQualityMode {
  if (typeof window === 'undefined') return 'high'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'low' || saved === 'high') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'high'
}

function syncQualityGlobals(mode: GraphicsQualityMode) {
  const isLow = mode === 'low'
  QUALITY.current.pixelRatioMax = isLow ? 1.0 : 1.5
  QUALITY.current.physicalMaterials = !isLow
  QUALITY.current.sheen = !isLow
  QUALITY.current.microDetailBump = false
  QUALITY.current.particles = isLow ? 0 : 1.0
  QUALITY.current.shadows = !isLow
  ZoneGraphicsManager.setQualityMode(mode)
}

interface GraphicsQualityContextValue {
  quality: GraphicsQualityMode
  isLowQuality: boolean
  setQuality: (mode: GraphicsQualityMode) => void
  toggleQuality: () => void
}

const GraphicsQualityContext = createContext<GraphicsQualityContextValue>({
  quality: 'high',
  isLowQuality: false,
  setQuality: () => {},
  toggleQuality: () => {},
})

export function GraphicsQualityProvider({ children }: { children: ReactNode }) {
  const [quality, setQualityState] = useState<GraphicsQualityMode>(() => {
    const initial = readInitialQuality()
    syncQualityGlobals(initial)
    return initial
  })

  useEffect(() => {
    syncQualityGlobals(quality)
    try {
      window.localStorage.setItem(STORAGE_KEY, quality)
    } catch {
      // Ignore storage access errors
    }
  }, [quality])

  const setQuality = useCallback((mode: GraphicsQualityMode) => {
    setQualityState(mode)
  }, [])

  const toggleQuality = useCallback(() => {
    setQualityState((prev) => (prev === 'high' ? 'low' : 'high'))
  }, [])

  const value = useMemo<GraphicsQualityContextValue>(
    () => ({
      quality,
      isLowQuality: quality === 'low',
      setQuality,
      toggleQuality,
    }),
    [quality, setQuality, toggleQuality],
  )

  return (
    <GraphicsQualityContext.Provider value={value}>
      {children}
    </GraphicsQualityContext.Provider>
  )
}

export function useGraphicsQuality(): GraphicsQualityContextValue {
  return useContext(GraphicsQualityContext)
}
