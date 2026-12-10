import {
  type CanActivate,
  type ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthError } from '../shared/auth-error.js';
import {
  type AuthenticatedRequest,
  PERMISSIONS_KEY,
} from './auth.decorators.js';

/**
 * Guard toàn cục, chạy sau AuthGuard. Route có `@RequirePermissions(...)` chỉ cho phép user có đủ
 * mọi permission được yêu cầu; permission đọc từ database mỗi request, không lấy từ JWT.
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(@Inject(Reflector) private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[] | undefined>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required || required.length === 0) return true;

    const auth = context.switchToHttp().getRequest<AuthenticatedRequest>().auth;
    const granted = new Set(auth?.user.permissions ?? []);
    if (!auth || !required.every((permission) => granted.has(permission)))
      throw new AuthError('AUTH_FORBIDDEN');
    return true;
  }
}
