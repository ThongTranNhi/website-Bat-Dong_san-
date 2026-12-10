import { Inject, Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service.js';

/** Thời gian chờ tối đa cho truy vấn kiểm tra database. */
export const DATABASE_HEALTH_TIMEOUT_MS = 2000;

/**
 * Cổng kiểm tra database. Lớp trừu tượng dùng làm token DI để test thay bằng test double,
 * không cần database thật.
 */
export abstract class DatabaseHealthIndicator {
  /** Trả về true nếu database phản hồi trong thời gian cho phép. Không bao giờ throw. */
  abstract isHealthy(): Promise<boolean>;
}

class HealthCheckTimeoutError extends Error {
  constructor() {
    super('Database health check timed out');
    this.name = 'HealthCheckTimeoutError';
  }
}

function withTimeout<T>(task: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new HealthCheckTimeoutError()), timeoutMs);
  });
  return Promise.race([task, timeout]).finally(() => clearTimeout(timer));
}

@Injectable()
export class PrismaDatabaseHealthIndicator extends DatabaseHealthIndicator {
  private readonly logger = new Logger(PrismaDatabaseHealthIndicator.name);

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  async isHealthy(): Promise<boolean> {
    try {
      await withTimeout(this.prisma.$queryRaw`SELECT 1`, DATABASE_HEALTH_TIMEOUT_MS);
      return true;
    } catch (error) {
      // Chỉ ghi loại lỗi: thông điệp lỗi của driver có thể chứa hostname hoặc username.
      this.logger.warn(`Database health check failed (${error instanceof Error ? error.name : 'UnknownError'})`);
      return false;
    }
  }
}
