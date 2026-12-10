import { Module } from '@nestjs/common';
import { DatabaseHealthIndicator, PrismaDatabaseHealthIndicator } from './database-health.indicator.js';
import { HealthController } from './health.controller.js';

@Module({
  controllers: [HealthController],
  providers: [{ provide: DatabaseHealthIndicator, useClass: PrismaDatabaseHealthIndicator }],
})
export class HealthModule {}
