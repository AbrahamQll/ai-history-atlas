import type { Locale } from './config';
import enUI from './ui/en.json';
import faUI from './ui/fa.json';
import arUI from './ui/ar.json';
import deUI from './ui/de.json';
import nlUI from './ui/nl.json';
import enSections from './sections/en.json';
import enEvents from './events/en.json';
import faEvents from './events/fa.json';
import arEvents from './events/ar.json';
import deEvents from './events/de.json';
import nlEvents from './events/nl.json';

export type UIStrings = typeof enUI;
export type SectionStrings = typeof enSections;
export type EventText = {
  title: string;
  displayDate: string;
  summary: string;
  quote?: string;
  whyItMatters: string;
  misconceptionCheck?: string;
};

// Static glob imports allow newly added locale JSON files (e.g., fr.json) to register cleanly
const extraUIGlob = import.meta.glob('./ui/*.json', { eager: true, import: 'default' }) as Record<string, Partial<UIStrings>>;
const extraSectionsGlob = import.meta.glob('./sections/*.json', { eager: true, import: 'default' }) as Record<string, Partial<SectionStrings>>;
const extraEventsGlob = import.meta.glob('./events/*.json', { eager: true, import: 'default' }) as Record<string, Record<string, EventText>>;

function pickFromGlob<T>(glob: Record<string, T>, locale: Locale): T | undefined {
  for (const [key, value] of Object.entries(glob)) {
    if (key.endsWith(`/${locale}.json`)) return value;
  }
  return undefined;
}

const uiMap: Partial<Record<Locale, Partial<UIStrings>>> = {
  en: enUI,
  fa: faUI,
  ar: arUI,
  de: deUI,
  nl: nlUI,
};

const eventMap: Partial<Record<Locale, Record<string, EventText>>> = {
  en: enEvents as Record<string, EventText>,
  fa: faEvents as Record<string, EventText>,
  ar: arEvents as Record<string, EventText>,
  de: deEvents as Record<string, EventText>,
  nl: nlEvents as Record<string, EventText>,
};

function deepMerge<T>(base: T, override: unknown): T {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return (override !== undefined ? override : base) as T;
  }
  if (!base || typeof base !== 'object' || Array.isArray(base)) {
    return override as T;
  }
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, val] of Object.entries(override as Record<string, unknown>)) {
    if (val === undefined) continue;
    const baseVal = result[key];
    if (
      baseVal &&
      typeof baseVal === 'object' &&
      !Array.isArray(baseVal) &&
      val &&
      typeof val === 'object' &&
      !Array.isArray(val)
    ) {
      result[key] = deepMerge(baseVal, val);
    } else {
      result[key] = val;
    }
  }
  return result as T;
}

export function loadLocaleData(locale: Locale) {
  const localizedUI = pickFromGlob(extraUIGlob, locale) ?? uiMap[locale];
  const localizedSections = pickFromGlob(extraSectionsGlob, locale);
  const localizedEvents = pickFromGlob(extraEventsGlob, locale) ?? eventMap[locale] ?? {};

  const mergedEvents: Record<string, EventText & { isFallback?: boolean }> = {};
  const fallbackIds = Object.keys(enEvents) as Array<keyof typeof enEvents>;

  for (const id of fallbackIds) {
    if (localizedEvents[id]) {
      mergedEvents[id] = { ...localizedEvents[id], isFallback: false };
    } else {
      mergedEvents[id] = { ...(enEvents[id] as EventText), isFallback: true };
    }
  }

  const translatedCount = fallbackIds.filter((id) => Boolean(localizedEvents[id])).length;
  return {
    isTranslated: translatedCount === fallbackIds.length && Boolean(localizedUI),
    translatedCount,
    totalCount: fallbackIds.length,
    ui: deepMerge(enUI, localizedUI),
    sections: deepMerge(enSections, localizedSections),
    eventsText: mergedEvents,
  };
}
