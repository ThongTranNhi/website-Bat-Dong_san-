import { isAbsolute, resolve } from 'node:path';

/**
 * Thư mục gốc của app API (apps/api), tính từ vị trí file này: `src/config` khi chạy dev/test,
 * `dist/config` khi chạy bản build. Không phụ thuộc thư mục đang chạy lệnh (gốc monorepo hay apps/api).
 */
export const API_APP_ROOT = resolve(import.meta.dirname, '..', '..');

/** Đường dẫn tương đối trong cấu hình được hiểu là tương đối với apps/api; đường dẫn tuyệt đối giữ nguyên. */
export function resolveFromAppRoot(path: string): string {
  return isAbsolute(path) ? path : resolve(API_APP_ROOT, path);
}

/** File .env khi chạy local: apps/api/.env được ưu tiên, sau đó .env ở gốc monorepo. */
export function envFileCandidates(): string[] {
  return [resolve(API_APP_ROOT, '.env'), resolve(API_APP_ROOT, '..', '..', '.env')];
}
