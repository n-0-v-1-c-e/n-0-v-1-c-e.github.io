import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import tailwind from '@tailwindcss/vite';
import math from 'remark-math';
import katex from 'rehype-katex';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [mdx()],
  markdown: { processor: unified({remarkPlugins: [math], rehypePlugins: [katex]}) },
  vite: { plugins: [tailwind()] },
  devToolbar: {enabled:false}
});
