/** Token dùng một lần gửi qua email (xác minh email, đặt lại mật khẩu). Chỉ lưu hash. */
export interface OneTimeTokenRecord {
  id: string;
  userId: string;
  expiresAt: Date;
  usedAt: Date | null;
  revokedAt: Date | null;
}

export interface NewOneTimeToken {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  now: Date;
}

/** Thao tác chung cho hai loại token. */
export abstract class OneTimeTokenRepository {
  /** Vô hiệu mọi token chưa dùng của user rồi tạo token mới, trong một transaction. */
  abstract replaceToken(input: NewOneTimeToken): Promise<void>;
  abstract findByHash(tokenHash: string): Promise<OneTimeTokenRecord | null>;
}

export abstract class EmailVerificationTokenRepository extends OneTimeTokenRepository {
  /**
   * Đánh dấu token đã dùng và kích hoạt user (ACTIVE + emailVerifiedAt) trong một transaction.
   * Chỉ thành công nếu token chưa dùng, chưa bị thu hồi, chưa hết hạn; trả false nếu thua race.
   */
  abstract consumeAndVerifyUser(tokenId: string, now: Date): Promise<boolean>;
}

export abstract class PasswordResetTokenRepository extends OneTimeTokenRepository {
  /**
   * Trong một transaction: đánh dấu token đã dùng, cập nhật password hash, vô hiệu các token reset khác
   * và thu hồi mọi session của user. Trả false nếu token không còn hợp lệ (thua race).
   */
  abstract consumeAndResetPassword(tokenId: string, passwordHash: string, now: Date): Promise<boolean>;
}
