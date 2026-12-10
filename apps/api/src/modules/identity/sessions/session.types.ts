export type SessionRevokeReason =
  | 'LOGOUT'
  | 'LOGOUT_ALL'
  | 'ROTATED'
  | 'REUSE_DETECTED'
  | 'PASSWORD_RESET'
  | 'REVOKED_BY_USER'
  | 'ACCOUNT_INACTIVE';

/** Một dòng session ứng với một refresh token. Dữ liệu nội bộ. */
export interface SessionRecord {
  id: string;
  userId: string;
  refreshTokenHash: string;
  tokenFamily: string;
  userAgent: string | null;
  ipAddress: string | null;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt: Date | null;
  revokedReason: SessionRevokeReason | null;
  createdAt: Date;
}

/** Thông tin thiết bị lấy từ request. */
export interface ClientContext {
  userAgent: string | null;
  ipAddress: string | null;
}

/** Dữ liệu session trả cho chính người dùng: không có hash token, không có IP. */
export interface SessionView {
  id: string;
  userAgent: string | null;
  lastUsedAt: string;
  expiresAt: string;
  isCurrent: boolean;
}
