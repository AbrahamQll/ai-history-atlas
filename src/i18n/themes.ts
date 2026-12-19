export type ThemeId = 'parchment' | 'obsidian' | 'swiss' | 'botanical' | 'porcelain';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  tagline: string;
  swatches: [string, string, string]; // [bg, accent, secondary]
  colorScheme: 'light' | 'dark';
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'parchment',
    name: 'Archival Folio',
    tagline: 'Warm cotton rag paper, vermilion rubric & Prussian blue',
    swatches: ['#f6f1e7', '#9a2a2a', '#1b4965'],
    colorScheme: 'light',
  },
  {
    id: 'obsidian',
    name: 'Observatory',
    tagline: 'Deep graphite night, burnished brass & celadon teal',
    swatches: ['#0d1117', '#d4a259', '#58b3a6'],
    colorScheme: 'dark',
  },
  {
    id: 'swiss',
    name: 'Bauhaus Grid',
    tagline: 'Gallery white, stark hairline rules & signal red',
    swatches: ['#fafafa', '#d92b2b', '#0a4aa6'],
    colorScheme: 'light',
  },
  {
    id: 'botanical',
    name: 'Herbarium',
    tagline: 'Sage linen paper, antique ochre & library pine',
    swatches: ['#edf1eb', '#9d641d', '#285943'],
    colorScheme: 'light',
  },
  {
    id: 'porcelain',
    name: 'Indigo Print',
    tagline: 'Rice-paper alabaster, cobalt ink & cinnabar seal',
    swatches: ['#f2f5f9', '#1b4b8a', '#b43a2f'],
    colorScheme: 'light',
  },
];

export const DEFAULT_THEME: ThemeId = 'parchment';
