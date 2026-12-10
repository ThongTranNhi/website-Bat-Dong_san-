import { JwtService } from '@nestjs/jwt';
import { AccessTokenService } from './access-token.service.js';
import { AuthError } from './auth-error.js';

const JWT_CONFIG = {
  secret: 'access-token-spec-secret-with-32-bytes-min',
  ttlSeconds: 900,
  issuer: 'real-estate-api',
  audience: 'real-estate-platform',
};

function createService(overrides: Partial<typeof JWT_CONFIG> = {}) {
  return new AccessTokenService(new JwtService(), { ...JWT_CONFIG, ...overrides });
}

async function expectAuthError(promise: Promise<unknown>, code: string) {
  const error = await promise.catch((caught: unknown) => caught);
  expect(error).toBeInstanceOf(AuthError);
  expect((error as AuthError).code).toBe(code);
}

describe('AccessTokenService', () => {
  const claims = { userId: 'user-1', sessionId: 'session-1', role: 'MEMBER' as const };

  it('ký và xác minh payload tối thiểu (sub, sid, role, iss, aud), không chứa dữ liệu cá nhân', async () => {
    const service = createService();
    const token = await service.sign(claims);
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8')) as Record<string, unknown>;

    expect(Object.keys(payload).sort()).toEqual(['aud', 'exp', 'iat', 'iss', 'role', 'sid', 'sub']);
    expect(payload).toMatchObject({ sub: 'user-1', sid: 'session-1', role: 'MEMBER', iss: 'real-estate-api', aud: 'real-estate-platform' });
    expect(Number(payload.exp) - Number(payload.iat)).toBe(900);
    await expect(service.verify(token)).resolves.toEqual(claims);
  });

  it('từ chối token sai issuer hoặc audience', async () => {
    const service = createService();
    await expectAuthError(service.verify(await createService({ issuer: 'other-issuer' }).sign(claims)), 'AUTH_TOKEN_INVALID');
    await expectAuthError(service.verify(await createService({ audience: 'other-audience' }).sign(claims)), 'AUTH_TOKEN_INVALID');
  });

  it('từ chối token ký bằng secret khác hoặc bị sửa', async () => {
    const service = createService();
    const foreign = await createService({ secret: 'another-secret-value-that-is-32-bytes-long' }).sign(claims);
    await expectAuthError(service.verify(foreign), 'AUTH_TOKEN_INVALID');
    await expectAuthError(service.verify('not.a.jwt'), 'AUTH_TOKEN_INVALID');
  });

  it('từ chối token alg=none', async () => {
    const header = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
    const body = Buffer.from(JSON.stringify({ sub: 'u', sid: 's', role: 'ADMIN', iss: JWT_CONFIG.issuer, aud: JWT_CONFIG.audience })).toString('base64url');
    await expectAuthError(createService().verify(`${header}.${body}.`), 'AUTH_TOKEN_INVALID');
  });

  it('báo AUTH_TOKEN_EXPIRED khi token hết hạn', async () => {
    vi.useFakeTimers();
    try {
      const service = createService({ ttlSeconds: 60 });
      const token = await service.sign(claims);
      vi.advanceTimersByTime(61_000);
      await expectAuthError(service.verify(token), 'AUTH_TOKEN_EXPIRED');
    } finally {
      vi.useRealTimers();
    }
  });

  it('từ chối payload có role không hợp lệ', async () => {
    const jwt = new JwtService();
    const token = await jwt.signAsync(
      { sub: 'u', sid: 's', role: 'ROOT' },
      { secret: JWT_CONFIG.secret, issuer: JWT_CONFIG.issuer, audience: JWT_CONFIG.audience, expiresIn: 60, algorithm: 'HS256' },
    );
    await expectAuthError(createService().verify(token), 'AUTH_TOKEN_INVALID');
  });
});
