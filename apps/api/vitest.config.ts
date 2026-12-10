import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    // Unit test nằm cạnh code (src/**/*.spec.ts); e2e nằm trong test/**/*.e2e.spec.ts.
    include: ['src/**/*.spec.ts', 'test/**/*.spec.ts'],
    // Integration test cần PostgreSQL thật: chỉ chạy bằng `pnpm test:integration`.
    exclude: ['test/integration/**', 'node_modules/**', 'dist/**'],
    // Xóa biến kết nối database khỏi môi trường test để không test nào chạm vào Supabase thật.
    setupFiles: ['./test/setup-env.ts'],
  },
});
