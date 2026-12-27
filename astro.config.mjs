// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Canonical production origin — used for canonical URLs, Open Graph tags,
  // and the generated sitemap. The apex domain redirects to www on Netlify.
  site: 'https://www.harrisonwashington.com',
  integrations: [
    sitemap({
      // Keep the form thank-you page out of the sitemap.
      filter: (page) => !page.includes('/contact/thanks'),
    }),
  ],
  build: {
    // Emit /about/index.html etc. so clean URLs work on Netlify by default.
    format: 'directory',
  },
});
