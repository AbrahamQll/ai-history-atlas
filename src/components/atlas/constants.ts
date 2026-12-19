export interface AtlasEvent {
  id: string;
  yearStart: number;
  era: string;
  region: string;
  figure?: string;
  lifespan?: string;
  initials?: string;
  lineages: string[];
  coords: [number, number];
  primarySourceUrl: string;
  secondaryLinks?: Array<{ label: string; url: string }>;
  citation?: string;
  formula?: string;
  imageUrl?: string;
}

export interface EventTextItem {
  title: string;
  displayDate: string;
  summary: string;
  quote?: string;
  whyItMatters: string;
  misconceptionCheck?: string;
  isFallback?: boolean;
}

export interface AtlasUI {
  siteTitle: string;
  brandEyebrow: string;
  brandTitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  tabOverview: string;
  tabEssay: string;
  tabAtlas: string;
  tabCatalogue: string;
  tabLabs: string;
  tabSources: string;
  searchPlaceholder: string;
  quickSearch: string;
  themeLabel: string;
  languageLabel: string;
  allEras: string;
  allLineages: string;
  whyItMatters: string;
  misconceptionCheck: string;
  primarySource: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  localizedSuffix: string;
  fallbackBadge: string;
  translationNotice: string;
  footerLine: string;
  footerStats: string;
}

export const LINEAGES = [
  { id: 'formal-logic', label: 'Formal Logic', color: '#9a2a2a', desc: 'Rules, syllogisms, predicate calculus & proof' },
  { id: 'linguistics', label: 'Linguistics', color: '#6b4e71', desc: 'Generative grammar, semantics & language tests' },
  { id: 'automata', label: 'Automata', color: '#a0522d', desc: 'Mechanical bodies, robotics & self-acting tools' },
  { id: 'control', label: 'Control / RL', color: '#2a6f68', desc: 'Feedback loops, cybernetics & reward optimization' },
  { id: 'computation', label: 'Computation', color: '#1b4965', desc: 'Algorithms, engines, relays & universality' },
  { id: 'info-theory', label: 'Info & Probability', color: '#8a5a00', desc: 'Bayes, entropy, data & uncertainty modeling' },
  { id: 'neural', label: 'Neural Nets', color: '#4a5d23', desc: 'Threshold neurons, backprop & deep learning' },
] as const;

export const LINEAGE_COLOR: Record<string, string> = Object.fromEntries(
  LINEAGES.map((l) => [l.id, l.color])
);

export const ERAS = [
  { id: 'all', label: 'All Eras', range: '800 BCE–2026' },
  { id: 'antiquity', label: 'Antiquity', range: 'c. 800 BCE–200 CE' },
  { id: 'medieval', label: 'Medieval', range: '500–1308 CE' },
  { id: 'early-modern', label: 'Early Modern & 19th c.', range: '1637–1879' },
  { id: 'foundations', label: 'Formal Foundations', range: '1931–1950' },
  { id: 'classical', label: 'Classical & Winters', range: '1951–1989' },
  { id: 'statistical', label: 'Statistical ML', range: '1997–2009' },
  { id: 'modern', label: 'Deep Learning & Frontier', range: '2012–2026' },
] as const;

export function formatYear(year: number, compact = false): string {
  if (year < 0) {
    return compact ? `${Math.abs(year)}BC` : `${Math.abs(year)} BCE`;
  }
  return compact ? `${year}` : `${year} CE`;
}
