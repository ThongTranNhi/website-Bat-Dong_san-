import { Injectable } from '@nestjs/common';
import { hash, verify } from '@node-rs/argon2';

/** Tối thiểu 10 ký tự; cho phép passphrase, không bắt buộc ký tự đặc biệt. */
export const PASSWORD_MIN_LENGTH = 10;
/** Giới hạn trên để tránh tấn công DoS bằng chuỗi rất dài. */
export const PASSWORD_MAX_LENGTH = 128;

// `Algorithm` của @node-rs/argon2 là const enum, không dùng được khi bật isolatedModules.
const ARGON2ID = 2;

/** Tham số Argon2id theo khuyến nghị OWASP: 19 MiB bộ nhớ, 2 vòng, 1 luồng. */
const ARGON2_OPTIONS = { algorithm: ARGON2ID, memoryCost: 19_456, timeCost: 2, parallelism: 1 } as const;

export abstract class PasswordHasher {
  abstract hash(password: string): Promise<string>;
  /** Trả false (không throw) khi sai mật khẩu hoặc hash không hợp lệ. */
  abstract verify(passwordHash: string, password: string): Promise<boolean>;
  /** Chạy một lần verify giả để thời gian phản hồi giống nhau khi email không tồn tại. */
  abstract verifyAgainstDummy(password: string): Promise<false>;
}

@Injectable()
export class Argon2PasswordHasher extends PasswordHasher {
  private dummyHash: Promise<string> | undefined;

  hash(password: string): Promise<string> {
    // Không trim hay chuẩn hóa: mật khẩu được hash đúng như người dùng nhập.
    return hash(password, ARGON2_OPTIONS);
  }

  async verify(passwordHash: string, password: string): Promise<boolean> {
    try {
      return await verify(passwordHash, password);
    } catch {
      return false;
    }
  }

  async verifyAgainstDummy(password: string): Promise<false> {
    this.dummyHash ??= hash('dummy-password-for-timing-equalization', ARGON2_OPTIONS);
    await this.verify(await this.dummyHash, password);
    return false;
  }
}
