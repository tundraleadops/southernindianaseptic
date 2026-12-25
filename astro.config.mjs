import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://southernindianaseptic.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return pathname !== '/thank-you' && pathname !== '/404';
      },
      serialize(item) {
        if (item.url !== 'https://southernindianaseptic.com/' && item.url.endsWith('/')) {
          item.url = item.url.slice(0, -1);
        }
        return item;
      },
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 4096,
    },
  },
});
