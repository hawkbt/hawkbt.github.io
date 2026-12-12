// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Fonts are downloaded at build time and served from this site: no request to Google from visitors.
const google = fontProviders.google();
export default defineConfig({
  site: 'https://hawkbt.github.io',
  // One page: inline the CSS so the first paint doesn't wait on a second request.
  build: { inlineStylesheets: 'always' },
  fonts: [
    { provider: google, name: 'Barlow Condensed', cssVariable: '--font-cond', weights: [500, 600, 800], subsets: ['latin'], fallbacks: ['sans-serif'] },
    { provider: google, name: 'Barlow', cssVariable: '--font-body', weights: [400, 500, 600], subsets: ['latin'], fallbacks: ['sans-serif'] },
    { provider: google, name: 'JetBrains Mono', cssVariable: '--font-mono', weights: [400, 600], subsets: ['latin'], fallbacks: ['monospace'] },
  ],
});
