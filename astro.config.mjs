// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://krish2248.github.io',
  base: '/Coffee-Journal',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
