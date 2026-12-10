import type { RoleCode } from '../roles/role-codes.js';

export type UserStatus = 'PENDING_VERIFICATION' | 'ACTIVE' | 'SUSPENDED' | 'DISABLED';

/** Tài khoản kèm profile và role, dùng nội bộ trong Identity. Không trả trực tiếp ra API. */
export interface UserAccount {
  id: string;
  email: string;
  normalizedEmail: string;
  passwordHash: string;
  status: UserStatus;
  emailVerifiedAt: Date | null;
  lastLoginAt: Date | null;
  displayName: string;
  roles: RoleCode[];
  /** Mã permission gộp từ mọi role của user (bảng role_permissions). */
  permissions: string[];
}

/** Dữ liệu an toàn để trả cho chính người dùng (GET /auth/me). */
export interface CurrentUserView {
  id: string;
  email: string;
  displayName: string;
  role: RoleCode;
  emailVerifiedAt: string | null;
}
