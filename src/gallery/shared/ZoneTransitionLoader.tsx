import React from 'react'
import type { ZoneId } from '../Zone2/types'
import './zoneTransition.css'

export type ZoneTransitionPhase = 'idle' | 'covering' | 'active' | 'revealing'

export interface ZoneDisplayInfo {
  id: ZoneId
  title: string
  subtitle: string
  icon?: string
}

export interface ZoneTransitionLoaderProps {
  phase: ZoneTransitionPhase
  targetZone: ZoneDisplayInfo | null
}

/**
 * ZoneTransitionLoader
 * Komponen loading transisi elegan khusus saat berpindah antar zona pameran museum.
 * Berbeda dari preloader awal (yang berat & interaktif), komponen ini dirancang
 * super-ringan, sinematik, dengan estetika obsidian & aksen royal emas Diponegoro.
 */
export const ZoneTransitionLoader: React.FC<ZoneTransitionLoaderProps> = React.memo(
  function ZoneTransitionLoader({ phase, targetZone }) {
    if (phase === 'idle') return null

    const phaseClass =
      phase === 'covering'
        ? 'is-covering'
        : phase === 'active'
        ? 'is-active'
        : phase === 'revealing'
        ? 'is-revealing'
        : ''

    return (
      <aside
        className={`undip-zone-transition-overlay ${phaseClass}`}
        aria-live="polite"
        aria-busy="true"
        role="status"
      >
        <div className="undip-transition-glow" />

        <div className="undip-transition-content">
          {/* Insignia / Rotating Thin Concentric Gold Rings */}
          <div className="undip-transition-emblem-wrap" aria-hidden="true">
            <div className="undip-ring-outer" />
            <div className="undip-ring-inner" />
            <div className="undip-ring-core-spark" />
          </div>

          {/* Badge Navigasi */}
          <div className="undip-transition-badge">
            <span className="undip-transition-badge-dot" />
            <span>Transisi Galeri</span>
          </div>

          {/* Judul & Era Zona Tujuan */}
          <h2 className="undip-transition-title">
            {targetZone?.title || 'Memasuki Zona Pameran'}
          </h2>
          <p className="undip-transition-subtitle">
            {targetZone?.subtitle || 'Menyiapkan ruang diorama & artefak...'}
          </p>

          {/* Hairline Shimmer Separator */}
          <div className="undip-transition-hairline" aria-hidden="true" />

          {/* Status Text Halus */}
          <span className="undip-transition-status">
            Menata Perspektif & Suasana Museum
          </span>
        </div>
      </aside>
    )
  }
)
