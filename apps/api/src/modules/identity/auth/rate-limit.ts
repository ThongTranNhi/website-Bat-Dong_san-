import { applyDecorators, UseGuards } from '@nestjs/common';
import { SkipThrottle, ThrottlerGuard } from '@nestjs/throttler';

/** Tên các throttler đăng ký trong IdentityModule. */
export const CREDENTIALS_THROTTLER = 'credentials';
export const REFRESH_THROTTLER = 'refresh';

/**
 * Rate limit cho endpoint nhận thông tin đăng nhập/token email (theo IP, theo từng endpoint).
 * Guard chỉ gắn ở các route cần, nên health check và route khác không bị ảnh hưởng.
 */
export const CredentialsRateLimit = () =>
  applyDecorators(UseGuards(ThrottlerGuard), SkipThrottle({ [REFRESH_THROTTLER]: true }));

export const RefreshRateLimit = () =>
  applyDecorators(UseGuards(ThrottlerGuard), SkipThrottle({ [CREDENTIALS_THROTTLER]: true }));
