// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://abrahamqll.github.io',
  base: '/ai-history-atlas',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
  i18n: {
    defaultLocale: 'en',
    locales: [
      'en', 'fa', 'zh', 'nl', 'de', 'hi', 'ur',
      'ru', 'ja', 'ko', 'fr', 'fi', 'tr', 'ar',
    ],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});