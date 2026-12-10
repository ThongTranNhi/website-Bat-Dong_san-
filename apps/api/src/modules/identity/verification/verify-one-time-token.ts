import { AuthError } from '../shared/auth-error.js';
import { hashOpaqueToken } from '../shared/opaque-token.js';
import type { OneTimeTokenRecord, OneTimeTokenRepository } from './one-time-token.repository.js';

/**
 * Tìm token theo hash và kiểm tra còn dùng được. Việc đánh dấu "đã dùng" vẫn phải làm bằng thao tác
 * có điều kiện trong repository để chặn hai request dùng cùng token cùng lúc.
 */
export async function findUsableToken(
  repository: OneTimeTokenRepository,
  token: string,
  now: Date,
): Promise<OneTimeTokenRecord> {
  const record = await repository.findByHash(hashOpaqueToken(token));
  if (!record || record.usedAt || record.revokedAt) throw new AuthError('AUTH_TOKEN_INVALID');
  if (record.expiresAt <= now) throw new AuthError('AUTH_TOKEN_EXPIRED');
  return record;
}
