import { JwtService, TokenExpiredError } from '@nestjs/jwt';
import type { AppConfig } from '../../../config/env.js';
import { isRoleCode, type RoleCode } from '../roles/role-codes.js';
import { AuthError } from './auth-error.js';

export interface AccessTokenClaims {
  userId: string;
  sessionId: string;
  role: RoleCode;
}

type JwtConfig = AppConfig['auth']['jwt'];

interface AccessTokenPayload {
  sub?: unknown;
  sid?: unknown;
  role?: unknown;
}

const ALGORITHM = 'HS256';

/**
 * JWT access token: HS256, có issuer/audience, thời hạn ngắn. Payload chỉ gồm sub, sid, role;
 * không chứa email hay dữ liệu cá nhân. Token không được lưu trong database.
 */
export class AccessTokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: JwtConfig,
  ) {}

  sign(claims: AccessTokenClaims): Promise<string> {
    return this.jwt.signAsync(
      { sub: claims.userId, sid: claims.sessionId, role: claims.role },
      {
        secret: this.config.secret,
        algorithm: ALGORITHM,
        issuer: this.config.issuer,
        audience: this.config.audience,
        expiresIn: this.config.ttlSeconds,
      },
    );
  }

  async verify(token: string): Promise<AccessTokenClaims> {
    let payload: AccessTokenPayload;
    try {
      payload = await this.jwt.verifyAsync<AccessTokenPayload>(token, {
        secret: this.config.secret,
        algorithms: [ALGORITHM],
        issuer: this.config.issuer,
        audience: this.config.audience,
      });
    } catch (error) {
      throw new AuthError(error instanceof TokenExpiredError ? 'AUTH_TOKEN_EXPIRED' : 'AUTH_TOKEN_INVALID');
    }

    const { sub, sid, role } = payload;
    if (typeof sub !== 'string' || typeof sid !== 'string' || !isRoleCode(role)) {
      throw new AuthError('AUTH_TOKEN_INVALID');
    }
    return { userId: sub, sessionId: sid, role };
  }
}
