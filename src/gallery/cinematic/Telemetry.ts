/**
 * Real-Time Telemetry Collector for Cinematic Intro
 *
 * Extracts authentic runtime metrics directly from WebGLRenderer.info
 * paired with each Museum Zone's real architecture & metadata.
 */

import * as THREE from 'three'
import type { ChapterId } from './config'

export interface TelemetrySnapshot {
  chapterId: ChapterId
  primaryValue: string
  secondaryValue: string
}

export interface LiveEngineMetrics {
  fps?: number
  drawCalls?: number
}

export function formatTelemetryForChapter(
  chapterId: ChapterId,
  gl: THREE.WebGLRenderer,
  _metrics?: LiveEngineMetrics,
): TelemetrySnapshot {
  const render = gl.info.render
  const mem = gl.info.memory

  switch (chapterId) {
    case 'prologue':
      return {
        chapterId,
        primaryValue: `3 Zona Sejarah & Masa Depan Undip`,
        secondaryValue: `${mem.geometries} geometries • ${mem.textures} textures`,
      }

    case 'room1':
      return {
        chapterId,
        primaryValue: `8 Tokoh Founders & Akta Yayasan 1956`,
        secondaryValue: `Balai Prakarsa Diponegoro • Pintu 01`,
      }

    case 'room2':
      return {
        chapterId,
        primaryValue: `Keppres Penegerian 1960 & PP No. 7/1961`,
        secondaryValue: `Mandala Kedaulatan Ilmu • Pintu 02`,
      }

    case 'room3':
      return {
        chapterId,
        primaryValue: `Kepemimpinan Rektorat Undip`,
        secondaryValue: `Sasana Pamong Dharma • Pintu 03`,
      }

    case 'room4':
      return {
        chapterId,
        primaryValue: `Maket Ikonik • Pleburan – Tembalang`,
        secondaryValue: `Karya Buana Tembalang • Pintu 04`,
      }

    case 'room5':
      return {
        chapterId,
        primaryValue: `Milestone & Prestasi Nasional–Dunia`,
        secondaryValue: `Puncak Jayawijaya Diponegoro • Pintu 05`,
      }

    case 'epilogue':
      return {
        chapterId,
        primaryValue: `Titik Pemunculan Karakter`,
        secondaryValue: `Model Teroptimasi • ${render.triangles.toLocaleString()} tris`,
      }

    default:
      return {
        chapterId,
        primaryValue: `Museum Virtual Undip`,
        secondaryValue: `Eksplorasi Interaktif 3D`,
      }
  }
}
