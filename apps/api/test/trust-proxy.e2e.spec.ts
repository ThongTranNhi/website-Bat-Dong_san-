import { createTestApp } from './support/test-app.js';
import { createTestConfig } from './test-config.js';

const LEAD = {
  source: 'CONSULTATION',
  fullName: 'Khách thử',
  consent: true,
  consentVersion: '2026-12',
};

/**
 * Rate limit form công khai (1 lần / phút / IP) được dùng để quan sát IP client mà API nhận ra.
 * Test chạy trên 127.0.0.1, giống Nginx cùng máy; "172.18.0.5" mô phỏng container Nginx trong mạng Docker.
 */
async function appWith(trustProxy: boolean) {
  const defaults = createTestConfig().auth;
  return createTestApp({
    trustProxy,
    auth: { ...defaults, rateLimits: { ...defaults.rateLimits, publicForm: { ttlMs: 60_000, limit: 1 } } },
  });
}

function submit(baseUrl: string, forwardedFor: string, phone: string) {
  return fetch(`${baseUrl}/api/v1/leads`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': forwardedFor },
    body: JSON.stringify({ ...LEAD, phone }),
  });
}

describe('Client IP behind reverse proxy (e2e)', () => {
  it('TRUST_PROXY=true: mỗi khách sau Nginx trong Docker có giới hạn riêng', async () => {
    const testApp = await appWith(true);
    try {
      // Nginx (172.18.0.5) nối IP khách vào X-Forwarded-For; API phải nhận ra IP khách, không phải IP Nginx.
      expect((await submit(testApp.baseUrl, '203.0.113.10, 172.18.0.5', '0901000001')).status).toBe(202);
      expect((await submit(testApp.baseUrl, '203.0.113.20, 172.18.0.5', '0901000002')).status).toBe(202);
      expect((await submit(testApp.baseUrl, '203.0.113.10, 172.18.0.5', '0901000003')).status).toBe(429);
    } finally {
      await testApp.app.close();
    }
  });

  it('TRUST_PROXY=true: khách không né được giới hạn bằng cách tự gửi X-Forwarded-For giả', async () => {
    const testApp = await appWith(true);
    try {
      // Khách tự thêm IP giả vào đầu; Nginx nối IP thật (203.0.113.30) vào sau. IP thật vẫn bị đếm.
      expect((await submit(testApp.baseUrl, '1.1.1.1, 203.0.113.30, 172.18.0.5', '0901000004')).status).toBe(202);
      expect((await submit(testApp.baseUrl, '8.8.8.8, 203.0.113.30, 172.18.0.5', '0901000005')).status).toBe(429);
    } finally {
      await testApp.app.close();
    }
  });

  it('TRUST_PROXY=false: bỏ qua X-Forwarded-For, dùng IP kết nối', async () => {
    const testApp = await appWith(false);
    try {
      expect((await submit(testApp.baseUrl, '203.0.113.10', '0901000006')).status).toBe(202);
      expect((await submit(testApp.baseUrl, '203.0.113.20', '0901000007')).status).toBe(429);
    } finally {
      await testApp.app.close();
    }
  });
});
