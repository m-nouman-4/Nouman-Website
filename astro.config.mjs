import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Pages passes these in. With your own domain, put its address here.
  site: process.env.SITE_URL || 'https://m-nouman-4.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()]
});