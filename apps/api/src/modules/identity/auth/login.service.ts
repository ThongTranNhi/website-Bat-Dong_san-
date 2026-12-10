import { Inject, Injectable } from '@nestjs/common';
import { type IssuedTokens, SessionService } from '../sessions/session.service.js';
import type { ClientContext } from '../sessions/session.types.js';
import { AuthError } from '../shared/auth-error.js';
import { Clock } from '../shared/clock.js';
import { PasswordHasher } from '../shared/password-hasher.js';
import { SecurityAuditLog } from '../shared/security-audit.js';
import { normalizeEmail } from '../users/normalize-email.js';
import { UsersRepository } from '../users/users.repository.js';

export interface LoginInput {
  email: string;
  password: string;
}

@Injectable()
export class LoginService {
  constructor(
    @Inject(UsersRepository) private readonly users: UsersRepository,
    @Inject(PasswordHasher) private readonly hasher: PasswordHasher,
    @Inject(SessionService) private readonly sessions: SessionService,
    @Inject(SecurityAuditLog) private readonly audit: SecurityAuditLog,
    @Inject(Clock) private readonly clock: Clock,
  ) {}

  /**
   * Email không tồn tại và sai mật khẩu trả cùng một lỗi, cùng tốn một lần verify Argon2.
   * Trạng thái tài khoản (chưa xác minh, bị khóa) chỉ được báo khi mật khẩu đúng.
   */
  async login(input: LoginInput, client: ClientContext): Promise<IssuedTokens> {
    const user = await this.users.findByNormalizedEmail(normalizeEmail(input.email));

    const passwordMatches = user
      ? await this.hasher.verify(user.passwordHash, input.password)
      : await this.hasher.verifyAgainstDummy(input.password);

    if (!user || !passwordMatches) {
      await this.audit.record({
        type: 'LOGIN_FAILED',
        userId: user?.id,
        reason: user ? 'WRONG_PASSWORD' : 'UNKNOWN_EMAIL',
        ...client,
      });
      throw new AuthError('AUTH_INVALID_CREDENTIALS');
    }

    if (user.status === 'PENDING_VERIFICATION') {
      await this.audit.record({ type: 'LOGIN_FAILED', userId: user.id, reason: 'EMAIL_NOT_VERIFIED', ...client });
      throw new AuthError('AUTH_EMAIL_NOT_VERIFIED');
    }
    if (user.status !== 'ACTIVE') {
      await this.audit.record({ type: 'LOGIN_FAILED', userId: user.id, reason: 'ACCOUNT_INACTIVE', ...client });
      throw new AuthError('AUTH_ACCOUNT_DISABLED');
    }

    const tokens = await this.sessions.issue(user, client);
    await this.users.recordLogin(user.id, this.clock.now());
    await this.audit.record({ type: 'LOGIN_SUCCEEDED', userId: user.id, sessionId: tokens.sessionId, ...client });
    return tokens;
  }
}
