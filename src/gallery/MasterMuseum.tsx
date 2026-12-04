import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { ZoneTransitionLoader, type ZoneDisplayInfo } from './shared/ZoneTransitionLoader'
import { useZoneTransition } from './shared/useZoneTransition'
import { CharacterSelectScreen } from './shared/CharacterSelectScreen'
import { AccessibilityTTSBar } from './shared/AccessibilityTTSBar'
import { WebGLErrorBoundary } from './shared/WebGLErrorBoundary'
import { MuseumInteractivePreloader } from './cinematic/MuseumInteractivePreloader'
import type { AvatarGender } from './shared/RobloxAvatar'
import { museumAudio } from './audio'
import { GraphicsQualityProvider, useGraphicsQuality } from './graphics'
import {
  SESSION_IDLE_TIMEOUT_MS,
  clearPreloaderSession,
  hasValidPreloaderSession,
  touchPreloaderSession,
} from './shared/sessionTimeout'
import './Zone1/gallery.css'

// Dynamic code-splitting for each 3D zone (Zona 1, Zona 2, Zona 3)
const Zone1 = lazy(() => import('./Zone1/Zone1').then((m) => ({ default: m.Zone1 })))
const Zone2 = lazy(() => import('./Zone2/Zone2').then((m) => ({ default: m.Zone2 })))
const Zone3 = lazy(() => import('./Zone3/Zone3').then((m) => ({ default: m.Zone3 })))

export const ZONES_DATA: ZoneDisplayInfo[] = [
  { id: 'zone1', title: 'Zona 1', subtitle: 'Sejarah & Rektorat', icon: '🏛️' },
  { id: 'zone2', title: 'Zona 2', subtitle: 'Riset & Transformasi', icon: '🔬' },
  { id: 'zone3', title: 'Zona 3', subtitle: 'Inovasi & Masa Depan', icon: '✨' },
]

/**
 * Museum Virtual Undip — Master Multi-Zone Orchestrator
 * Menggunakan sistem transisi loading antar-zona yang mulus & elegan.
 */
export function MasterMuseum() {
  return (
    <GraphicsQualityProvider>
      <MasterMuseumContent />
    </GraphicsQualityProvider>
  )
}

