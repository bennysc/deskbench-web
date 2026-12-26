import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://deskbench.ai',
  // Keeps the space between a word and a link on the next line.
  compressHTML: true,
  integrations: [sitemap()],
});
