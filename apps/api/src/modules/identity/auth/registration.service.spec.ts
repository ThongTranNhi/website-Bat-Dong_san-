import { createIdentityServices, PASSWORD } from '../../../../test/support/identity-services.js';

describe('RegistrationService', () => {
  it('chuẩn hóa email, tạo user PENDING_VERIFICATION với role MEMBER và gửi token xác minh', async () => {
    const services = createIdentityServices();
    await services.registration.register({ email: '  New.Member@Example.TEST ', password: PASSWORD, displayName: 'An' });

    const user = await services.users.findByNormalizedEmail('new.member@example.test');
    expect(user).toMatchObject({
      email: 'New.Member@Example.TEST',
      normalizedEmail: 'new.member@example.test',
      status: 'PENDING_VERIFICATION',
      roles: ['MEMBER'],
      emailVerifiedAt: null,
      displayName: 'An',
    });
    expect(services.email.sent).toEqual([
      { type: 'EMAIL_VERIFICATION', to: 'new.member@example.test', token: expect.any(String) },
    ]);
  });

  it('lưu hash Argon2id, không lưu mật khẩu rõ', async () => {
    const services = createIdentityServices();
    await services.registration.register({ email: 'a@example.test', password: PASSWORD, displayName: 'A' });
    const user = await services.users.findByNormalizedEmail('a@example.test');
    expect(user?.passwordHash).toMatch(/^\$argon2id\$/);
    expect(user?.passwordHash).not.toContain(PASSWORD);
  });

  it('chỉ lưu hash của token xác minh', async () => {
    const services = createIdentityServices();
    await services.registration.register({ email: 'a@example.test', password: PASSWORD, displayName: 'A' });
    const token = services.email.lastTokenFor('EMAIL_VERIFICATION', 'a@example.test');
    const stored = [...services.store.verificationTokens.values()];
    expect(stored).toHaveLength(1);
    expect(stored[0].tokenHash).not.toBe(token);
    expect(stored[0].tokenHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it('không tạo tài khoản trùng email khác chữ hoa/thường, gửi email "đã tồn tại" thay vì báo lỗi', async () => {
    const services = createIdentityServices();
    await services.registration.register({ email: 'dup@example.test', password: PASSWORD, displayName: 'A' });
    await expect(
      services.registration.register({ email: 'DUP@Example.Test', password: PASSWORD, displayName: 'B' }),
    ).resolves.toBeUndefined();

    expect(services.store.users.size).toBe(1);
    expect(services.email.sent.map((email) => email.type)).toEqual(['EMAIL_VERIFICATION', 'ACCOUNT_ALREADY_EXISTS']);
  });

  it('ghi audit USER_REGISTERED mà không chứa mật khẩu hay token', async () => {
    const services = createIdentityServices();
    await services.registration.register({ email: 'a@example.test', password: PASSWORD, displayName: 'A' });
    const token = services.email.lastTokenFor('EMAIL_VERIFICATION', 'a@example.test');

    expect(services.audit.types()).toEqual(['USER_REGISTERED']);
    const serialized = JSON.stringify(services.audit.events);
    expect(serialized).not.toContain(PASSWORD);
    expect(serialized).not.toContain(token);
  });
});
