import { Inject, Injectable } from '@nestjs/common';
import { APP_CONFIG } from '../../../config/app-config.token.js';
import type { AppConfig } from '../../../config/env.js';
import { addMinutes, Clock } from '../shared/clock.js';
import { EmailSender } from '../shared/email-sender.js';
import { generateOpaqueToken, hashOpaqueToken } from '../shared/opaque-token.js';
import { PasswordHasher } from '../shared/password-hasher.js';
import { SecurityAuditLog } from '../shared/security-audit.js';
import { normalizeEmail } from '../users/normalize-email.js';
import { UsersRepository } from '../users/users.repository.js';

export interface RegistrationInput {
  email: string;
  password: string;
  displayName: string;
}

/**
 * Đăng ký công khai: luôn tạo MEMBER ở trạng thái PENDING_VERIFICATION, không đăng nhập ngay.
 * Kết quả giống nhau dù email đã tồn tại hay chưa (chống dò email); khi trùng, chủ email nhận
 * thông báo "tài khoản đã tồn tại" thay vì người gọi nhận lỗi.
 */
@Injectable()
export class RegistrationService {
  constructor(
    @Inject(UsersRepository) private readonly users: UsersRepository,
    @Inject(PasswordHasher) private readonly hasher: PasswordHasher,
    @Inject(EmailSender) private readonly email: EmailSender,
    @Inject(SecurityAuditLog) private readonly audit: SecurityAuditLog,
    @Inject(Clock) private readonly clock: Clock,
    @Inject(APP_CONFIG) private readonly config: AppConfig,
  ) {}

  async register(input: RegistrationInput): Promise<void> {
    const email = input.email.trim();
    const normalizedEmail = normalizeEmail(email);
    // Luôn hash trước khi kiểm tra trùng, để thời gian phản hồi không tiết lộ email đã tồn tại.
    const passwordHash = await this.hasher.hash(input.password);

    if (await this.users.findByNormalizedEmail(normalizedEmail)) {
      await this.email.send({ type: 'ACCOUNT_ALREADY_EXISTS', to: normalizedEmail });
      return;
    }

    const token = generateOpaqueToken();
    const user = await this.users.createPendingMember({
      email,
      normalizedEmail,
      passwordHash,
      displayName: input.displayName,
      verificationToken: {
        tokenHash: hashOpaqueToken(token),
        expiresAt: addMinutes(this.clock.now(), this.config.auth.emailVerificationTtlMinutes),
      },
    });

    // `null`: một request khác vừa đăng ký cùng email (race) — xử lý như trường hợp trùng.
    if (!user) {
      await this.email.send({ type: 'ACCOUNT_ALREADY_EXISTS', to: normalizedEmail });
      return;
    }

    await this.email.send({ type: 'EMAIL_VERIFICATION', to: normalizedEmail, token });
    await this.audit.record({ type: 'USER_REGISTERED', userId: user.id });
  }
}
