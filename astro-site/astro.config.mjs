import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://allcert.com.br',
  redirects: {
    '/promocao.html': '/promocao',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
