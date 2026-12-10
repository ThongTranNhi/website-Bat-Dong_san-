import type { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthError } from '../shared/auth-error.js';
import type { UserAccount } from '../users/user.types.js';
import { PERMISSIONS_KEY } from './auth.decorators.js';
import { PermissionsGuard } from './permissions.guard.js';

function contextFor(
  required: string[] | undefined,
  permissions: string[] | null,
): ExecutionContext {
  const handler = () => undefined;
  if (required) Reflect.defineMetadata(PERMISSIONS_KEY, required, handler);
  const auth =
    permissions === null
      ? undefined
      : { sessionId: 's', user: { permissions } as unknown as UserAccount };
  return {
    getHandler: () => handler,
    getClass: () => class Controller {},
    switchToHttp: () => ({ getRequest: () => ({ auth }) }),
  } as unknown as ExecutionContext;
}

function expectForbidden(run: () => unknown) {
  try {
    run();
  } catch (error) {
    expect(error).toBeInstanceOf(AuthError);
    expect((error as AuthError).code).toBe('AUTH_FORBIDDEN');
    return;
  }
  throw new Error('expected AUTH_FORBIDDEN');
}

describe('PermissionsGuard', () => {
  const guard = new PermissionsGuard(new Reflector());

  it('cho qua khi route không yêu cầu permission', () => {
    expect(guard.canActivate(contextFor(undefined, []))).toBe(true);
  });

  it('cho qua khi user có đủ mọi permission được yêu cầu', () => {
    expect(
      guard.canActivate(
        contextFor(
          ['a.b.read', 'a.b.write'],
          ['a.b.read', 'a.b.write', 'x.y.z'],
        ),
      ),
    ).toBe(true);
  });

  it('từ chối khi thiếu một permission', () => {
    expectForbidden(() =>
      guard.canActivate(contextFor(['a.b.read', 'a.b.write'], ['a.b.read'])),
    );
  });

  it('từ chối khi chưa xác thực', () => {
    expectForbidden(() => guard.canActivate(contextFor(['a.b.read'], null)));
  });
});
