import { Injectable, Logger } from '@nestjs/common';

/**
 * Email của Identity. `token` là giá trị rõ cần đưa vào liên kết; chỉ adapter gửi email thật
 * được dùng nó, và không bao giờ ghi log.
 */
export type AuthEmail =
  | { type: 'EMAIL_VERIFICATION'; to: string; token: string }
  | { type: 'PASSWORD_RESET'; to: string; token: string }
  | { type: 'ACCOUNT_ALREADY_EXISTS'; to: string };

/** Port gửi email. Chưa có nhà cung cấp email thật ở giai đoạn này. */
export abstract class EmailSender {
  abstract send(email: AuthEmail): Promise<void>;
}

/** Adapter cho development: không gửi gì, chỉ ghi loại sự kiện (không ghi địa chỉ, token hay URL). */
@Injectable()
export class NoopEmailSender extends EmailSender {
  private readonly logger = new Logger(NoopEmailSender.name);

  async send(email: AuthEmail): Promise<void> {
    this.logger.log(`Email not sent (no provider configured): ${email.type}`);
  }
}
