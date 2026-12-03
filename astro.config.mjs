import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import solid from '@astrojs/solid-js';

export default defineConfig({
  site: 'https://imchris.dev',
  integrations: [sitemap(), solid()],
  vite: { environments: { prerender: { resolve: { noExternal: ['my-design-kit'] } } } },
  redirects: { '/about': '/', '/blog': '/' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
