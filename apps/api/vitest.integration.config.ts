import { defineConfig } from 'vitest/config';

// Integration test với PostgreSQL thật (cục bộ). Không nằm trong `pnpm test`; chạy bằng `pnpm test:integration`
// với TEST_DATABASE_URL trỏ tới database test localhost đã áp dụng migration.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['test/integration/**/*.int-spec.ts'],
    setupFiles: ['./test/integration/setup-integration.ts'],
    // Các test dùng chung một database: chạy tuần tự để kết quả ổn định.
    fileParallelism: false,
    testTimeout: 30_000,
  },
});
