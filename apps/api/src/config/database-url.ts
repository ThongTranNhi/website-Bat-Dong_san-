// Kiểm tra và chuẩn hóa connection string PostgreSQL (Supabase hoặc local).
// Không bao giờ đưa giá trị URL vào thông báo lỗi hay log: URL chứa mật khẩu.

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);
const SSL_ENABLED_MODES = new Set(['require', 'verify-ca', 'verify-full']);

/** Tham số SSL trong URL. `pg` ưu tiên chúng hơn tùy chọn `ssl` truyền riêng, nên phải bỏ đi. */
const SSL_QUERY_PARAMS = ['ssl', 'sslmode', 'sslrootcert', 'sslcert', 'sslkey', 'uselibpqcompat'];

export interface DatabaseUrlRules {
  /** Cho phép kết nối không SSL tới máy local (Docker). Luôn false ở production. */
  allowInsecureLocalhost: boolean;
}

function tryParseUrl(value: string): URL | null {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export function isLocalDatabaseHost(url: URL): boolean {
  return LOCAL_HOSTS.has(url.hostname);
}

function hasSslEnabled(url: URL): boolean {
  return SSL_ENABLED_MODES.has(url.searchParams.get('sslmode') ?? '');
}

/** Trả về mô tả lỗi (không chứa giá trị URL) hoặc `null` nếu hợp lệ. */
export function findDatabaseUrlProblem(value: string, rules: DatabaseUrlRules): string | null {
  const url = tryParseUrl(value);
  if (!url) return 'không phải URL hợp lệ (mật khẩu có ký tự đặc biệt cần được URL-encode)';
  if (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:') {
    return 'phải bắt đầu bằng postgresql://';
  }
  if (!url.hostname) return 'thiếu hostname';
  if (!url.username) return 'thiếu username';
  if (!url.pathname || url.pathname === '/') return 'thiếu tên database';

  const sslOptional = rules.allowInsecureLocalhost && isLocalDatabaseHost(url);
  if (!sslOptional && !hasSslEnabled(url)) {
    return 'phải bật SSL bằng sslmode=require (hoặc verify-full)';
  }
  return null;
}

export interface PgPoolConfig {
  connectionString: string;
  ssl: false | { rejectUnauthorized: true; ca?: string };
}

/**
 * Tạo cấu hình pool cho driver `pg` (qua @prisma/adapter-pg).
 * Khi SSL được bật, chứng chỉ server luôn được xác minh; truyền `caCertificate` (CA của Supabase)
 * nếu CA đó không có trong kho chứng chỉ của hệ điều hành.
 */
export function buildPgPoolConfig(databaseUrl: string, caCertificate?: string): PgPoolConfig {
  const url = new URL(databaseUrl);
  const sslEnabled = hasSslEnabled(url);
  for (const param of SSL_QUERY_PARAMS) url.searchParams.delete(param);

  return {
    connectionString: url.toString(),
    ssl: sslEnabled ? { rejectUnauthorized: true, ...(caCertificate ? { ca: caCertificate } : {}) } : false,
  };
}
