import type { UserAccount } from './user.types.js';

export interface NewPendingMember {
  email: string;
  normalizedEmail: string;
  passwordHash: string;
  displayName: string;
  verificationToken: { tokenHash: string; expiresAt: Date };
}

/** Port lưu trữ user. Bản Prisma dùng ở runtime; test dùng bản in-memory. User đã xóa mềm bị bỏ qua. */
export abstract class UsersRepository {
  abstract findByNormalizedEmail(normalizedEmail: string): Promise<UserAccount | null>;
  abstract findById(id: string): Promise<UserAccount | null>;
  /**
   * Tạo user PENDING_VERIFICATION + profile + role MEMBER + token xác minh trong một transaction.
   * Trả `null` nếu email (đã chuẩn hóa) đã tồn tại, kể cả khi hai request đăng ký chạy đồng thời.
   */
  abstract createPendingMember(input: NewPendingMember): Promise<UserAccount | null>;
  abstract recordLogin(userId: string, at: Date): Promise<void>;
}
