import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { HallBounds } from './thirdPersonCamera'

export interface FrameCameraFocusTarget {
  position: THREE.Vector3
  lookAt: THREE.Vector3
}

export interface FrameFocusOptions {
  distance?: number
  minDistance?: number
  maxDistance?: number
}

export type FrameFocusPhase = 'idle' | 'focusing' | 'focused' | 'returning'

const FOCUS_DURATION = 1.45
const RETURN_DURATION = 0.95

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Extracts the clickable frame Object3D from an R3F pointer/click event or direct Object3D reference.
 */
export function resolveFrameObject(
  source?: ThreeEvent<MouseEvent> | THREE.Object3D | null,
): THREE.Object3D | null {
  if (!source) return null
  if (source instanceof THREE.Object3D) return source
  if ('eventObject' in source && source.eventObject instanceof THREE.Object3D) {
    return source.eventObject
  }
  if ('object' in source && source.object instanceof THREE.Object3D) {
    return source.object
  }
  return null
}

/**
 * Computes a camera pose positioned squarely and parallel in front of any 3D frame/exhibit.
 * Uses the frame's world-space bounding box center and local +Z front normal.
 */
export function computeFrameCameraFocus(
  object: THREE.Object3D,
  bounds?: HallBounds,
  options?: FrameFocusOptions,
): FrameCameraFocusTarget {
  object.updateWorldMatrix(true, false)

  const box = new THREE.Box3().setFromObject(object)
  const center = new THREE.Vector3()
  const size = new THREE.Vector3()

  if (box.isEmpty()) {
    object.getWorldPosition(center)
    size.set(1.4, 1.4, 0.2)
  } else {
    box.getCenter(center)
    box.getSize(size)
  }

  const quat = new THREE.Quaternion()
  object.getWorldQuaternion(quat)

  const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(quat).normalize()

  // Handle horizontal displays (e.g. vitrines / pedestals) vs vertical wall frames
  if (Math.abs(forward.y) > 0.7) {
    forward.set(0, 0.72, 0.72).applyQuaternion(quat).normalize()
  } else {
    forward.y = 0
    if (forward.lengthSq() < 1e-4) {
      forward.set(0, 0, 1)
    } else {
      forward.normalize()
    }
  }

  const maxDim = Math.max(size.x, size.y, 1.0)
  const minDist = options?.minDistance ?? 1.75
  const maxDist = options?.maxDistance ?? 3.3
  const dist = options?.distance ?? THREE.MathUtils.clamp(maxDim * 1.4, minDist, maxDist)

  const camPos = center.clone().addScaledVector(forward, dist)
  camPos.y = Math.max(0.85, camPos.y)

  if (bounds) {
    const pad = 0.2
    camPos.x = THREE.MathUtils.clamp(camPos.x, bounds.minX - pad, bounds.maxX + pad)
    camPos.z = THREE.MathUtils.clamp(camPos.z, bounds.minZ - pad, bounds.maxZ + pad)
  }

  return {
    position: camPos,
    lookAt: center,
  }
}

/**
 * Reusable frame-by-frame camera animator for gliding smoothly to face a frame
 * while keeping the player avatar stationary, then gliding back on close.
 */
export class FrameFocusAnimator {
  phase: FrameFocusPhase = 'idle'

  private elapsed = 0
  private startPos = new THREE.Vector3()
  private startLook = new THREE.Vector3()
  private targetPos = new THREE.Vector3()
  private targetLook = new THREE.Vector3()
  private currentLook = new THREE.Vector3()
  private onArrived: (() => void) | null = null
  private arrivedCalled = false

  startFocus(
    currentCamPos: THREE.Vector3,
    currentLookAt: THREE.Vector3,
    target: FrameCameraFocusTarget,
    onArrived: () => void,
  ): void {
    this.startPos.copy(currentCamPos)
    this.startLook.copy(this.phase !== 'idle' ? this.currentLook : currentLookAt)
    this.targetPos.copy(target.position)
    this.targetLook.copy(target.lookAt)
    this.elapsed = 0
    this.onArrived = onArrived
    this.arrivedCalled = false
    this.phase = 'focusing'
  }

  startReturn(currentCamPos: THREE.Vector3): void {
    if (this.phase === 'idle' || this.phase === 'returning') return
    this.startPos.copy(currentCamPos)
    this.startLook.copy(this.currentLook)
    this.elapsed = 0
    this.onArrived = null
    this.phase = 'returning'
  }

  reset(): void {
    this.phase = 'idle'
    this.elapsed = 0
    this.onArrived = null
    this.arrivedCalled = false
  }

  /**
   * Advances the animation. Returns true when this animator is controlling the camera.
   */
  step(
    dt: number,
    camera: THREE.Camera,
    restCamPos: THREE.Vector3,
    restLookAt: THREE.Vector3,
  ): boolean {
    if (this.phase === 'idle') return false

    const instant = prefersReducedMotion()

    if (this.phase === 'focusing') {
      this.elapsed += dt
      const rawT = instant ? 1 : Math.min(1, this.elapsed / FOCUS_DURATION)
      const eased = easeInOutQuart(rawT)

      camera.position.lerpVectors(this.startPos, this.targetPos, eased)
      this.currentLook.lerpVectors(this.startLook, this.targetLook, eased)
      camera.lookAt(this.currentLook)

      if (rawT >= 1) {
        this.phase = 'focused'
        if (!this.arrivedCalled) {
          this.arrivedCalled = true
          this.onArrived?.()
        }
      }
      return true
    }

    if (this.phase === 'focused') {
      camera.position.copy(this.targetPos)
      this.currentLook.copy(this.targetLook)
      camera.lookAt(this.currentLook)
      return true
    }

    // phase === 'returning'
    this.elapsed += dt
    const rawT = instant ? 1 : Math.min(1, this.elapsed / RETURN_DURATION)
    const eased = easeInOutCubic(rawT)

    camera.position.lerpVectors(this.startPos, restCamPos, eased)
    this.currentLook.lerpVectors(this.startLook, restLookAt, eased)
    camera.lookAt(this.currentLook)

    if (rawT >= 1) {
      this.phase = 'idle'
    }
    return true
  }
}
