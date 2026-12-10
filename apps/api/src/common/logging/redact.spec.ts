import { redactSecrets } from './redact.js';

describe('redactSecrets', () => {
  it('che connection string PostgreSQL', () => {
    const text = "Can't reach postgresql://prisma:S3cret@db.example.test:5432/postgres?sslmode=require now";
    expect(redactSecrets(text)).toBe("Can't reach postgresql://[REDACTED] now");
  });

  it('che cặp password=...', () => {
    expect(redactSecrets('host=x password=S3cret user=y')).toBe('host=x password=[REDACTED] user=y');
  });

  it('giữ nguyên văn bản không nhạy cảm', () => {
    expect(redactSecrets('Timeout after 2000ms')).toBe('Timeout after 2000ms');
  });
});
