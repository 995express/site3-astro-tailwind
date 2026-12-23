import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://starmagichealing.org',
  outDir: 'dist',
  vite: {
    plugins: [tailwindcss()],
  },
});
