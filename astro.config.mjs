import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://arjunven.com',
  output: 'static',
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (url) => !url.endsWith('/404/') && !url.includes('/letters/status/') })],
  vite: { build: { assetsInlineLimit: 0 } },
  server: { host: true },
});
