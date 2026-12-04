import { useState, useCallback, useRef, useEffect } from 'react'
import type { ZoneId } from '../Zone2/types'
import type { ZoneDisplayInfo, ZoneTransitionPhase } from './ZoneTransitionLoader'

interface UseZoneTransitionOptions {
  initialZone?: ZoneId
  zones: ZoneDisplayInfo[]
  coverDurationMs?: number
  switchBufferMs?: number
  revealDurationMs?: number
}

/**
 * useZoneTransition
 * Custom hook & orchestrator function untuk transisi antar zona di Museum Virtual.
 * Menjamin unmount & mount 3D terbungkus rapi di balik veil transisi elegan
 * tanpa screen freeze, frame drop mendadak, atau pop-in artefak.
 */
export function useZoneTransition({
  initialZone = 'zone1',
  zones,
  coverDurationMs = 380,
  switchBufferMs = 320,
  revealDurationMs = 450,
}: UseZoneTransitionOptions) {
  const [currentZone, setCurrentZone] = useState<ZoneId>(initialZone)
  const [targetZone, setTargetZone] = useState<ZoneDisplayInfo | null>(null)
  const [phase, setPhase] = useState<ZoneTransitionPhase>('idle')

  const timeoutRefs = useRef<number[]>([])

  const clearAllTimeouts = useCallback(() => {
    timeoutRefs.current.forEach((id) => window.clearTimeout(id))
    timeoutRefs.current = []
  }, [])

  useEffect(() => {
    return () => {
      clearAllTimeouts()
    }
  }, [clearAllTimeouts])

  /**
   * Fungsi transisi antar zona (Elegant Inter-Zone Transition)
   */
  const transitionToZone = useCallback(
    (nextZoneId: ZoneId) => {
      if (nextZoneId === currentZone || phase !== 'idle') return

      const destination = zones.find((z) => z.id === nextZoneId) || {
        id: nextZoneId,
        title: `Zona ${nextZoneId.replace('zone', '')}`,
        subtitle: 'Galeri Museum Virtual',
      }

      setTargetZone(destination)
      clearAllTimeouts()

      // Langkah 1: Tirai menutup (Covering)
      setPhase('covering')

      // Langkah 2: Setelah layar tertutup sempurna, switch zona di background
      const switchTimer = window.setTimeout(() => {
        setPhase('active')
        setCurrentZone(nextZoneId)

        // Langkah 3: Beri sedikit jeda agar R3F canvas me-mount & menata geometry/shader baru
        const revealTimer = window.setTimeout(() => {
          setPhase('revealing')

          // Langkah 4: Selesai menyingkap, kembali ke kondisi normal (Idle)
          const finishTimer = window.setTimeout(() => {
            setPhase('idle')
            setTargetZone(null)
          }, revealDurationMs)

          timeoutRefs.current.push(finishTimer)
        }, switchBufferMs)

        timeoutRefs.current.push(revealTimer)
      }, coverDurationMs)

      timeoutRefs.current.push(switchTimer)
    },
    [currentZone, phase, zones, coverDurationMs, switchBufferMs, revealDurationMs, clearAllTimeouts]
  )

  return {
    currentZone,
    targetZone,
    phase,
    isTransitioning: phase !== 'idle',
    transitionToZone,
  }
}
