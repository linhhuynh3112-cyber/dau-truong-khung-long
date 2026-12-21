import { defineConfig } from 'vitest/config';

// base './' để trang chạy được dưới đường dẫn con của GitHub Pages
// (https://<tài-khoản>.github.io/<tên-kho>/) mà không cần biết tên kho.
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false,
  },
  test: {
    include: ['src/**/*.test.ts', 'tools/**/*.test.mjs'],
    environment: 'node',
  },
});
