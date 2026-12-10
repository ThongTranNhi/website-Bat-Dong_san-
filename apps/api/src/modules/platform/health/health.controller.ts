import { Controller, Get, Inject, ServiceUnavailableException } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiServiceUnavailableResponse, ApiTags } from '@nestjs/swagger';
import { Public } from '../../identity/auth/auth.decorators.js';
import { DatabaseHealthIndicator } from './database-health.indicator.js';

export interface HealthStatus {
  status: 'ok';
  checks?: { database: 'up' };
}

@ApiTags('health')
@Public()
@Controller('health')
export class HealthController {
  constructor(@Inject(DatabaseHealthIndicator) private readonly databaseHealth: DatabaseHealthIndicator) {}

  @Get('live')
  @ApiOperation({ summary: 'Liveness: tiến trình API đang chạy (không kiểm tra database)' })
  @ApiOkResponse({ description: 'API đang chạy' })
  live(): HealthStatus {
    return { status: 'ok' };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness: API sẵn sàng nhận request, database phản hồi' })
  @ApiOkResponse({ description: 'Database phản hồi' })
  @ApiServiceUnavailableResponse({ description: 'Database không phản hồi hoặc quá thời gian chờ' })
  async ready(): Promise<HealthStatus> {
    if (!(await this.databaseHealth.isHealthy())) {
      // Không trả chi tiết lỗi (hostname, username, mã lỗi PostgreSQL) ra ngoài.
      throw new ServiceUnavailableException('Service is not ready');
    }
    return { status: 'ok', checks: { database: 'up' } };
  }
}
