import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel gives the site's main address while building, including your own domain once you add one there
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: process.env.SITE_URL || (host ? `https://${host}` : 'http://localhost:4321'),
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()]
});