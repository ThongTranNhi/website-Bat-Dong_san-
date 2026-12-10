import { Argon2PasswordHasher, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from './password-hasher.js';

describe('Argon2PasswordHasher', () => {
  const hasher = new Argon2PasswordHasher();
  const password = 'một câu passphrase đủ dài';

  it('sinh chuỗi PHC Argon2id, khác password rõ', async () => {
    const hash = await hasher.hash(password);
    expect(hash).toMatch(/^\$argon2id\$v=19\$m=19456,t=2,p=1\$/);
    expect(hash).not.toContain(password);
  });

  it('xác minh đúng password và từ chối password sai', async () => {
    const hash = await hasher.hash(password);
    await expect(hasher.verify(hash, password)).resolves.toBe(true);
    await expect(hasher.verify(hash, `${password} `)).resolves.toBe(false);
  });

  it('hai lần hash cùng password cho kết quả khác nhau (salt ngẫu nhiên)', async () => {
    expect(await hasher.hash(password)).not.toBe(await hasher.hash(password));
  });

  it('verify trả false (không throw) với hash hỏng', async () => {
    await expect(hasher.verify('not-a-phc-string', password)).resolves.toBe(false);
  });

  it('verifyAgainstDummy luôn trả false nhưng vẫn tốn thời gian hash (chống dò user theo thời gian)', async () => {
    await expect(hasher.verifyAgainstDummy(password)).resolves.toBe(false);
  });

  it('giới hạn độ dài: tối thiểu 10, tối đa 128 ký tự', () => {
    expect(PASSWORD_MIN_LENGTH).toBe(10);
    expect(PASSWORD_MAX_LENGTH).toBe(128);
  });
});
