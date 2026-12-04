import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, useGLTF } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import museumPreviewImg from '../../assets/hero.png'
import { AVATAR_DISPLAY_NAMES, AVATAR_MODEL_PATHS, type AvatarGender } from './RobloxAvatar'
import { ttsEngine } from './ttsEngine'
import { WebGLErrorBoundary } from './WebGLErrorBoundary'
import { museumAudio } from '../audio'
import { useGraphicsQuality } from '../graphics'
import './characterSelect.css'

interface CharacterSelectScreenProps {
  onSelect: (avatar: AvatarGender) => void
}

interface PreviewAvatarProps {
  avatarId: AvatarGender
  positionX: number
  isSelected: boolean
  isHovered: boolean
  onHoverChange: (hovered: boolean) => void
  onPick: () => void
  entranceTrigger: number
}

const ENTRANCE_DURATION = 0.95
const CLOCKWISE_SPIN_SPEED = 0.45
const BASE_PREVIEW_SCALE = 0.78
const PREVIEW_POS_Y = -0.78

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function PreviewAvatarModel({
  avatarId,
  positionX,
  isSelected,
  isHovered,
  onHoverChange,
  onPick,
  entranceTrigger,
}: PreviewAvatarProps) {
  const outerGroupRef = useRef<THREE.Group>(null)
  const spinGroupRef = useRef<THREE.Group>(null)
  const elapsedRef = useRef(0)
  const entranceDoneRef = useRef(false)

  const gltf = useGLTF(AVATAR_MODEL_PATHS[avatarId], '/draco/')

  const { clonedScene, materials } = useMemo(() => {
    const clone = SkeletonUtils.clone(gltf.scene)
    const clonedMats: THREE.Material[] = []

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true

        const origMat = mesh.material
        if (Array.isArray(origMat)) {
          const nextMats = origMat.map((m) => {
            const cm = m.clone()
            cm.transparent = true
            cm.opacity = 0
            clonedMats.push(cm)
            return cm
          })
          mesh.material = nextMats
        } else if (origMat) {
          const cm = origMat.clone()
          cm.transparent = true
          cm.opacity = 0
          clonedMats.push(cm)
          mesh.material = cm
        }
      }
    })

    return { clonedScene: clone, materials: clonedMats }
  }, [gltf.scene])

  // Putar animasi Idle bawaan model di-drive oleh useFrame
  const mixerRef = useRef<THREE.AnimationMixer | null>(null)
  useEffect(() => {
    const mixer = new THREE.AnimationMixer(clonedScene)
    mixerRef.current = mixer
    const idleClip =
      gltf.animations.find((clip) => clip.name.toLowerCase().startsWith('idle')) ??
      gltf.animations[0] ??
      null

    const action = idleClip ? mixer.clipAction(idleClip) : null
    if (action) {
      action.reset().play()
    }

    return () => {
      mixer.stopAllAction()
      mixer.uncacheRoot(clonedScene)
      mixerRef.current = null
    }
  }, [clonedScene, gltf.animations])

  // Reset animasi masuk ketika kedua model sudah siap bersamaan
  useEffect(() => {
    elapsedRef.current = 0
    entranceDoneRef.current = false
  }, [entranceTrigger])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    mixerRef.current?.update(dt)

    // 1. Animasi muncul bersamaan: fade-in dari bawah + scale kecil -> 1
    if (!entranceDoneRef.current) {
      elapsedRef.current = Math.min(elapsedRef.current + dt, ENTRANCE_DURATION)
      const progress = easeOutCubic(elapsedRef.current / ENTRANCE_DURATION)

      if (outerGroupRef.current) {
        const targetHoverScale =
          BASE_PREVIEW_SCALE * (isSelected ? 1.07 : isHovered ? 1.04 : 1.0)
        const currentScale = THREE.MathUtils.lerp(0.12, targetHoverScale, progress)
        outerGroupRef.current.scale.setScalar(currentScale)
        outerGroupRef.current.position.y = THREE.MathUtils.lerp(-1.25, PREVIEW_POS_Y, progress)
      }

      for (const mat of materials) {
        mat.opacity = progress
      }

      if (elapsedRef.current >= ENTRANCE_DURATION) {
        entranceDoneRef.current = true
        for (const mat of materials) {
          mat.transparent = false
          mat.opacity = 1
          mat.needsUpdate = true
        }
      }
    } else if (outerGroupRef.current) {
      const targetScale = BASE_PREVIEW_SCALE * (isSelected ? 1.07 : isHovered ? 1.04 : 1.0)
      const nextScale = THREE.MathUtils.lerp(outerGroupRef.current.scale.x, targetScale, dt * 8)
      outerGroupRef.current.scale.setScalar(nextScale)
      outerGroupRef.current.position.y = PREVIEW_POS_Y
    }

    // 2. Berputar pelan searah jarum jam (clockwise dilihat dari atas / depan)
    if (spinGroupRef.current) {
      spinGroupRef.current.rotation.y -= dt * CLOCKWISE_SPIN_SPEED
    }
  })

  return (
    <group
      ref={outerGroupRef}
      position={[positionX, -2.2, 0]}
      scale={0.15}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHoverChange(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        onHoverChange(false)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        onPick()
      }}
    >
      <group ref={spinGroupRef}>
        <primitive object={clonedScene} />
      </group>
      {/* Ring penanda di bawah kaki karakter terpilih */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[0.56, 0.64, 48]} />
        <meshBasicMaterial
          color={isSelected ? '#d4af37' : '#ffffff'}
          transparent
          opacity={isSelected ? 0.85 : isHovered ? 0.4 : 0.16}
        />
      </mesh>
    </group>
  )
}

