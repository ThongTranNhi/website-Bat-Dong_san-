import { Logger } from '@nestjs/common';
import { NoopEmailSender } from './email-sender.js';
import { LoggerSecurityAuditLog } from './security-audit.js';

describe('adapter ghi log không làm lộ dữ liệu nhạy cảm', () => {
  let logged: string[];

  beforeEach(() => {
    logged = [];
    vi.spyOn(Logger.prototype, 'log').mockImplementation((message: unknown) => {
      logged.push(String(message));
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('NoopEmailSender chỉ ghi loại email, không ghi địa chỉ, token hay URL', async () => {
    const token = 'super-secret-verification-token-value';
    await new NoopEmailSender().send({ type: 'PASSWORD_RESET', to: 'victim@example.test', token });

    expect(logged).toHaveLength(1);
    expect(logged[0]).toContain('PASSWORD_RESET');
    expect(logged[0]).not.toContain(token);
    expect(logged[0]).not.toContain('victim@example.test');
    expect(logged[0]).not.toMatch(/https?:\/\//);
  });

  it('LoggerSecurityAuditLog ghi sự kiện có cấu trúc và không throw khi logger lỗi', async () => {
    const audit = new LoggerSecurityAuditLog();
    await audit.record({ type: 'LOGIN_FAILED', userId: 'user-1', reason: 'WRONG_PASSWORD', ipAddress: '192.0.2.1' });
    expect(JSON.parse(logged[0])).toMatchObject({ type: 'LOGIN_FAILED', userId: 'user-1', reason: 'WRONG_PASSWORD' });

    vi.spyOn(Logger.prototype, 'log').mockImplementation(() => {
      throw new Error('logger down');
    });
    await expect(audit.record({ type: 'LOGOUT' })).resolves.toBeUndefined();
  });
});
