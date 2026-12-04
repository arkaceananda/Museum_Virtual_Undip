import React, { useState, useEffect, useMemo } from 'react'
import { useProgress } from '@react-three/drei'
import { museumAudio } from '../audio'
import './heritagePreloader.css'

interface MuseumInteractivePreloaderProps {
  isReady?: boolean
  onLoaded?: () => void
  minimumDisplayTime?: number
}

export function MuseumInteractivePreloader({
  isReady = false,
  onLoaded,
  minimumDisplayTime = 800,
}: MuseumInteractivePreloaderProps) {
  const { active, progress } = useProgress()
  const isFullyLoaded = isReady && !active
  const [smoothProgress, setSmoothProgress] = useState(20)
  const [isDismissed, setIsDismissed] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [canEnter, setCanEnter] = useState(false)

  // Smooth progressive animation that climbs to 100% only when canvas & all assets finish loading
  useEffect(() => {
    const interval = setInterval(() => {
      setSmoothProgress((prev) => {
        if (isFullyLoaded) {
          const nextVal = prev + Math.ceil((100 - prev) * 0.3)
          return Math.min(nextVal, 100)
        }
        const targetCap = active ? Math.max(20, Math.min(92, Math.round(progress * 0.92))) : 90
        if (prev < targetCap) {
          return prev + 1
        }
        return prev
      })
    }, 50)
    return () => clearInterval(interval)
  }, [isFullyLoaded, active, progress])

  // Ready gate check when reaches 100% and all assets finished loading
  useEffect(() => {
    if (smoothProgress >= 98 && isFullyLoaded) {
      const timer = setTimeout(() => {
        setCanEnter(true)
      }, minimumDisplayTime)
      return () => clearTimeout(timer)
    }
  }, [smoothProgress, isFullyLoaded, minimumDisplayTime])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e
    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2
    setCursorPos({
      x: (clientX - cx) / cx,
      y: (clientY - cy) / cy,
    })
  }

  const statusStep = useMemo(() => {
    if (smoothProgress < 35) return 'Menyiapkan Suasana Galeri Warisan...'
    if (smoothProgress < 70) return 'Mengalirkan Model Artefak & Tekstur Sejarah...'
    if (smoothProgress < 99) return 'Menata Tata Cahaya & Akustik Museum...'
    return 'Ruang Pameran Virtual Siap Dikunjungi!'
  }, [smoothProgress])

  const handleEnterMuseum = () => {
    museumAudio.unlock()
    museumAudio.playUiClick()
    museumAudio.startBgm()
    setIsDismissed(true)
    setTimeout(() => {
      if (onLoaded) onLoaded()
    }, 700)
  }

  return (
    <div
      className={`heritage-preloader-root ${isDismissed ? 'fade-out' : ''}`}
      onMouseMove={handleMouseMove}
    >
      <div
        className="heritage-ambient-glow"
        style={{
          transform: `translate(${cursorPos.x * 40}px, ${cursorPos.y * 40}px)`,
        }}
      />

      <div className="heritage-title">Museum Virtual Undip</div>
      <div className="heritage-subtitle">Gerbang Warisan & Transformasi Sejarah</div>

      {/* Interactive Gyro Ring */}
      <div
        className="heritage-ring-container"
        style={{
          transform: `perspective(600px) rotateY(${cursorPos.x * 25}deg) rotateX(${-cursorPos.y * 25}deg)`,
        }}
      >
        <div className="heritage-outer-ring" />
        <div className="heritage-inner-ring" />
        <div className="heritage-compass-core">
          <span className="heritage-percent-text">{Math.round(smoothProgress)}%</span>
          <span className="heritage-percent-label">MEMUAT...</span>
        </div>
      </div>

      <div className="heritage-progress-wrapper">
        <div
          className="heritage-progress-bar"
          style={{ width: `${Math.round(smoothProgress)}%` }}
        />
      </div>

      <div className="heritage-status-step">{statusStep}</div>

      <div className="heritage-enter-slot">
        {canEnter && (
          <button
            type="button"
            className="heritage-enter-btn"
            onClick={handleEnterMuseum}
          >
            Masuk Museum
          </button>
        )}
      </div>
    </div>
  )
}
