import { ServiceUnavailableException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DatabaseHealthIndicator } from './database-health.indicator.js';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  const databaseHealth = { isHealthy: vi.fn<() => Promise<boolean>>() };
  let controller: HealthController;

  beforeEach(async () => {
    databaseHealth.isHealthy.mockReset();
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: DatabaseHealthIndicator, useValue: databaseHealth }],
    }).compile();
    controller = moduleRef.get(HealthController);
  });

  it('live không kiểm tra database', () => {
    expect(controller.live()).toEqual({ status: 'ok' });
    expect(databaseHealth.isHealthy).not.toHaveBeenCalled();
  });

  it('ready trả ok khi database phản hồi', async () => {
    databaseHealth.isHealthy.mockResolvedValue(true);
    await expect(controller.ready()).resolves.toEqual({ status: 'ok', checks: { database: 'up' } });
  });

  it('ready ném 503 khi database lỗi hoặc quá thời gian', async () => {
    databaseHealth.isHealthy.mockResolvedValue(false);
    await expect(controller.ready()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
