import { defineConfig } from 'vitest/config';

export default defineConfig({
  server: {
    host: true,
    port: 3000,
    open: true,
  },
  test: {
    environment: 'jsdom',
  },
});
