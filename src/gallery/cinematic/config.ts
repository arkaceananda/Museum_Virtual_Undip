/**
 * The Museum Engine — Cinematic Intro Configuration & Palette
 *
 * Memperkenalkan Base Zone 1 beserta 5 pintu ruangan sub-bab secara berurutan
 * dengan sudut kamera yang mengarah halus ke setiap pintu dan penjelasan
 * ringkas-padat di pojok kiri bawah.
 */

import { EYE_HEIGHT, HALL, START_POSITION } from '../Zone1/layout'

export const INTRO_STORAGE_KEY = 'undip_cinematic_intro_seen'

export const CINEMATIC_PALETTE = {
  ink: '#09090B',
  inkPanel: 'rgba(9, 9, 11, 0.86)',
  paper: '#EDE6D6',
  accent: '#C8A25A',
  accentGlow: 'rgba(200, 162, 90, 0.35)',
  muted: '#8E877A',
  technical: '#5E9A93',
  technicalDim: 'rgba(94, 154, 147, 0.28)',
} as const

export type ChapterId =
  | 'prologue'
  | 'room1'
  | 'room2'
  | 'room3'
  | 'room4'
  | 'room5'
  | 'epilogue'

export interface ChapterConfig {
  id: ChapterId
  /** Nomor pintu (null untuk prolog/epilog, 1..5 untuk tiap pintu ruangan) */
  chapterNumber: number | null
  totalTechChapters: number
  title: string
  description: string
  telemetryLabel: string
  duration: number
  /** Titik kurva posisi kamera */
  cameraPoints: [number, number, number][]
  /** Titik kurva target pandang kamera (mengarah halus ke pintu) */
  lookAtPoints: [number, number, number][]
  fov: number
  reducedMotionPos: [number, number, number]
  reducedMotionLookAt: [number, number, number]
}

export const TOTAL_TECH_CHAPTERS = 5