function CharacterSelectScene({
  selectedAvatar,
  hoveredAvatar,
  onHoverChange,
  onSelectAvatar,
}: {
  selectedAvatar: AvatarGender
  hoveredAvatar: AvatarGender | null
  onHoverChange: (avatar: AvatarGender | null) => void
  onSelectAvatar: (avatar: AvatarGender) => void
}) {
  const [entranceTrigger] = useState(() => Date.now())

  return (
    <>
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#e2e8f0', '#334155', 0.75]} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} castShadow />
      <directionalLight position={[-3, 3, -2]} intensity={0.7} color="#ffdba1" />

      <PreviewAvatarModel
        avatarId="male"
        positionX={-1.15}
        isSelected={selectedAvatar === 'male'}
        isHovered={hoveredAvatar === 'male'}
        onHoverChange={(h) => onHoverChange(h ? 'male' : null)}
        onPick={() => onSelectAvatar('male')}
        entranceTrigger={entranceTrigger}
      />

      <PreviewAvatarModel
        avatarId="female"
        positionX={1.15}
        isSelected={selectedAvatar === 'female'}
        isHovered={hoveredAvatar === 'female'}
        onHoverChange={(h) => onHoverChange(h ? 'female' : null)}
        onPick={() => onSelectAvatar('female')}
        entranceTrigger={entranceTrigger}
      />

      <ContactShadows position={[0, PREVIEW_POS_Y, 0]} opacity={0.45} scale={8} blur={2.2} far={3} />
    </>
  )
}

