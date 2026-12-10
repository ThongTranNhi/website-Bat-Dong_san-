import type { ClientContext, SessionRecord, SessionRevokeReason } from './session.types.js';

export interface NewSession extends ClientContext {
  userId: string;
  refreshTokenHash: string;
  tokenFamily: string;
  expiresAt: Date;
  now: Date;
}

export interface SessionRotation extends ClientContext {
  refreshTokenHash: string;
  expiresAt: Date;
  now: Date;
}

/** Port lưu trữ session/refresh token. */
export abstract class SessionsRepository {
  abstract create(input: NewSession): Promise<SessionRecord>;
  abstract findById(id: string): Promise<SessionRecord | null>;
  abstract findByRefreshTokenHash(refreshTokenHash: string): Promise<SessionRecord | null>;
  /**
   * Thu hồi session hiện tại (lý do ROTATED) và tạo session mới cùng token family, trong một transaction.
   * Chỉ thành công nếu session hiện tại chưa bị thu hồi; trả `null` nếu một request khác đã dùng token trước.
   */
  abstract rotate(currentSessionId: string, next: SessionRotation): Promise<SessionRecord | null>;
  abstract revokeFamily(tokenFamily: string, reason: SessionRevokeReason, now: Date): Promise<number>;
  abstract revokeAllForUser(userId: string, reason: SessionRevokeReason, now: Date): Promise<number>;
  /** Session chưa thu hồi và chưa hết hạn của user. */
  abstract listActiveForUser(userId: string, now: Date): Promise<SessionRecord[]>;
}