function MasterMuseumContent() {
  const { quality, setQuality } = useGraphicsQuality()
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarGender | null>(null)
  const [hasEnteredMuseum, setHasEnteredMuseum] = useState(false)
  const [isZone1CanvasReady, setIsZone1CanvasReady] = useState(false)
  const [isIntroActive, setIsIntroActive] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  )
  const lastTouchWriteRef = useRef(0)

  const handleZone1CanvasReady = useCallback(() => {
    setIsZone1CanvasReady(true)
  }, [])

  const handlePreloaderLoaded = useCallback(() => {
    touchPreloaderSession()
    setHasEnteredMuseum(true)
  }, [])

  // Preload Zone1 chunk in background while user is on character select
  useEffect(() => {
    void import('./Zone1/Zone1')
  }, [])

  useEffect(() => {
    let prevDesktop = window.innerWidth >= 768
    const handleResize = () => {
      const nextDesktop = window.innerWidth >= 768
      if (nextDesktop !== prevDesktop) {
        prevDesktop = nextDesktop
        setIsSidebarOpen(nextDesktop)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Jika tidak ada aktivitas selama 30 menit, reset sesi dan kembalikan ke layar awal
  useEffect(() => {
    if (selectedAvatar === null) return

    touchPreloaderSession()

    const resetToCharacterSelect = () => {
      clearPreloaderSession()
      setSelectedAvatar(null)
      setHasEnteredMuseum(false)
      setIsZone1CanvasReady(false)
    }

    let idleTimer = window.setTimeout(resetToCharacterSelect, SESSION_IDLE_TIMEOUT_MS)

    const resetIdleTimer = () => {
      window.clearTimeout(idleTimer)
      const now = Date.now()
      if (now - lastTouchWriteRef.current > 10_000) {
        lastTouchWriteRef.current = now
        touchPreloaderSession()
      }
      idleTimer = window.setTimeout(resetToCharacterSelect, SESSION_IDLE_TIMEOUT_MS)
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !hasValidPreloaderSession()) {
        resetToCharacterSelect()
      }
    }

    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'touchstart', 'wheel']
    events.forEach((evt) => window.addEventListener(evt, resetIdleTimer, { passive: true }))
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.clearTimeout(idleTimer)
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer))
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [selectedAvatar])

  const {
    currentZone,
    targetZone,
    phase,
    isTransitioning,
    transitionToZone,
  } = useZoneTransition({
    initialZone: 'zone1',
    zones: ZONES_DATA,
    coverDurationMs: 380,
    switchBufferMs: 320,
    revealDurationMs: 450,
  })

  if (selectedAvatar === null) {
    return (
      <>
        <CharacterSelectScreen onSelect={setSelectedAvatar} />
        <AccessibilityTTSBar />
      </>
    )
  }

  return (
    <div className="gr-master-museum-root">
      {/* Interactive Heritage Preloader: Dirender di luar Suspense agar tidak pernah berkedip/hilang saat chunk/aset 3D dimuat */}
      {!hasEnteredMuseum && (
        <MuseumInteractivePreloader
          isReady={isZone1CanvasReady}
          onLoaded={handlePreloaderLoaded}
        />
      )}
      {/* Kontrol Aksesibilitas Suara (TTS) Global untuk Disabilitas */}
      <AccessibilityTTSBar />
      {/* Loading Overlay Transisi Antar-Zona Elegan */}
      <ZoneTransitionLoader phase={phase} targetZone={targetZone} />

      {/* Bilah Sisi Navigasi 3 Zona — Bisa dibuka/tutup & responsif (Tersembunyi saat preloading & sinematik intro) */}
      {hasEnteredMuseum && !isIntroActive && (
        <aside className="gr-zone-sidebar-wrap" aria-label="Navigasi Zona Museum">
          {!isSidebarOpen ? (
            <button
              type="button"
              className="gr-zone-toggle-btn"
              onClick={() => {
                museumAudio.unlock()
                museumAudio.playUiClick()
                setIsSidebarOpen(true)
              }}
              aria-expanded={false}
              aria-label="Buka menu zona museum"
            >
              <span className="gr-zone-toggle-icon">
                {ZONES_DATA.find((z) => z.id === currentZone)?.icon ?? '🏛️'}
              </span>
              <span className="gr-zone-toggle-label">Zona</span>
              <span className="gr-zone-toggle-chevron" aria-hidden="true">▾</span>
            </button>
          ) : (
            <div className="gr-zone-sidebar-panel">
              <div className="gr-zone-sidebar-header">
                <span className="gr-zone-sidebar-title">Zona Museum</span>
                <button
                  type="button"
                  className="gr-zone-close-btn"
                  onClick={() => {
                    museumAudio.unlock()
                    museumAudio.playUiClick()
                    setIsSidebarOpen(false)
                  }}
                  aria-expanded={true}
                  aria-label="Tutup menu zona museum"
                  title="Tutup menu zona"
                >
                  ✕
                </button>
              </div>
              <div className="gr-zone-sidebar-list">
                {ZONES_DATA.map((z) => {
                  const isActive = currentZone === z.id
                  return (
                    <button
                      key={z.id}
                      type="button"
                      disabled={isTransitioning}
                      onClick={() => {
                        museumAudio.unlock()
                        museumAudio.playUiClick()
                        transitionToZone(z.id)
                        if (window.innerWidth < 768) {
                          setIsSidebarOpen(false)
                        }
                      }}
                      className={`gr-zone-item-btn ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="gr-zone-item-icon">{z.icon}</span>
                      <div className="gr-zone-item-text">
                        <div className="gr-zone-item-title">{z.title}</div>
                        <div className="gr-zone-item-subtitle">{z.subtitle}</div>
                      </div>
                    </button>
                  )
                })}
              </div>
              <div className="gr-zone-gfx-section" role="group" aria-label="Pengaturan Kualitas Grafis">
                <span className="gr-zone-gfx-title">Kualitas Grafis</span>
                <div className="gr-zone-gfx-row">
                  <button
                    type="button"
                    className={`gr-zone-gfx-btn ${quality === 'high' ? 'is-active' : ''}`}
                    onClick={() => {
                      museumAudio.unlock()
                      museumAudio.playUiClick()
                      setQuality('high')
                    }}
                    aria-pressed={quality === 'high'}
                  >
                    Tinggi
                  </button>
                  <button
                    type="button"
                    className={`gr-zone-gfx-btn ${quality === 'low' ? 'is-active' : ''}`}
                    onClick={() => {
                      museumAudio.unlock()
                      museumAudio.playUiClick()
                      setQuality('low')
                    }}
                    aria-pressed={quality === 'low'}
                  >
                    Rendah
                  </button>
                </div>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Render Viewport: Memuat bundel zona yang aktif */}
      <main className="gr-zone-viewport">
        <WebGLErrorBoundary>
          <Suspense
            fallback={
              hasEnteredMuseum ? (
                <ZoneTransitionLoader phase="active" targetZone={targetZone} />
              ) : null
            }
          >
            {currentZone === 'zone1' && (
              <Zone1
                onSwitchZone={transitionToZone}
                onIntroStateChange={setIsIntroActive}
                selectedAvatar={selectedAvatar}
                skipPreloader={hasEnteredMuseum}
                hasEnteredMuseum={hasEnteredMuseum}
                onCanvasReady={handleZone1CanvasReady}
                onPreloaderComplete={handlePreloaderLoaded}
              />
            )}
            {currentZone === 'zone2' && <Zone2 onSwitchZone={transitionToZone} />}
            {currentZone === 'zone3' && (
              <Zone3 onSwitchZone={transitionToZone} selectedAvatar={selectedAvatar} />
            )}
          </Suspense>
        </WebGLErrorBoundary>
      </main>
    </div>
  )
}
