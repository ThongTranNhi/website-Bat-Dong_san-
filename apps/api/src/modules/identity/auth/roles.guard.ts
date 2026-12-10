import { type CanActivate, type ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { RoleCode } from '../roles/role-codes.js';
import { AuthError } from '../shared/auth-error.js';
import { type AuthenticatedRequest, ROLES_KEY } from './auth.decorators.js';

/**
 * Guard toàn cục, chạy sau AuthGuard. Route có `@Roles(...)` chỉ cho phép user có ít nhất một role
 * trong danh sách. Không có thứ bậc ngầm: muốn cho ADMIN và SUPER_ADMIN thì liệt kê cả hai.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(@Inject(Reflector) private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<RoleCode[] | undefined>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const auth = context.switchToHttp().getRequest<AuthenticatedRequest>().auth;
    if (!auth || !auth.user.roles.some((role) => required.includes(role))) throw new AuthError('AUTH_FORBIDDEN');
    return true;
  }
}
