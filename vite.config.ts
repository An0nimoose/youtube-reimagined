// vite.config.ts
import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';

export default defineConfig({
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'YouTube Reimagined',
        namespace: 'http://tampermonkey.net/',
        version: '0.1',
        description: 'A custom UI for YouTube.',
        author: 'You',
        match: 'https://www.youtube.com/*',
        grant: 'GM_addStyle',
      },
    }),
  ],
});