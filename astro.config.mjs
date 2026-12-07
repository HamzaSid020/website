// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// Served from https://hamzasid020.github.io/website/
export default defineConfig({
  site: 'https://hamzasid020.github.io',
  base: '/website',
  trailingSlash: 'ignore',
  integrations: [icon(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
