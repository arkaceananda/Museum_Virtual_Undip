import { useEffect, useState } from 'react'
import { ttsEngine, useTTSState } from './ttsEngine'
import './accessibilityTTS.css'

const NAVIGATION_GUIDE_TEXT =
  'Panduan aksesibilitas Museum Virtual Undip. Gunakan tombol W, A, S, D atau tombol panah untuk berjalan, tekan Shift untuk berlari, seret layar untuk melihat sekeliling, dan klik objek pameran untuk membuka serta mendengarkan narasi sejarah. Anda dapat menekan Alt dan T kapan saja untuk menyalakan atau mematikan pembaca suara.'

export function AccessibilityTTSBar() {
  const { isSupported, isEnabled, isSpeaking, rate } = useTTSState()
  const [isOpen, setIsOpen] = useState(false)

  // Shortcut keyboard Alt + T untuk toggle TTS disabilitas
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault()
        ttsEngine.toggleEnabled()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (!isSupported) return null

  return (
    <div className="undip-tts-wrapper" aria-label="Kontrol Aksesibilitas Suara">
      {isOpen && (
        <section
          className="undip-tts-panel"
          role="region"
          aria-label="Pengaturan Pembaca Layar TTS"
        >
          <div className="undip-tts-panel-head">
            <h3 className="undip-tts-panel-title">Aksesibilitas Suara (TTS)</h3>
            <span className="undip-tts-shortcut">Alt + T</span>
          </div>

          <div className="undip-tts-toggle-row">
            <div className="undip-tts-toggle-label">
              <span>Auto-Baca Disabilitas</span>
              <small>Bacakan narasi panel &amp; layar otomatis</small>
            </div>
            <button
              type="button"
              className={`undip-tts-switch ${isEnabled ? 'is-on' : ''}`}
              aria-pressed={isEnabled}
              onClick={() => ttsEngine.toggleEnabled()}
            >
              {isEnabled ? 'AKTIF' : 'MATI'}
            </button>
          </div>

          <div className="undip-tts-rate-group">
            <span className="undip-tts-rate-label">Kecepatan Bicara</span>
            <div className="undip-tts-rate-buttons">
              {[
                { label: 'Lambat', value: 0.85 },
                { label: 'Normal', value: 1.0 },
                { label: 'Cepat', value: 1.25 },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`undip-tts-rate-btn ${Math.abs(rate - opt.value) < 0.05 ? 'is-active' : ''}`}
                  aria-pressed={Math.abs(rate - opt.value) < 0.05}
                  onClick={() => ttsEngine.setRate(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="undip-tts-actions">
            <button
              type="button"
              className="undip-tts-action-btn"
              onClick={() =>
                ttsEngine.speak(NAVIGATION_GUIDE_TEXT, { force: true, audioId: 'nav-guide' })
              }
            >
              Baca Panduan
            </button>

            {isSpeaking && (
              <button
                type="button"
                className="undip-tts-action-btn is-stop"
                onClick={() => ttsEngine.stop()}
              >
                Hentikan
              </button>
            )}
          </div>
        </section>
      )}

      <button
        type="button"
        className={`undip-tts-fab ${isEnabled ? 'is-active' : ''}`}
        aria-expanded={isOpen}
        aria-label="Buka pengaturan aksesibilitas Text-to-Speech"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span
          className={`undip-tts-dot ${isSpeaking ? 'is-speaking' : isEnabled ? 'is-on' : ''}`}
          aria-hidden="true"
        />
        <span>{isSpeaking ? 'Sedang Membaca...' : 'Aksesibilitas TTS'}</span>
      </button>
    </div>
  )
}
