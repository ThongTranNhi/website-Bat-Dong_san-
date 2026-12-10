// Chạy trước mọi file test. Test mặc định không bao giờ dùng database thật (Supabase hay local)
// và không dùng secret của môi trường nào: cấu hình được truyền trực tiếp qua `createTestConfig()`,
// database được thay bằng test double.
for (const key of ['DATABASE_URL', 'DIRECT_URL', 'DATABASE_SSL_CA_PATH', 'JWT_ACCESS_SECRET']) {
  delete process.env[key];
}
