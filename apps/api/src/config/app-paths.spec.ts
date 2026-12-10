import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { API_APP_ROOT, envFileCandidates, resolveFromAppRoot } from './app-paths.js';

describe('app paths', () => {
  it('API_APP_ROOT là thư mục apps/api, không phụ thuộc thư mục đang chạy lệnh', () => {
    expect(existsSync(join(API_APP_ROOT, 'package.json'))).toBe(true);
    expect(existsSync(join(API_APP_ROOT, 'prisma', 'schema.prisma'))).toBe(true);
  });

  it('đường dẫn tương đối được resolve theo apps/api, đường dẫn tuyệt đối giữ nguyên', () => {
    vi.spyOn(process, 'cwd').mockReturnValue(resolve(API_APP_ROOT, '..', '..'));
    try {
      expect(resolveFromAppRoot('./certs/supabase-ca.crt')).toBe(join(API_APP_ROOT, 'certs', 'supabase-ca.crt'));
      const absolute = resolve('/etc/ssl/ca.crt');
      expect(resolveFromAppRoot(absolute)).toBe(absolute);
    } finally {
      vi.restoreAllMocks();
    }
  });

  it('tìm .env ở apps/api trước, rồi ở gốc monorepo', () => {
    expect(envFileCandidates()).toEqual([join(API_APP_ROOT, '.env'), resolve(API_APP_ROOT, '..', '..', '.env')]);
  });
});
