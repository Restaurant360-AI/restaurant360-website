import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://restaurant360ai.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Post-submit page is noindex; keep it out of the sitemap too.
      filter: (page) => !page.includes('/thank-you/'),
    }),
  ],
  build: {
    assets: '_astro',
  },
});
