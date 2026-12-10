import { createParamDecorator, type ExecutionContext, SetMetadata } from '@nestjs/common';
import type { Request } from 'express';
import type { RoleCode } from '../roles/role-codes.js';
import { AuthError } from '../shared/auth-error.js';
import type { AuthContext } from './authentication.service.js';

export const IS_PUBLIC_KEY = 'identity:isPublic';
export const ROLES_KEY = 'identity:roles';
export const PERMISSIONS_KEY = 'identity:permissions';

/** Request sau khi AuthGuard xác thực thành công. */
export interface AuthenticatedRequest extends Request {
  auth?: AuthContext;
}

/** Bỏ qua AuthGuard toàn cục. Mặc định mọi route đều yêu cầu đăng nhập. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

/** Yêu cầu user có ít nhất một trong các role (kiểm tra role thật trong database, không dựa vào JWT). */
export const Roles = (...roles: RoleCode[]) => SetMetadata(ROLES_KEY, roles);

/** Yêu cầu user có đủ mọi permission trong danh sách (lấy từ database qua role của user). */
export const RequirePermissions = (...permissions: string[]) => SetMetadata(PERMISSIONS_KEY, permissions);

/** Lấy user và session hiện tại do AuthGuard gắn vào request. */
export const CurrentAuth = createParamDecorator((_data: unknown, context: ExecutionContext): AuthContext => {
  const auth = context.switchToHttp().getRequest<AuthenticatedRequest>().auth;
  if (!auth) throw new AuthError('AUTH_UNAUTHENTICATED');
  return auth;
});
