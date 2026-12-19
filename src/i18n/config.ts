export type Locale =
  | 'en' | 'fa' | 'zh' | 'nl' | 'de' | 'hi' | 'ur'
  | 'ru' | 'ja' | 'ko' | 'fr' | 'fi' | 'tr' | 'ar';

export const LOCALES: Record<Locale, {
  name: string;
  dir: 'ltr' | 'rtl';
  googleFont: string;
  fontFamily: string;
  lineHeight: string;
  numLocale: string;
}> = {
  en: { name: 'English',    dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'en-US' },
  fa: { name: 'فارسی',      dir: 'rtl', googleFont: 'Vazirmatn:wght@400;600;700',     fontFamily: "'Vazirmatn', sans-serif",             lineHeight: '1.85', numLocale: 'fa-IR' },
  ar: { name: 'العربية',    dir: 'rtl', googleFont: 'IBM+Plex+Sans+Arabic:wght@400;600;700', fontFamily: "'IBM Plex Sans Arabic', sans-serif", lineHeight: '1.85', numLocale: 'ar-EG' },
  ur: { name: 'اردو',       dir: 'rtl', googleFont: 'Noto+Nastaliq+Urdu:wght@400;700', fontFamily: "'Noto Nastaliq Urdu', serif",        lineHeight: '2.3',  numLocale: 'ur-PK' }, // Extra line-height prevents glyph clipping!
  hi: { name: 'हिन्दी',      dir: 'ltr', googleFont: 'Noto+Sans+Devanagari:wght@400;600;700', fontFamily: "'Noto Sans Devanagari', sans-serif", lineHeight: '1.75', numLocale: 'hi-IN' },
  zh: { name: '简体中文',   dir: 'ltr', googleFont: 'Noto+Sans+SC:wght@400;500;700',  fontFamily: "'Noto Sans SC', sans-serif",          lineHeight: '1.75', numLocale: 'zh-CN' },
  ja: { name: '日本語',     dir: 'ltr', googleFont: 'Noto+Sans+JP:wght@400;500;700',  fontFamily: "'Noto Sans JP', sans-serif",          lineHeight: '1.8',  numLocale: 'ja-JP' },
  ko: { name: '한국어',     dir: 'ltr', googleFont: 'Noto+Sans+KR:wght@400;500;700',  fontFamily: "'Noto Sans KR', sans-serif",          lineHeight: '1.75', numLocale: 'ko-KR' },
  de: { name: 'Deutsch',    dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'de-DE' },
  fr: { name: 'Français',   dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'fr-FR' },
  nl: { name: 'Nederlands', dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'nl-NL' },
  fi: { name: 'Suomi',      dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'fi-FI' },
  tr: { name: 'Türkçe',     dir: 'ltr', googleFont: 'Inter:wght@400;600;700',         fontFamily: "'Inter', sans-serif",                 lineHeight: '1.65', numLocale: 'tr-TR' },
  ru: { name: 'Русский',    dir: 'ltr', googleFont: 'Noto+Sans:wght@400;600;700',     fontFamily: "'Noto Sans', sans-serif",             lineHeight: '1.65', numLocale: 'ru-RU' },
};