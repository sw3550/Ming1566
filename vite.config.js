import { defineConfig } from 'vite';

// base 用相对路径，这样放到 GitHub Pages 的子目录里也能正常加载。
export default defineConfig({
  base: './',
});
