'use client';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { MIMOSA_PRESETS, MimosaLookPreset } from '@/data/presets';

export type ThemeId = 'dark' | 'light' | 'olive' | 'oled';
export type AspectId = '16:9' | '2.39:1' | '1.85:1' | '4:3' | '9:16';

export interface TimelineClip {
  id: string;
  mediaId: string | null;
  track: 'T1' | 'V2' | 'V1' | 'A1' | 'A2';
  label: string;
  start: number;
  duration: number;
  inPoint: number;
  speed: number;
  opacity: number;
}

interface EditorState {
  projectName: string;
  theme: ThemeId;
  aspect: AspectId;
  previewScale: 1 | 0.5 | 0.25;
  playhead: number;
  activePresetId: string | null;
  intensity: number;
  clips: TimelineClip[];
  selectedClipId: string | null;
  setTheme: (theme: ThemeId) => void;
  setAspect: (aspect: AspectId) => void;
  setPreviewScale: (scale: 1 | 0.5 | 0.25) => void;
  applyPreset: (id: string) => void;
  splitAtPlayhead: () => void;
  getActivePreset: () => MimosaLookPreset | undefined;
}

export const useEditorStore = create<EditorState>()(
  immer((set, get) => ({
    projectName: 'Sunset Bowl',
    theme: 'dark',
    aspect: '16:9',
    previewScale: 1,
    playhead: 0,
    activePresetId: 'skate_califa96',
    intensity: 0.85,
    clips: [
      { id: 'c1', mediaId: 'skate', track: 'V1', label: 'Sunset Bowl A-Roll', start: 0, duration: 8, inPoint: 0, speed: 1, opacity: 1 },
      { id: 'c2', mediaId: 'surf', track: 'V1', label: 'Swell Matinal', start: 8, duration: 8, inPoint: 0, speed: 1, opacity: 1 },
      { id: 'c3', mediaId: 'noir', track: 'V1', label: 'Chuva e Tungstênio', start: 16, duration: 8, inPoint: 0, speed: 1, opacity: 1 },
    ],
    selectedClipId: 'c1',
    setTheme: (theme) => set((s) => { s.theme = theme; }),
    setAspect: (aspect) => set((s) => { s.aspect = aspect; }),
    setPreviewScale: (previewScale) => set((s) => { s.previewScale = previewScale; }),
    applyPreset: (id) => set((s) => {
      const p = MIMOSA_PRESETS.find((x) => x.id === id);
      if (p) { s.activePresetId = p.id; s.intensity = p.defaultIntensity; }
    }),
    splitAtPlayhead: () => set((s) => {
      const target = s.clips.find((c) => s.playhead > c.start + 0.15 && s.playhead < c.start + c.duration - 0.15);
      if (!target) return;
      const d1 = s.playhead - target.start;
      const d2 = target.duration - d1;
      target.duration = d1;
      s.clips.push({ ...target, id: `c_${Date.now()}`, start: s.playhead, duration: d2, inPoint: target.inPoint + d1 });
    }),
    getActivePreset: () => MIMOSA_PRESETS.find((x) => x.id === get().activePresetId),
  }))
);
