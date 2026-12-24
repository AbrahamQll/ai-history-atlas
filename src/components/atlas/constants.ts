import type { UIStrings, SectionStrings } from '../../i18n/loader';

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

export type AtlasUI = UIStrings;
export type AtlasSections = SectionStrings;

export const LINEAGES = [
  { id: 'formal-logic', label: 'Formal Logic', color: '#9a2a2a', desc: 'Rules, syllogisms, predicate calculus & proof' },
  { id: 'linguistics', label: 'Linguistics', color: '#6b4e71', desc: 'Generative grammar, semantics & language tests' },
  { id: 'automata', label: 'Automata', color: '#a0522d', desc: 'Mechanical bodies, robotics & self-acting tools' },
  { id: 'control', label: 'Control / RL', color: '#2a6f68', desc: 'Feedback loops, cybernetics & reward optimization' },
  { id: 'computation', label: 'Computation', color: '#1b4965', desc: 'Algorithms, engines, relays & universality' },
  { id: 'info-theory', label: 'Info & Probability', color: '#8a5a00', desc: 'Bayes, entropy, data & uncertainty modeling' },
  { id: 'neural', label: 'Neural Nets', color: '#4a5d23', desc: 'Threshold neurons, backprop & deep learning' },
] as const;

export type LineageId = (typeof LINEAGES)[number]['id'];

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

export type EraId = (typeof ERAS)[number]['id'];

export interface YearFormatLabels {
  bce: string;
  ce: string;
  bcCompact: string;
}

export function formatYear(year: number, compact = false, labels?: YearFormatLabels): string {
  const bce = labels?.bce ?? 'BCE';
  const ce = labels?.ce ?? 'CE';
  const bcCompact = labels?.bcCompact ?? 'BC';
  if (year < 0) {
    return compact ? `${Math.abs(year)}${bcCompact}` : `${Math.abs(year)} ${bce}`;
  }
  return compact ? `${year}` : `${year} ${ce}`;
}

export function localizeRegion(region: string, regionsMap?: Record<string, string>): string {
  if (!regionsMap) return region;
  return regionsMap[region] ?? region;
}
