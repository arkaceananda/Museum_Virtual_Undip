import { useEffect, useMemo, useRef, useState } from 'react'
import type { SelectedExhibit } from './types'
import type { Founder, HistoryExhibit } from './data/exhibits'
import {
  createFounderDataURL,
  createHistoryDataURL,
  createPrasastiDataURL,
} from './textures'
import { createZone2ExhibitDataURL } from '../Zone2/textures'
import type { Zone2Exhibit } from '../Zone2/types'
import { ttsEngine, useTTSState } from '../shared/ttsEngine'

interface ExhibitInformationPanelProps {
  selected: SelectedExhibit | null
  onClose: () => void
}

/**
 * Museum Virtual Undip - Exhibition Information Panel
 * Features:
 * 1. Royal Navy Blue Theme with enhanced contrast & crystal clear readability.
 * 2. Split Screen History Layout: Photo/Document on the left extends FULL HEIGHT
 *    to the bottom and STAYS IN PLACE (fixed / sticky). Only the text on the right scrolls!
 * 3. Support for Founders, History Exhibits, Campus Miniature Map,
 *    Prasasti Pendirian Undip, and Monumen Pangeran Diponegoro & Kuda Putih.
 */
export function ExhibitInformationPanel({
  selected,
  onClose,
}: ExhibitInformationPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [isExpanded, setIsExpanded] = useState(true)
  const [displaySelected, setDisplaySelected] = useState<SelectedExhibit | null>(selected)
  const [isClosing, setIsClosing] = useState(false)
  const hasDisplayedRef = useRef(Boolean(selected))
  const closeTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }

    if (selected) {
      hasDisplayedRef.current = true
      setDisplaySelected(selected)
      setIsClosing(false)
      // Default to expanded center modal so photo and text are nicely displayed side by side
      setIsExpanded(true)
      window.requestAnimationFrame(() => closeRef.current?.focus())
    } else if (hasDisplayedRef.current) {
      setIsClosing(true)
      closeTimerRef.current = window.setTimeout(() => {
        hasDisplayedRef.current = false
        setDisplaySelected(null)
        setIsClosing(false)
        closeTimerRef.current = null
      }, 600)
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
    }
  }, [selected])

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, onClose])

  // Generate preview image based on exhibit type
  const previewSrc = useMemo(() => {
    if (!displaySelected) return ''
    if (displaySelected.type === 'founder') {
      const f = displaySelected.data as Founder
      return f.imagePath && failedSrc !== f.imagePath
        ? f.imagePath
        : createFounderDataURL(f, 0)
    }
    if (displaySelected.type === 'history') {
      const h = displaySelected.data as HistoryExhibit
      return h.imagePath && failedSrc !== h.imagePath
        ? h.imagePath
        : createHistoryDataURL(h)
    }
    if (displaySelected.type === 'prasasti') {
      return createPrasastiDataURL()
    }
    if (
      displaySelected.type === 'faculty' ||
      displaySelected.type === 'transformation' ||
      displaySelected.type === 'research' ||
      displaySelected.type === 'achievement' ||
      displaySelected.type === 'monument'
    ) {
      const z2 = displaySelected.data as Zone2Exhibit
      return z2.imagePath && failedSrc !== z2.imagePath
        ? z2.imagePath
        : createZone2ExhibitDataURL(z2)
    }
    return ''
  }, [displaySelected, failedSrc])

  const isFounder = displaySelected?.type === 'founder'
  const isHistory = displaySelected?.type === 'history'
  const isMap = displaySelected?.type === 'miniature-map'
  const isPodium = displaySelected?.type === 'podium'
  const isPrasasti = displaySelected?.type === 'prasasti'
  const isZone2 =
    displaySelected?.type === 'faculty' ||
    displaySelected?.type === 'transformation' ||
    displaySelected?.type === 'research' ||
    displaySelected?.type === 'achievement' ||
    displaySelected?.type === 'monument'

  const founderData = isFounder ? (displaySelected.data as Founder) : null
  const historyData = isHistory ? (displaySelected.data as HistoryExhibit) : null
  const zone2Data = isZone2 ? (displaySelected.data as Zone2Exhibit) : null

  const { isSpeaking } = useTTSState()

  const narrationText = useMemo(() => {
    if (!displaySelected) return ''
    if (isFounder && founderData) {
      return `${founderData.name}. ${founderData.role}. Periode ${founderData.years}. ${founderData.description}.`
    }
    if (isHistory && historyData) {
      return `${historyData.title}. Periode ${historyData.period}. ${historyData.description}. ${historyData.fullContent}`
    }
    if (isMap) {
      return 'Maket 3D Kampus Terpadu Universitas Diponegoro. Pusat Utama Gedung Muladi Dome, Kawasan Tembalang.'
    }
    if (isPodium) {
      return 'Podium Kehormatan Universitas Diponegoro. Simbol wibawa dan nilai perjuangan Pangeran Diponegoro.'
    }
    if (isPrasasti) {
      return 'Prasasti Pendirian dan Peresmian Universitas Diponegoro, tanggal 9 Januari 1957, diresmikan oleh Presiden Republik Indonesia Insinyur Soekarno.'
    }
    if (isZone2 && zone2Data) {
      return `${zone2Data.title}. ${zone2Data.subtitle}. Periode ${zone2Data.period}. ${zone2Data.description}. ${zone2Data.fullContent}`
    }
    return ''
  }, [displaySelected, isFounder, founderData, isHistory, historyData, isMap, isPodium, isPrasasti, isZone2, zone2Data])

  const narrationAudioId = useMemo(() => {
    if (!displaySelected) return undefined
    if (isFounder && founderData) return `founder-${founderData.id}`
    if (isHistory && historyData) return `history-${historyData.id}`
    if (isMap) return 'miniature-map'
    if (isPodium) return 'podium'
    if (isPrasasti) return 'prasasti'
    if (isZone2 && zone2Data) return `zone2-${zone2Data.id}`
    return undefined
  }, [displaySelected, isFounder, founderData, isHistory, historyData, isMap, isPodium, isPrasasti, isZone2, zone2Data])

  // Auto-baca narasi saat panel dibuka jika mode TTS disabilitas aktif
  useEffect(() => {
    if (selected && narrationText) {
      ttsEngine.speak(narrationText, { audioId: narrationAudioId })
    } else if (!selected) {
      ttsEngine.stop()
    }
  }, [selected, narrationText, narrationAudioId])

  useEffect(() => {
    return () => {
      ttsEngine.stop()
    }
  }, [])

  if (!displaySelected) return null

  return (
    <>
      {/* Modal Scrim Backdrop */}
      <div
        className={`gr-scrim${isExpanded ? ' gr-scrim-visible' : ''}${isClosing ? ' gr-scrim-closing' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`gr-panel ${isExpanded ? 'gr-panel-expanded' : 'gr-panel-sidebar'}${isClosing ? ' gr-panel-closing' : ''}`}
        role="dialog"
        aria-label="Exhibition Details"
      >
        <header className="gr-panel-head">
          <div className="gr-panel-title">
            {!isFounder && (
              <span className="gr-badge">
                {isHistory && `${historyData?.shortLabel || 'Arsip Sejarah'}`}
                {isMap && 'Maket Arsitektural'}
                {isPodium && 'Podium Kehormatan'}
                {isPrasasti && 'Prasasti Bersejarah'}
                {isZone2 &&
                  (displaySelected.type === 'faculty'
                    ? `${zone2Data?.badge || 'Perkembangan Fakultas'}`
                    : displaySelected.type === 'transformation'
                    ? `${zone2Data?.badge || 'Transformasi Kampus'}`
                    : displaySelected.type === 'research'
                    ? `${zone2Data?.badge || 'Pendidikan & Riset'}`
                    : displaySelected.type === 'achievement'
                    ? `${zone2Data?.badge || 'Prestasi & Kontribusi'}`
                    : 'Monumen Kehormatan Zona 2')}
              </span>
            )}

            <h2 className="gr-name">
              {isFounder && founderData?.name}
              {isHistory && historyData?.title}
              {isMap && 'Maket 3D Kampus Terpadu Universitas Diponegoro'}
              {isPodium && 'Podium Kehormatan Universitas Diponegoro'}
              {isPrasasti && 'Prasasti Pendirian & Peresmian Universitas Diponegoro'}
              {isZone2 && zone2Data?.title}
            </h2>

            <p className="gr-years" style={{ fontStyle: 'normal' }}>
              {isFounder &&
                (founderData?.category === 'pendiri-utama'
                  ? 'Pendiri Universitas Diponegoro'
                  : 'Rektorat Universitas Diponegoro')}
              {isHistory && historyData?.period}
              {isMap && 'Pusat Utama Gedung Muladi Dome • Kawasan Tembalang'}
              {isPodium && 'Simbol Wibawa & Nilai Perjuangan Diponegoro'}
              {isPrasasti && '9 Januari 1957 • Diresmikan Presiden RI Ir. Soekarno'}
              {isZone2 && `${zone2Data?.subtitle} • (${zone2Data?.period})`}
            </p>
          </div>

          <div className="gr-panel-actions">
            {ttsEngine.isSupported() && narrationText && (
              <button
                type="button"
                className={`undip-tts-inline-btn ${isSpeaking ? 'is-speaking' : ''}`}
                onClick={() => {
                  if (isSpeaking) {
                    ttsEngine.stop()
                  } else {
                    ttsEngine.speak(narrationText, { force: true, audioId: narrationAudioId })
                  }
                }}
                title={isSpeaking ? 'Hentikan narasi suara' : 'Dengarkan narasi informasi ini'}
                aria-label={isSpeaking ? 'Hentikan narasi suara' : 'Dengarkan narasi informasi ini'}
              >
                {isSpeaking ? '⏹ Hentikan' : '🔊 Dengarkan'}
              </button>
            )}

            {/* Expand / Minimize Toggle Button */}
            <button
              type="button"
              className={`gr-btn-expand${isExpanded ? ' is-active' : ''}`}
              onClick={() => setIsExpanded((prev) => !prev)}
              title={isExpanded ? 'Perkecil ke bilah kanan' : 'Perluas tampilan (Modal Tengah)'}
              aria-label={isExpanded ? 'Perkecil modal' : 'Perluas modal ke tengah'}
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {isExpanded ? (
                  <>
                    <polyline points="4 14 10 14 10 20" />
                    <polyline points="20 10 14 10 14 4" />
                    <line x1="14" y1="10" x2="21" y2="3" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </>
                ) : (
                  <>
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </>
                )}
              </svg>
            </button>

            {/* Close Button */}
            <button
              ref={closeRef}
              type="button"
              className="gr-close"
              onClick={onClose}
              aria-label="Tutup panel informasi"
            >
              ×
            </button>
          </div>
        </header>

        {/* Modal Body: Split 2-Column on Expanded Mode */}
        <div className={`gr-panel-body${isExpanded ? ' gr-body-expanded' : ''}`}>
          {/* ============================================================
              LEFT COLUMN: PHOTO / MEDIA PREVIEW (OR SCROLLABLE DOCUMENT PAGES)
              ============================================================ */}
          {historyData?.galleryImages && historyData.galleryImages.length > 0 ? (
            <div className={`gr-media-wrap gr-media-gallery-scroll${isExpanded ? ' gr-media-expanded' : ''}`}>
              <div className="gr-gallery-scroll-container">
                <div className="gr-gallery-badge">
                  <span>ARSIP ASLI DOKUMEN UNDIP ({historyData.galleryImages.length} HALAMAN)</span>
                  <small>Gulir ke bawah untuk melihat seluruh halaman arsip autentik</small>
                </div>
                {historyData.galleryImages.map((imgUrl, pageIdx) => (
                  <div key={pageIdx} className="gr-gallery-page-card">
                    <div className="gr-page-header">
                      <span className="gr-page-tag">Halaman {pageIdx + 1} dari {historyData.galleryImages!.length}</span>
                    </div>
                    <img
                      className="gr-page-image"
                      src={imgUrl}
                      alt={`${historyData.title} - Halaman ${pageIdx + 1}`}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : previewSrc ? (
            <div className={`gr-media-wrap${isExpanded ? ' gr-media-expanded' : ''}`}>
              <div className="gr-media-inner">
                <img
                  className="gr-portrait"
                  src={previewSrc}
                  alt={isFounder ? founderData?.name : historyData?.title || 'Koleksi Museum'}
                  onError={() => {
                    if (isFounder) setFailedSrc(founderData?.imagePath ?? null)
                    if (isHistory) setFailedSrc(historyData?.imagePath ?? null)
                  }}
                />
              </div>
            </div>
          ) : null}

          {/* ============================================================
              RIGHT COLUMN: HISTORICAL CONTENT & DOCUMENTATION
              ONLY THIS CONTAINER SCROLLS
              ============================================================ */}
          <div className="gr-content-wrap">
            {/* Founder Specific Description */}
            {isFounder && founderData && (
              <div className="gr-exhibit-text">
                <h4 className="gr-sec-title">Ringkasan Profil</h4>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginBottom: '18px',
                    fontSize: '0.92rem',
                    fontStyle: 'normal',
                  }}
                >
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
                      <td style={{ padding: '6px 8px', color: '#d4af37', fontWeight: 600, width: '38%' }}>
                        Nama Lengkap
                      </td>
                      <td style={{ padding: '6px 8px', color: '#f1f5f9' }}>{founderData.name}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
                      <td style={{ padding: '6px 8px', color: '#d4af37', fontWeight: 600 }}>
                        Jabatan
                      </td>
                      <td style={{ padding: '6px 8px', color: '#f1f5f9' }}>{founderData.title}</td>
                    </tr>
                    {(founderData.tenure || founderData.years) && (
                      <tr style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
                        <td style={{ padding: '6px 8px', color: '#d4af37', fontWeight: 600 }}>
                          Masa Jabatan
                        </td>
                        <td style={{ padding: '6px 8px', color: '#f1f5f9', fontStyle: 'normal' }}>
                          {founderData.tenure || founderData.years}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td style={{ padding: '6px 8px', color: '#d4af37', fontWeight: 600 }}>
                        Kategori
                      </td>
                      <td style={{ padding: '6px 8px', color: '#f1f5f9' }}>
                        {founderData.category === 'pendiri-utama' ? 'Pendiri Undip' : 'Rektorat Undip'}
                      </td>
                    </tr>
                  </tbody>
                </table>

                {founderData.role && (
                  <>
                    <h4 className="gr-sec-title">Peran Sejarah dan Pengabdian</h4>
                    <p className="gr-desc-lead">{founderData.role}</p>
                  </>
                )}

                {founderData.description && (
                  <>
                    <h4 className="gr-sec-title">Biografi dan Dedikasi</h4>
                    <p className="gr-desc-text">{founderData.description}</p>
                  </>
                )}

                {!founderData.role && !founderData.description && (
                  <div style={{
                    padding: '24px 18px',
                    margin: '18px 0',
                    border: '1px dashed rgba(212, 175, 55, 0.25)',
                    borderRadius: '8px',
                    background: 'rgba(15, 23, 42, 0.4)',
                    textAlign: 'center',
                    color: '#94a3b8',
                    fontSize: '0.92rem',
                    fontStyle: 'italic',
                  }}>
                    (Data biografi dan naskah arsip dikosongkan karena belum tercantum dalam Dokumen Pendukung Arsip Resmi Undip)
                  </div>
                )}
              </div>
            )}

            {/* History Specific Description */}
            {isHistory && historyData && (
              <div className="gr-exhibit-text">
                {historyData.description && (
                  <>
                    <h4 className="gr-sec-title">Ringkasan Koleksi</h4>
                    <p className="gr-desc-lead">{historyData.description}</p>
                  </>
                )}

                {historyData.fullContent && (
                  <>
                    <h4 className="gr-sec-title">Naskah Dokumen & Catatan Sejarah</h4>
                    <div className="gr-desc-content">
                      {historyData.fullContent.split('\n\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </>
                )}

                {historyData.highlights && historyData.highlights.length > 0 && (
                  <div className="gr-highlights-box">
                    <h4 className="gr-sec-title">Poin Penting Dokumen:</h4>
                    <ul className="gr-highlights-list">
                      {historyData.highlights.map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {!historyData.description && !historyData.fullContent && (
                  <div style={{
                    padding: '28px 20px',
                    margin: '18px 0',
                    border: '1px dashed rgba(212, 175, 55, 0.3)',
                    borderRadius: '8px',
                    background: 'rgba(15, 23, 42, 0.45)',
                    textAlign: 'center',
                    color: '#94a3b8',
                  }}>
                    <p style={{ margin: '0 0 8px', fontStyle: 'italic', fontSize: '0.95rem', color: '#cbd5e1' }}>
                      Isi materi bingkai ini dikosongkan.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: '#64748b' }}>
                      (Data narasi dari internet/Google ditiadakan sesuai instruksi — hanya arsip autentik resmi Undip yang dicantumkan)
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Prasasti Specific Description */}
            {isPrasasti && (
              <div className="gr-exhibit-text">
                <h4 className="gr-sec-title">Naskah Autentik Prasasti</h4>
                <p className="gr-desc-lead">
                  Prasasti peresmian marmer hitam berukir tinta emas murni ini merekam tonggak
                  kelahiran Universitas Diponegoro dari inisiatif para pejuang kemerdekaan
                  dan cendekiawan Jawa Tengah hingga penegerian resminya oleh Presiden Sukarno.
                </p>

                <div className="gr-desc-content">
                  <p>
                    Pada hari Rabu, 9 Januari 1957, perkuliahan perdana resmi dibuka di Gedung Panti Budaya
                    Semarang dengan nama awal Yayasan Universitas Semarang. Para tokoh pendiri seperti
                    Mr. Soedarto, Mr. Imam Bardjo, dan Mr. Dan Sulaiman meletakkan dasar keilmuan yang kuat
                    bagi kemajuan masyarakat Jawa Tengah.
                  </p>
                  <p>
                    Pada upacara Dies Natalis ke-3 tanggal 9 Januari 1960, Presiden Republik Indonesia Ir. Soekarno
                    menganugerahkan nama kehormatan <strong>UNIVERSITAS DIPONEGORO</strong> sebagai penghargaan tertinggi
                    atas prestasi dan keteladanan watak kesatria Pangeran Diponegoro.
                  </p>
                  <p>
                    Status perguruan tinggi negeri dikukuhkan melalui Peraturan Pemerintah Nomor 7 Tahun 1961
                    setelah diresmikan pada tanggal 15 Oktober 1960, dengan menetapkan tanggal 15 Oktober 1957 sebagai hari lahir (Dies Natalis) resmi institusi.
                  </p>
                </div>

                <blockquote className="gr-quote">
                  "Pernah Jaya, Tetap Jaya, Makin Jaya"
                </blockquote>

                <div className="gr-highlights-box">
                  <h4 className="gr-sec-title">Poin Penting Prasasti:</h4>
                  <ul className="gr-highlights-list">
                    <li><strong>Diresmikan:</strong> Oleh Presiden Pertama Republik Indonesia Ir. Soekarno</li>
                    <li><strong>Motto Luhur:</strong> "Pernah Jaya, Tetap Jaya, Makin Jaya"</li>
                    <li><strong>Presidium Pendiri:</strong> Mr. Sudarto, Mr. Imam Bardjo, Mr. Dan Soelaiman, dan kawan-kawan</li>
                    <li><strong>Material:</strong> Granit Hitam Obsidian dengan Ukiran Emas Murni</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Miniature Map Specific Description */}
            {isMap && (
              <div className="gr-exhibit-text">
                <h4 className="gr-sec-title">Tentang Maket Kawasan Kampus</h4>
                <p className="gr-desc-lead">
                  Maket arsitektural 3D ini merepresentasikan tata ruang Kampus Terpadu
                  Universitas Diponegoro di Tembalang seluas 212 hektare dengan pusat utama
                  Gedung <strong>Muladi Dome</strong>.
                </p>

                <h4 className="gr-sec-title">Landmark & Fasilitas Utama:</h4>
                <ul className="gr-highlights-list">
                  <li><strong>Gedung Muladi Dome (Pusat Utama):</strong> Landmark gedung serbaguna beratap kubah emas modern yang menjadi pusat konvensi akbar, dinamai untuk mengenang jasa mantan Rektor Undip Prof. Dr. Muladi, S.H.</li>
                  <li><strong>Gedung Widya Puraya:</strong> Simbol monumental berbentuk piramida bertingkat yang menaungi rektorat dan sidang senat guru besar.</li>
                  <li><strong>Gedung Kuliah Bersama (GKB) & ICT Center:</strong> Pusat terintegrasi kuliah lintas disiplin dan infrastruktur digital modern.</li>
                  <li><strong>RSND (Rumah Sakit Nasional Diponegoro):</strong> Rumah sakit rujukan pendidikan tinggi modern dengan fasilitas medis terlengkap.</li>
                  <li><strong>Kompleks 11 Fakultas:</strong> Fakultas Hukum, Kedokteran, Teknik, Ekonomika & Bisnis, FSM, FISIP, FIB, FPIK, FPP, FKM, dan Psikologi.</li>
                  <li><strong>Waduk Undip & Stadion:</strong> Danau ekologis kampus dan arena olahraga mahasiswa.</li>
                </ul>
              </div>
            )}

            {/* Ceremonial Podium Specific Description */}
            {isPodium && (
              <div className="gr-exhibit-text">
                <h4 className="gr-sec-title">Podium Kehormatan Universitas</h4>
                <p className="gr-desc-lead">
                  Podium berukir jati klasik dengan lambang emas Universitas Diponegoro ini
                  digunakan dalam sidang terbuka senat akademik, upacara Dies Natalis, orasi ilmiah
                  pengukuhan guru besar, serta wisuda sarjana.
                </p>

                <h4 className="gr-sec-title">Motto & Nilai-Nilai Luhur:</h4>
                <blockquote className="gr-quote">
                  "Pernah Jaya, Tetap Jaya, Makin Jaya"
                </blockquote>
                <p className="gr-desc-text">
                  Semangat kepahlawanan Pangeran Diponegoro menjadi teladan abadi sivitas akademika
                  dalam menjunjung tinggi kejujuran ilmiah, keberanian membela kebenaran,
                  kemandirian bangsa, dan pengabdian tulus bagi kesejahteraan rakyat Indonesia.
                </p>
              </div>
            )}

            {/* Zone 2 Specific Exhibit Description (Faculties, Transformation, Research, Achievements, Monument) */}
            {isZone2 && zone2Data && (
              <div className="gr-exhibit-text">
                <h4 className="gr-sec-title">Ringkasan Koleksi & Signifikansi</h4>
                <p className="gr-desc-lead">{zone2Data.description}</p>

                <h4 className="gr-sec-title">Catatan Sejarah & Dokumentasi</h4>
                <div className="gr-desc-content">
                  {zone2Data.fullContent.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                {zone2Data.highlights && zone2Data.highlights.length > 0 && (
                  <div className="gr-highlights-box">
                    <h4 className="gr-sec-title">Poin Kunci & Keunggulan:</h4>
                    <ul className="gr-highlights-list">
                      {zone2Data.highlights.map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {zone2Data.stats && zone2Data.stats.length > 0 && (
                  <div className="gr-highlights-box" style={{ marginTop: '16px' }}>
                    <h4 className="gr-sec-title">Data & Indikator Utama:</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginTop: '10px' }}>
                      {zone2Data.stats.map((st, i) => (
                        <div
                          key={i}
                          style={{
                            background: 'rgba(212, 175, 55, 0.1)',
                            border: '1px solid rgba(212, 175, 55, 0.3)',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '16px' }}>{st.value}</div>
                          <div style={{ color: '#cbd5e1', fontSize: '12px', marginTop: '4px' }}>{st.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Exhibit End / Continue Action Button (At the bottom of the scrollable content) */}
            <div className="gr-content-foot">
              <button type="button" className="gr-continue" onClick={onClose}>
                Kembali Menjelajah Museum
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
