import type { AppConfig } from '../src/config/env.js';

/** Secret chỉ dùng trong test; không bao giờ dùng ở development hay production. */
export const TEST_JWT_SECRET = 'test-only-jwt-secret-not-for-any-real-environment';

/** Giới hạn rất cao để các test chức năng không bị rate limit; test rate limit tự ghi đè. */
const UNLIMITED = { ttlMs: 60_000, limit: 10_000 };

/**
 * Cấu hình cho test. DATABASE_URL trỏ tới cổng 1 trên localhost (không có dịch vụ nào lắng nghe),
 * nên dù có truy vấn lọt qua test double cũng không thể chạm tới database thật.
 */
export function createTestConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    nodeEnv: 'test',
    port: 0,
    trustProxy: false,
    database: { url: 'postgresql://test:test@127.0.0.1:1/test' },
    cors: { origins: ['http://localhost:3000'] },
    swagger: { enabled: false },
    auth: {
      jwt: { secret: TEST_JWT_SECRET, ttlSeconds: 900, issuer: 'real-estate-api', audience: 'real-estate-platform' },
      refreshTokenTtlDays: 30,
      emailVerificationTtlMinutes: 30,
      passwordResetTtlMinutes: 30,
      cookieName: 'real_estate_refresh',
      rateLimits: { credentials: UNLIMITED, refresh: UNLIMITED, publicForm: UNLIMITED },
    },
    ...overrides,
  };
}
