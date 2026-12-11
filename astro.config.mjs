import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

const isBuild = process.argv.includes('build') || process.argv.includes('preview');

export default defineConfig({
  output: 'static',
  adapter: isBuild
    ? cloudflare({
        imageService: 'compile',
      })
    : undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
