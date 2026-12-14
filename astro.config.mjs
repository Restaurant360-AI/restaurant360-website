import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://restaurant360ai.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    assets: '_astro',
  },
});
