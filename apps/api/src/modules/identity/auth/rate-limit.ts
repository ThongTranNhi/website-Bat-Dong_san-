import { applyDecorators, UseGuards } from '@nestjs/common';
import { SkipThrottle, ThrottlerGuard } from '@nestjs/throttler';

/** Tên các throttler đăng ký trong IdentityModule. */
export const CREDENTIALS_THROTTLER = 'credentials';
export const REFRESH_THROTTLER = 'refresh';
export const PUBLIC_FORM_THROTTLER = 'public_form';

const ALL_THROTTLERS = [CREDENTIALS_THROTTLER, REFRESH_THROTTLER, PUBLIC_FORM_THROTTLER] as const;
type ThrottlerName = (typeof ALL_THROTTLERS)[number];

/** Gắn ThrottlerGuard và chỉ bật đúng một throttler; các throttler còn lại bị bỏ qua cho route này. */
function onlyThrottler(active: ThrottlerName) {
  const skip = Object.fromEntries(
    ALL_THROTTLERS.filter((name) => name !== active).map((name) => [name, true]),
  );
  return applyDecorators(UseGuards(ThrottlerGuard), SkipThrottle(skip));
}

/**
 * Rate limit cho endpoint nhận thông tin đăng nhập/token email (theo IP, theo từng endpoint).
 * Guard chỉ gắn ở các route cần, nên health check và route khác không bị ảnh hưởng.
 */
export const CredentialsRateLimit = () => onlyThrottler(CREDENTIALS_THROTTLER);

export const RefreshRateLimit = () => onlyThrottler(REFRESH_THROTTLER);

/** Rate limit cho form công khai không cần đăng nhập (theo IP, theo từng endpoint). */
export const PublicFormRateLimit = () => onlyThrottler(PUBLIC_FORM_THROTTLER);
