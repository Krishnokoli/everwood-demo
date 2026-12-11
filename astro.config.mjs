// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://krishnokoli.github.io/everwood-demo/
// Every internal link and asset must go through import.meta.env.BASE_URL (see src/lib/url.ts).
export default defineConfig({
  site: 'https://krishnokoli.github.io',
  base: '/everwood-demo',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
