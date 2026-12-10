// Cấu hình Prisma CLI (Prisma ORM v7): generate, validate, migrate, studio.
// - CLI dùng DIRECT_URL (direct connection hoặc Session pooler) để chạy migration/introspection.
// - Runtime NestJS dùng DATABASE_URL qua driver adapter (src/database/prisma.service.ts), không đọc file này.
// Prisma v7 không tự nạp .env, nên nạp thủ công giống src/main.ts.
import { defineConfig } from 'prisma/config';
import { findDatabaseUrlProblem } from './src/config/database-url.js';
import { loadEnvFiles } from './src/config/env.js';

loadEnvFiles();

function readDirectUrl(): string | undefined {
  const directUrl = process.env.DIRECT_URL;
  // `prisma generate`, `validate`, `format` không cần kết nối database, nên cho phép thiếu.
  if (!directUrl) return undefined;

  const problem = findDatabaseUrlProblem(directUrl, {
    allowInsecureLocalhost: process.env.NODE_ENV !== 'production',
  });
  if (problem) throw new Error(`DIRECT_URL không hợp lệ: ${problem}`);
  return directUrl;
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: readDirectUrl() },
});
