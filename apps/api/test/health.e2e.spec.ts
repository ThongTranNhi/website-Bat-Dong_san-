import { createTestApp, type TestApp } from './support/test-app.js';

describe('Health endpoints (e2e)', () => {
  let testApp: TestApp;

  beforeAll(async () => {
    testApp = await createTestApp();
  });

  afterAll(async () => {
    await testApp.app.close();
  });

  beforeEach(() => {
    testApp.databaseHealth.healthy = true;
  });

  const get = (path: string, init?: RequestInit) => fetch(`${testApp.baseUrl}${path}`, init);

  it('GET /api/v1/health/live → 200 và có request ID, không cần JWT', async () => {
    const response = await get('/api/v1/health/live');
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok' });
    expect(response.headers.get('x-request-id')).toBeTruthy();
  });

  it('live vẫn 200 khi database không khả dụng', async () => {
    testApp.databaseHealth.healthy = false;
    expect((await get('/api/v1/health/live')).status).toBe(200);
  });

  it('GET /api/v1/health/ready → 200 khi database phản hồi', async () => {
    const response = await get('/api/v1/health/ready');
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok', checks: { database: 'up' } });
  });

  it('ready → 503 với lỗi chuẩn, không lộ thông tin database', async () => {
    testApp.databaseHealth.healthy = false;
    const response = await get('/api/v1/health/ready', { headers: { 'x-request-id': 'e2e-request-0001' } });
    const text = await response.text();

    expect(response.status).toBe(503);
    expect(JSON.parse(text)).toMatchObject({
      statusCode: 503,
      error: 'Service Unavailable',
      message: 'Service is not ready',
      requestId: 'e2e-request-0001',
      path: '/api/v1/health/ready',
    });
    expect(text).not.toMatch(/postgres|127\.0\.0\.1:1|supabase|password/i);
  });

  it('route không tồn tại → 404 theo định dạng lỗi chung', async () => {
    const response = await get('/api/v1/khong-ton-tai');
    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({ statusCode: 404, error: 'Not Found', requestId: expect.any(String) });
  });

  it('CORS chỉ cho phép origin đã cấu hình, có credentials cho cookie refresh', async () => {
    const allowed = await get('/api/v1/health/live', { headers: { Origin: 'http://localhost:3000' } });
    expect(allowed.headers.get('access-control-allow-origin')).toBe('http://localhost:3000');
    expect(allowed.headers.get('access-control-allow-credentials')).toBe('true');

    const blocked = await get('/api/v1/health/live', { headers: { Origin: 'https://evil.example.test' } });
    expect(blocked.headers.get('access-control-allow-origin')).toBeNull();
  });
});
