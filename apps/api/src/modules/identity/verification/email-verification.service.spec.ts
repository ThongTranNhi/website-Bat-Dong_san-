import { createIdentityServices, PASSWORD } from '../../../../test/support/identity-services.js';
import { AuthError } from '../shared/auth-error.js';

async function expectAuthError(promise: Promise<unknown>, code: string) {
  const error = await promise.catch((caught: unknown) => caught);
  expect(error).toBeInstanceOf(AuthError);
  expect((error as AuthError).code).toBe(code);
}

async function registerPending() {
  const services = createIdentityServices();
  await services.registration.register({ email: 'pending@example.test', password: PASSWORD, displayName: 'P' });
  return { services, token: services.email.lastTokenFor('EMAIL_VERIFICATION', 'pending@example.test') };
}

describe('EmailVerificationService', () => {
  it('token hợp lệ kích hoạt tài khoản và ghi audit', async () => {
    const { services, token } = await registerPending();
    await services.emailVerification.verify(token);

    const user = await services.users.findByNormalizedEmail('pending@example.test');
    expect(user).toMatchObject({ status: 'ACTIVE', emailVerifiedAt: services.clock.now() });
    expect(services.audit.types()).toContain('EMAIL_VERIFIED');
  });

  it('token sai bị từ chối', async () => {
    const { services } = await registerPending();
    await expectAuthError(services.emailVerification.verify('this-token-does-not-exist'), 'AUTH_TOKEN_INVALID');
  });

  it('token hết hạn bị từ chối', async () => {
    const { services, token } = await registerPending();
    services.clock.advanceMinutes(services.config.auth.emailVerificationTtlMinutes + 1);
    await expectAuthError(services.emailVerification.verify(token), 'AUTH_TOKEN_EXPIRED');
  });

  it('token chỉ dùng được một lần', async () => {
    const { services, token } = await registerPending();
    await services.emailVerification.verify(token);
    await expectAuthError(services.emailVerification.verify(token), 'AUTH_TOKEN_INVALID');
  });

  it('gửi lại token mới và vô hiệu token cũ', async () => {
    const { services, token: oldToken } = await registerPending();
    await services.emailVerification.resend('PENDING@example.test');
    const newToken = services.email.lastTokenFor('EMAIL_VERIFICATION', 'pending@example.test');

    expect(newToken).not.toBe(oldToken);
    await expectAuthError(services.emailVerification.verify(oldToken), 'AUTH_TOKEN_INVALID');
    await expect(services.emailVerification.verify(newToken)).resolves.toBeUndefined();
  });

  it('resend không tiết lộ email có tồn tại hay đã xác minh hay chưa', async () => {
    const { services, token } = await registerPending();
    await services.emailVerification.verify(token);
    const sentBefore = services.email.sent.length;

    await expect(services.emailVerification.resend('nobody@example.test')).resolves.toBeUndefined();
    await expect(services.emailVerification.resend('pending@example.test')).resolves.toBeUndefined();
    expect(services.email.sent).toHaveLength(sentBefore);
  });
});
