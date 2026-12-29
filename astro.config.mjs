// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mogutteru-oui.com',
  integrations: [mdx(), sitemap()],

  // i18n: 中文(默认无前缀) / 日本語(/ja/*) / English(/en/*)
  i18n: {
    locales: ['zh', 'ja', 'en'],
    defaultLocale: 'zh',
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
