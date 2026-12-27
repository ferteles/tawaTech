import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tauatech.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  // A data vem do dia da montagem. Na VPS o Docker só monta de novo quando algum arquivo muda.
  integrations: [sitemap({ lastmod: new Date() })],
});
