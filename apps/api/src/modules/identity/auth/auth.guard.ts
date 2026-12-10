import { type CanActivate, type ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthError } from '../shared/auth-error.js';
import { type AuthenticatedRequest, IS_PUBLIC_KEY } from './auth.decorators.js';
import { AuthenticationService } from './authentication.service.js';

const BEARER_PATTERN = /^Bearer ([A-Za-z0-9._-]+)$/;

/** Guard toàn cục: mọi route yêu cầu access token hợp lệ, trừ route có `@Public()`. */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @Inject(Reflector) private readonly reflector: Reflector,
    @Inject(AuthenticationService) private readonly authentication: AuthenticationService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const match = BEARER_PATTERN.exec(request.headers.authorization ?? '');
    if (!match) throw new AuthError('AUTH_UNAUTHENTICATED');

    request.auth = await this.authentication.authenticate(match[1]);
    return true;
  }
}
