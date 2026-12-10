import { createHash, randomBytes } from 'node:crypto';

const TOKEN_BYTES = 32;

/** Token ngẫu nhiên 256 bit (CSPRNG), mã hóa base64url. Dùng cho refresh token và token gửi qua email. */
export function generateOpaqueToken(): string {
  return randomBytes(TOKEN_BYTES).toString('base64url');
}

/**
 * SHA-256 hex của token. Database chỉ lưu giá trị này. Token đủ entropy (256 bit) nên không cần
 * salt hay hàm hash chậm như với mật khẩu.
 */
export function hashOpaqueToken(token: string): string {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}
