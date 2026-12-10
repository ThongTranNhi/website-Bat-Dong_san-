import type { PrismaService } from '../../../database/prisma.service.js';
import { DATABASE_HEALTH_TIMEOUT_MS, PrismaDatabaseHealthIndicator } from './database-health.indicator.js';

/** Test double cho PrismaService: chỉ cần `$queryRaw`, không kết nối database. */
function createIndicator(queryRaw: () => Promise<unknown>) {
  const prisma = { $queryRaw: queryRaw } as unknown as PrismaService;
  return new PrismaDatabaseHealthIndicator(prisma);
}

describe('PrismaDatabaseHealthIndicator', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('khỏe khi SELECT 1 thành công', async () => {
    await expect(createIndicator(() => Promise.resolve([{ '?column?': 1 }])).isHealthy()).resolves.toBe(true);
  });

  it('không khỏe khi truy vấn lỗi, và không throw', async () => {
    const indicator = createIndicator(() => Promise.reject(new Error('connect ECONNREFUSED')));
    await expect(indicator.isHealthy()).resolves.toBe(false);
  });

  it('không khỏe khi quá thời gian chờ', async () => {
    vi.useFakeTimers();
    const indicator = createIndicator(() => new Promise(() => undefined));
    const result = indicator.isHealthy();
    await vi.advanceTimersByTimeAsync(DATABASE_HEALTH_TIMEOUT_MS);
    await expect(result).resolves.toBe(false);
  });
});
