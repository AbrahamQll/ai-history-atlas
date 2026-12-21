import type { Locale } from './config';
import enUI from './ui/en.json';
import faUI from './ui/fa.json';
import arUI from './ui/ar.json';
import deUI from './ui/de.json';
import nlUI from './ui/nl.json';
import enEvents from './events/en.json';
import faEvents from './events/fa.json';
import arEvents from './events/ar.json';
import deEvents from './events/de.json';
import nlEvents from './events/nl.json';

export type UIStrings = typeof enUI;
export type EventText = {
  title: string;
  displayDate: string;
  summary: string;
  quote?: string;
  whyItMatters: string;
  misconceptionCheck?: string;
};

const uiMap: Partial<Record<Locale, UIStrings>> = {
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

export function loadLocaleData(locale: Locale) {
  const localizedEvents = eventMap[locale] ?? {};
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
    isTranslated: translatedCount === fallbackIds.length && Boolean(uiMap[locale]),
    translatedCount,
    totalCount: fallbackIds.length,
    ui: uiMap[locale] ?? enUI,
    eventsText: mergedEvents,
  };
}