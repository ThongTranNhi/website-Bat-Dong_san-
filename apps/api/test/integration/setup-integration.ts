// Chặn mọi khả năng integration test chạy trên database thật (Supabase): chỉ chấp nhận localhost.
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

const url = process.env.TEST_DATABASE_URL;
if (!url) {
  throw new Error(
    'TEST_DATABASE_URL is required for integration tests (local PostgreSQL with migrations applied).',
  );
}
if (!LOCAL_HOSTS.has(new URL(url).hostname)) {
  throw new Error(
    'Integration tests only run against a local PostgreSQL (localhost/127.0.0.1).',
  );
}

// Không để biến kết nối của môi trường khác lọt vào test.
for (const key of [
  'DATABASE_URL',
  'DIRECT_URL',
  'DATABASE_SSL_CA_PATH',
  'JWT_ACCESS_SECRET',
]) {
  delete process.env[key];
}
