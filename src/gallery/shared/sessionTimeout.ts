const PRELOADER_LAST_ACTIVE_KEY = 'undip_preloader_last_active_at'
const INTRO_STORAGE_KEY = 'undip_cinematic_intro_seen_v1'
const SESSION_PRELOADER_KEY = 'undip_session_preloader_completed'

export const SESSION_IDLE_TIMEOUT_MS = 30 * 60 * 1000 // 30 menit

export function hasValidPreloaderSession(): boolean {
  try {
    if (typeof window === 'undefined') return false
    const raw = window.localStorage.getItem(PRELOADER_LAST_ACTIVE_KEY)
    if (!raw) return false
    const lastActive = Number(raw)
    if (!Number.isFinite(lastActive)) return false

    const elapsed = Date.now() - lastActive
    if (elapsed >= SESSION_IDLE_TIMEOUT_MS) {
      clearPreloaderSession()
      return false
    }
    return true
  } catch {
    return false
  }
}

export function touchPreloaderSession(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(PRELOADER_LAST_ACTIVE_KEY, String(Date.now()))
      window.sessionStorage.setItem(SESSION_PRELOADER_KEY, 'true')
    }
  } catch {
    // Ignore storage restriction errors
  }
}

export function clearPreloaderSession(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(PRELOADER_LAST_ACTIVE_KEY)
      window.localStorage.removeItem(INTRO_STORAGE_KEY)
      window.sessionStorage.removeItem(SESSION_PRELOADER_KEY)
    }
  } catch {
    // Ignore storage restriction errors
  }
}
