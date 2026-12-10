import { generateOpaqueToken, hashOpaqueToken } from './opaque-token.js';

describe('opaque token', () => {
  it('sinh token base64url từ 32 byte ngẫu nhiên, mỗi lần một giá trị khác', () => {
    const tokens = new Set(Array.from({ length: 50 }, () => generateOpaqueToken()));
    expect(tokens.size).toBe(50);
    for (const token of tokens) {
      expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    }
  });

  it('hash bằng SHA-256 hex, ổn định và khác token rõ', () => {
    const token = generateOpaqueToken();
    const hash = hashOpaqueToken(token);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).toBe(hashOpaqueToken(token));
    expect(hash).not.toContain(token);
    expect(hashOpaqueToken(generateOpaqueToken())).not.toBe(hash);
  });
});
