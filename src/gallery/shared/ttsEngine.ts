import { useEffect, useState } from 'react'

const TTS_ENABLED_KEY = 'undip_tts_accessibility_enabled'
const TTS_RATE_KEY = 'undip_tts_accessibility_rate'

export interface TTSSnapshot {
  isSupported: boolean
  isEnabled: boolean
  isSpeaking: boolean
  rate: number
}

export interface SpeakOptions {
  force?: boolean
  audioId?: string
}

type TTSListener = (snapshot: TTSSnapshot) => void

function readStoredEnabled(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(TTS_ENABLED_KEY) === 'true'
  } catch {
    return false
  }
}

function readStoredRate(): number {
  try {
    if (typeof window === 'undefined') return 1.0
    const parsed = Number(window.localStorage.getItem(TTS_RATE_KEY))
    return Number.isFinite(parsed) && parsed >= 0.7 && parsed <= 1.5 ? parsed : 1.0
  } catch {
    return 1.0
  }
}

function splitIntoChunks(text: string, maxLen = 180): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) return []

  const sentences = cleaned.split(/(?<=[.!?])\s+/)
  const chunks: string[] = []
  let buffer = ''

  for (const sentence of sentences) {
    if (buffer.length + sentence.length + 1 <= maxLen) {
      buffer = buffer ? `${buffer} ${sentence}` : sentence
    } else {
      if (buffer) chunks.push(buffer)
      if (sentence.length <= maxLen) {
        buffer = sentence
      } else {
        const parts = sentence.split(/(?<=,)\s+/)
        let sub = ''
        for (const p of parts) {
          if (sub.length + p.length + 1 <= maxLen) {
            sub = sub ? `${sub} ${p}` : p
          } else {
            if (sub) chunks.push(sub)
            sub = p
          }
        }
        buffer = sub
      }
    }
  }
  if (buffer) chunks.push(buffer)
  return chunks
}

class MuseumTTSEngine {
  private isEnabled = readStoredEnabled()
  private isSpeaking = false
  private rate = readStoredRate()
  private listeners = new Set<TTSListener>()
  private preferredVoice: SpeechSynthesisVoice | null = null
  private queueId = 0
  private currentAudio: HTMLAudioElement | null = null

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.pickIndonesianVoice()
      window.speechSynthesis.addEventListener('voiceschanged', this.pickIndonesianVoice)
    }
  }

  private pickIndonesianVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const voices = window.speechSynthesis.getVoices()
    if (!voices.length) return
    this.preferredVoice =
      voices.find((v) => v.lang.toLowerCase() === 'id-id') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('id')) ??
      null
  }

  isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      (typeof Audio !== 'undefined' || 'speechSynthesis' in window)
    )
  }

  getSnapshot(): TTSSnapshot {
    return {
      isSupported: this.isSupported(),
      isEnabled: this.isEnabled,
      isSpeaking: this.isSpeaking,
      rate: this.rate,
    }
  }

  private emit() {
    const snap = this.getSnapshot()
    this.listeners.forEach((fn) => fn(snap))
  }

  subscribe(listener: TTSListener): () => void {
    this.listeners.add(listener)
    listener(this.getSnapshot())
    return () => {
      this.listeners.delete(listener)
    }
  }

  setEnabled(next: boolean, announce = true) {
    this.isEnabled = next
    try {
      window.localStorage.setItem(TTS_ENABLED_KEY, String(next))
    } catch {
      // Ignore storage errors
    }

    if (!next) {
      this.stop()
    } else if (announce) {
      this.speak(
        'Mode aksesibilitas suara aktif. Narasi akan dibacakan otomatis saat Anda membuka panel informasi atau berpindah layar.',
        { force: true, audioId: 'tts-enabled' },
      )
    }
    this.emit()
  }

  toggleEnabled(): boolean {
    const next = !this.isEnabled
    this.setEnabled(next, true)
    return next
  }

  setRate(nextRate: number) {
    this.rate = Math.max(0.75, Math.min(1.5, nextRate))
    if (this.currentAudio) {
      this.currentAudio.playbackRate = this.rate
    }
    try {
      window.localStorage.setItem(TTS_RATE_KEY, String(this.rate))
    } catch {
      // Ignore storage errors
    }
    this.emit()
  }

  stop() {
    this.queueId += 1
    if (this.currentAudio) {
      this.currentAudio.pause()
      this.currentAudio.currentTime = 0
      this.currentAudio = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (this.isSpeaking) {
      this.isSpeaking = false
      this.emit()
    }
  }

  private speakViaWebSpeech(text: string, expectedQueueId: number) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.isSpeaking = false
      this.emit()
      return
    }

    const chunks = splitIntoChunks(text)
    if (!chunks.length) {
      this.isSpeaking = false
      this.emit()
      return
    }

    const speakNext = (index: number) => {
      if (expectedQueueId !== this.queueId) return
      if (index >= chunks.length) {
        this.isSpeaking = false
        this.emit()
        return
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index])
      utterance.lang = 'id-ID'
      utterance.rate = this.rate
      utterance.pitch = 1.0
      if (this.preferredVoice) {
        utterance.voice = this.preferredVoice
      }

      utterance.onend = () => {
        if (expectedQueueId !== this.queueId) return
        speakNext(index + 1)
      }

      utterance.onerror = () => {
        if (expectedQueueId !== this.queueId) return
        this.isSpeaking = false
        this.emit()
      }

      window.speechSynthesis.speak(utterance)
    }

    speakNext(0)
  }

  speak(text: string, options?: SpeakOptions) {
    if (!this.isSupported()) return
    if (!options?.force && !this.isEnabled) return
    if (!text.trim() && !options?.audioId) return

    this.stop()
    const currentQueueId = this.queueId
    this.isSpeaking = true
    this.emit()

    if (options?.audioId && typeof Audio !== 'undefined') {
      const audio = new Audio(`/audio/tts/${encodeURIComponent(options.audioId)}.mp3`)
      audio.playbackRate = this.rate
      this.currentAudio = audio

      audio.onended = () => {
        if (currentQueueId !== this.queueId) return
        this.currentAudio = null
        this.isSpeaking = false
        this.emit()
      }

      audio.onerror = () => {
        if (currentQueueId !== this.queueId) return
        this.currentAudio = null
        if (text.trim()) {
          this.speakViaWebSpeech(text, currentQueueId)
        } else {
          this.isSpeaking = false
          this.emit()
        }
      }

      audio.play().catch(() => {
        if (currentQueueId !== this.queueId) return
        this.currentAudio = null
        if (text.trim()) {
          this.speakViaWebSpeech(text, currentQueueId)
        } else {
          this.isSpeaking = false
          this.emit()
        }
      })
      return
    }

    this.speakViaWebSpeech(text, currentQueueId)
  }
}

export const ttsEngine = new MuseumTTSEngine()

export function useTTSState(): TTSSnapshot {
  const [snapshot, setSnapshot] = useState<TTSSnapshot>(() => ttsEngine.getSnapshot())

  useEffect(() => {
    return ttsEngine.subscribe(setSnapshot)
  }, [])

  return snapshot
}