export function CharacterSelectScreen({ onSelect }: CharacterSelectScreenProps) {
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarGender>('male')
  const [hoveredAvatar, setHoveredAvatar] = useState<AvatarGender | null>(null)
  const [isExiting, setIsExiting] = useState(false)
  const { quality, setQuality } = useGraphicsQuality()

  useEffect(() => {
    ttsEngine.speak(
      'Selamat datang di Museum Virtual Universitas Diponegoro. Silakan pilih karakter pengunjung: Dipo atau Dipa, lalu tekan tombol Masuk ke Museum.',
      { audioId: 'char-select-welcome' },
    )
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  const handleSelectWithTTS = (avatar: AvatarGender) => {
    museumAudio.unlock()
    museumAudio.playUiClick()
    setSelectedAvatar(avatar)
    ttsEngine.speak(
      avatar === 'male'
        ? 'Karakter Dipo, batik dan peci dipilih.'
        : 'Karakter Dipa, batik kebaya dipilih.',
      { audioId: avatar === 'male' ? 'char-select-male' : 'char-select-female' },
    )
  }

  const handleConfirm = () => {
    if (isExiting) return
    museumAudio.unlock()
    museumAudio.playUiClick()
    museumAudio.startBgm()
    ttsEngine.speak('Memasuki pratinjau loading Museum Virtual Undip.', {
      audioId: 'char-select-enter',
    })
    setIsExiting(true)
    setTimeout(() => {
      onSelect(selectedAvatar)
    }, 520)
  }

  return (
    <div className={`char-select-root ${isExiting ? 'is-exiting' : ''}`}>
      <div
        className="char-select-bg"
        style={{ backgroundImage: `url(${museumPreviewImg})` }}
      />
      <div className="char-select-overlay" />

      <header className="char-select-header">
        <span className="char-select-badge">Museum Virtual Universitas Diponegoro</span>
        <h1 className="char-select-title">Pilih Karakter Pengunjung</h1>
        <p className="char-select-subtitle">
          Tentukan avatar batik Anda sebelum memasuki tur virtual museum
        </p>
      </header>

      <div className="char-select-canvas-wrap">
        <WebGLErrorBoundary fallbackTitle="Pratinjau 3D Karakter Tidak Tersedia">
          <Canvas
            camera={{ position: [0, 0.35, 4.4], fov: 40 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
          >
            <Suspense fallback={null}>
              <CharacterSelectScene
                selectedAvatar={selectedAvatar}
                hoveredAvatar={hoveredAvatar}
                onHoverChange={setHoveredAvatar}
                onSelectAvatar={handleSelectWithTTS}
              />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      <footer className="char-select-footer">
        <div className="char-select-cards">
          <button
            type="button"
            className={`char-select-card ${selectedAvatar === 'male' ? 'is-selected' : ''}`}
            onClick={() => handleSelectWithTTS('male')}
            onMouseEnter={() => {
              setHoveredAvatar('male')
              museumAudio.unlock()
              museumAudio.playHover()
            }}
            onMouseLeave={() => setHoveredAvatar(null)}
          >
            <span className="char-select-card-label">{AVATAR_DISPLAY_NAMES.male}</span>
            <span className="char-select-card-desc">Laki-laki &middot; Batik &amp; Peci</span>
          </button>

          <button
            type="button"
            className={`char-select-card ${selectedAvatar === 'female' ? 'is-selected' : ''}`}
            onClick={() => handleSelectWithTTS('female')}
            onMouseEnter={() => {
              setHoveredAvatar('female')
              museumAudio.unlock()
              museumAudio.playHover()
            }}
            onMouseLeave={() => setHoveredAvatar(null)}
          >
            <span className="char-select-card-label">{AVATAR_DISPLAY_NAMES.female}</span>
            <span className="char-select-card-desc">Perempuan &middot; Batik Kebaya</span>
          </button>
        </div>

        <div className="char-select-gfx-bar" role="group" aria-label="Pilih Kualitas Grafis">
          <span className="char-select-gfx-label">Grafis:</span>
          <button
            type="button"
            className={`char-select-gfx-btn ${quality === 'high' ? 'is-active' : ''}`}
            onClick={() => {
              museumAudio.unlock()
              museumAudio.playUiClick()
              setQuality('high')
            }}
            aria-pressed={quality === 'high'}
          >
            Tinggi (Detail)
          </button>
          <button
            type="button"
            className={`char-select-gfx-btn ${quality === 'low' ? 'is-active' : ''}`}
            onClick={() => {
              museumAudio.unlock()
              museumAudio.playUiClick()
              setQuality('low')
            }}
            aria-pressed={quality === 'low'}
          >
            Rendah (Ringan)
          </button>
        </div>

        <button
          type="button"
          className="char-select-enter-btn"
          onClick={handleConfirm}
        >
          Masuk ke Museum ({AVATAR_DISPLAY_NAMES[selectedAvatar]})
        </button>
      </footer>
    </div>
  )
}
