// vite.config.ts
// 역할: @ 별칭을 src로 매핑하여 import 경로를 통일

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 8082,
    strictPort: true,
  },
});