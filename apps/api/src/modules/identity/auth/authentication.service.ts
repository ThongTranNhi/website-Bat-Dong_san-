import { Inject, Injectable } from '@nestjs/common';
import { SessionsRepository } from '../sessions/sessions.repository.js';
import { AccessTokenService } from '../shared/access-token.service.js';
import { AuthError } from '../shared/auth-error.js';
import { Clock } from '../shared/clock.js';
import type { UserAccount } from '../users/user.types.js';
import { UsersRepository } from '../users/users.repository.js';

export interface AuthContext {
  user: UserAccount;
  sessionId: string;
}

/**
 * Xác thực access token cho mỗi request: chữ ký, issuer, audience, hạn dùng, rồi kiểm tra session
 * còn hiệu lực và user còn ACTIVE trong database. Nhờ vậy logout và khóa tài khoản có hiệu lực ngay.
 */
@Injectable()
export class AuthenticationService {
  constructor(
    @Inject(AccessTokenService) private readonly accessTokens: AccessTokenService,
    @Inject(SessionsRepository) private readonly sessions: SessionsRepository,
    @Inject(UsersRepository) private readonly users: UsersRepository,
    @Inject(Clock) private readonly clock: Clock,
  ) {}

  async authenticate(accessToken: string): Promise<AuthContext> {
    const claims = await this.accessTokens.verify(accessToken);

    const session = await this.sessions.findById(claims.sessionId);
    if (!session || session.userId !== claims.userId) throw new AuthError('AUTH_TOKEN_INVALID');
    if (session.revokedAt || session.expiresAt <= this.clock.now()) throw new AuthError('AUTH_SESSION_REVOKED');

    const user = await this.users.findById(claims.userId);
    if (!user) throw new AuthError('AUTH_TOKEN_INVALID');
    if (user.status !== 'ACTIVE') throw new AuthError('AUTH_ACCOUNT_DISABLED');

    return { user, sessionId: session.id };
  }
}
