import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://imchris.dev',
  integrations: [sitemap(), react()],
  vite: {
    resolve: { dedupe: ['react', 'react-dom'] },
    environments: { prerender: { resolve: { noExternal: ['@ex-operato/design-kit'] } } },
  },
  redirects: { '/about': '/', '/blog': '/' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
