import { defineConfig } from 'vite';
import { prepareArt } from './scripts/prepare-art.js';

// base 用相对路径，这样放到 GitHub Pages 的子目录里也能正常加载。
export default defineConfig({
  base: './',
  plugins: [{ name: 'game-art', buildStart: prepareArt }],
  build: { assetsInlineLimit: 0 },
});
