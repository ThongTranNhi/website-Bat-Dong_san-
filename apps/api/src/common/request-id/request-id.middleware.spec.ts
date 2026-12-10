import { resolveRequestId } from './request-id.middleware.js';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe('resolveRequestId', () => {
  it('dùng lại request ID hợp lệ từ client', () => {
    expect(resolveRequestId('client-trace-123')).toBe('client-trace-123');
  });

  it('tạo UUID mới khi thiếu hoặc không hợp lệ', () => {
    expect(resolveRequestId(undefined)).toMatch(UUID_PATTERN);
    expect(resolveRequestId('short')).toMatch(UUID_PATTERN);
    expect(resolveRequestId('bad id with spaces\nand newline')).toMatch(UUID_PATTERN);
  });

  it('lấy giá trị đầu tiên khi header bị lặp', () => {
    expect(resolveRequestId(['first-request-id', 'second-request-id'])).toBe('first-request-id');
  });
});
