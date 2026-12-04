/**
 * Museum Virtual Undip — Master Zone Registry
 * Titik masuk utama modular untuk seluruh zona pameran museum virtual.
 */
export { MasterMuseum, ZONES_DATA } from './MasterMuseum'
export { ZoneTransitionLoader } from './shared/ZoneTransitionLoader'
export { useZoneTransition } from './shared/useZoneTransition'
export type {
  ZoneDisplayInfo,
  ZoneTransitionPhase,
  ZoneTransitionLoaderProps,
} from './shared/ZoneTransitionLoader'
