import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://sdfltd.com',
  output: 'static',
  integrations: [mdx()],
  build: {
    inlineStylesheets: 'auto',
    assets: '_assets'
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
      minify: 'esbuild',
      target: 'es2022'
    }
  }
});