const LEFT_DOOR_X = -(HALL.halfWidth - 0.04)
const RIGHT_DOOR_X = HALL.halfWidth - 0.04

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'prologue',
    chapterNumber: null,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Atrium Diponegoro',
    description:
      'Gerbang sejarah Universitas Diponegoro — Bermartabat dan Bermanfaat.',
    telemetryLabel: 'BASE ZONE 1 • GRAND ATRIUM',
    duration: 5.5,
    cameraPoints: [
      [0, 9.6, -12.0],
      [0, 7.4, -5.0],
      [0, 4.2, 3.5],
      [0, 2.5, 9.0],
    ],
    lookAtPoints: [
      [0, 9.9, -21.88],
      [0, 7.2, -18.0],
      [0, 3.6, -6.0],
      [0, 2.4, -2.0],
    ],
    fov: 54,
    reducedMotionPos: [0, 9.6, -12.0],
    reducedMotionLookAt: [0, 9.9, -21.88],
  },
  {
    id: 'room1',
    chapterNumber: 1,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Ruang Prakarsa — Undip For All',
    description:
      'Prasasti 8 Tokoh Pendiri dan cita-cita pendidikan tinggi untuk seluruh bangsa.',
    telemetryLabel: 'PINTU 01 • ERA PRAKARSA (1956)',
    duration: 4.8,
    cameraPoints: [
      [0, 2.5, 9.0],
      [-5.2, 2.6, 7.6],
      [-10.2, 2.65, 5.6],
      [-13.8, 2.7, 4.0],
    ],
    lookAtPoints: [
      [0, 2.4, -2.0],
      [-6.5, 3.0, 2.0],
      [LEFT_DOOR_X, 3.9, 3.6],
      [LEFT_DOOR_X, 4.2, 4.0],
    ],
    fov: 55,
    reducedMotionPos: [-13.8, 2.7, 4.0],
    reducedMotionLookAt: [LEFT_DOOR_X, 4.2, 4.0],
  },
  {
    id: 'room2',
    chapterNumber: 2,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Ruang Patriotisme Diponegoro',
    description:
      'Nilai jujur, berani, adil serta tonggak penegerian Universitas Diponegoro.',
    telemetryLabel: 'PINTU 02 • PENEGERIAN (1960)',
    duration: 4.8,
    cameraPoints: [
      [-13.8, 2.7, 4.0],
      [-13.8, 2.7, 0],
      [-13.8, 2.7, -4.0],
    ],
    lookAtPoints: [
      [LEFT_DOOR_X, 4.2, 4.0],
      [LEFT_DOOR_X, 4.2, -1.5],
      [LEFT_DOOR_X, 4.2, -4.0],
    ],
    fov: 55,
    reducedMotionPos: [-13.8, 2.7, -4.0],
    reducedMotionLookAt: [LEFT_DOOR_X, 4.2, -4.0],
  },
  {
    id: 'room3',
    chapterNumber: 3,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Ruang Dharma Kepemimpinan',
    description:
      'Jejak pengabdian para rektor dalam menjaga marwah Tri Dharma Perguruan Tinggi.',
    telemetryLabel: 'PINTU 03 • KEPEMIMPINAN REKTORAT',
    duration: 5.4,
    cameraPoints: [
      [-13.8, 2.7, -4.0],
      [-6.5, 2.7, -1.0],
      [4.5, 2.7, 0.8],
      [13.8, 2.7, 4.0],
    ],
    lookAtPoints: [
      [LEFT_DOOR_X, 4.2, -4.0],
      [-4.0, 3.4, -1.0],
      [5.5, 3.6, 1.5],
      [RIGHT_DOOR_X, 4.2, 4.0],
    ],
    fov: 55,
    reducedMotionPos: [13.8, 2.7, 4.0],
    reducedMotionLookAt: [RIGHT_DOOR_X, 4.2, 4.0],
  },
  {
    id: 'room4',
    chapterNumber: 4,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Ruang Widya Puraya',
    description:
      'Maket ikonik dan transformasi kawasan kampus dari Pleburan hingga Tembalang.',
    telemetryLabel: 'PINTU 04 • PLEBURAN–TEMBALANG',
    duration: 4.8,
    cameraPoints: [
      [13.8, 2.7, 4.0],
      [13.8, 2.7, 0],
      [13.8, 2.7, -4.0],
    ],
    lookAtPoints: [
      [RIGHT_DOOR_X, 4.2, 4.0],
      [RIGHT_DOOR_X, 4.2, -1.5],
      [RIGHT_DOOR_X, 4.2, -4.0],
    ],
    fov: 55,
    reducedMotionPos: [13.8, 2.7, -4.0],
    reducedMotionLookAt: [RIGHT_DOOR_X, 4.2, -4.0],
  },
  {
    id: 'room5',
    chapterNumber: 5,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Ruang Pernah Jaya, Tetap Jaya, Makin Jaya',
    description:
      'Milestone institusi, Muladi Dome, dan prestasi Undip tingkat nasional hingga dunia.',
    telemetryLabel: 'PINTU 05 • BALKON MEZZANINE LANTAI 2',
    duration: 5.6,
    cameraPoints: [
      [13.8, 2.7, -4.0],
      [12.8, 4.6, -9.0],
      [11.8, 6.4, -14.0],
      [11.2, 7.0, -18.0],
    ],
    lookAtPoints: [
      [RIGHT_DOOR_X, 4.2, -4.0],
      [RIGHT_DOOR_X, 5.2, -9.0],
      [RIGHT_DOOR_X, 6.4, -14.0],
      [RIGHT_DOOR_X, 6.8, -18.0],
    ],
    fov: 55,
    reducedMotionPos: [11.2, 7.0, -18.0],
    reducedMotionLookAt: [RIGHT_DOOR_X, 6.8, -18.0],
  },
  {
    id: 'epilogue',
    chapterNumber: null,
    totalTechChapters: TOTAL_TECH_CHAPTERS,
    title: 'Selamat Menjelajah',
    description:
      'Masuki ruang pameran di lantai dasar atau naik ke balkon Mezzanine lantai 2.',
    telemetryLabel: 'SIAP MENJELAJAH • ATRIUM UTAMA',
    duration: 5.2,
    cameraPoints: [
      [11.2, 7.0, -18.0],
      [5.5, 6.6, -11.5],
      [1.6, 3.8, 0.5],
      [START_POSITION[0], EYE_HEIGHT, START_POSITION[2]],
    ],
    lookAtPoints: [
      [RIGHT_DOOR_X, 6.8, -18.0],
      [0, 5.2, -10.0],
      [0, 2.4, -4.0],
      [0, EYE_HEIGHT, -8.0],
    ],
    fov: 56,
    reducedMotionPos: [START_POSITION[0], EYE_HEIGHT, START_POSITION[2]],
    reducedMotionLookAt: [0, EYE_HEIGHT, -8.0],
  },
]

export const TOTAL_INTRO_DURATION = CHAPTERS.reduce((sum, c) => sum + c.duration, 0)
