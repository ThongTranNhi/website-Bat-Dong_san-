import { HttpException, HttpStatus } from '@nestjs/common';

export const AUTH_ERROR_CODES = {
  AUTH_UNAUTHENTICATED: HttpStatus.UNAUTHORIZED,
  AUTH_INVALID_CREDENTIALS: HttpStatus.UNAUTHORIZED,
  AUTH_EMAIL_NOT_VERIFIED: HttpStatus.FORBIDDEN,
  AUTH_ACCOUNT_DISABLED: HttpStatus.FORBIDDEN,
  AUTH_TOKEN_INVALID: HttpStatus.UNAUTHORIZED,
  AUTH_TOKEN_EXPIRED: HttpStatus.UNAUTHORIZED,
  AUTH_SESSION_REVOKED: HttpStatus.UNAUTHORIZED,
  AUTH_FORBIDDEN: HttpStatus.FORBIDDEN,
  AUTH_SESSION_NOT_FOUND: HttpStatus.NOT_FOUND,
} as const;

export type AuthErrorCode = keyof typeof AUTH_ERROR_CODES;

/** Thông điệp công khai: chung chung, không tiết lộ email có tồn tại hay chi tiết nội bộ. */
const PUBLIC_MESSAGES: Record<AuthErrorCode, string> = {
  AUTH_UNAUTHENTICATED: 'Authentication is required',
  AUTH_INVALID_CREDENTIALS: 'Invalid email or password',
  AUTH_EMAIL_NOT_VERIFIED: 'Email address has not been verified',
  AUTH_ACCOUNT_DISABLED: 'Account is not allowed to sign in',
  AUTH_TOKEN_INVALID: 'Token is invalid',
  AUTH_TOKEN_EXPIRED: 'Token has expired',
  AUTH_SESSION_REVOKED: 'Session is no longer valid',
  AUTH_FORBIDDEN: 'You do not have permission to perform this action',
  AUTH_SESSION_NOT_FOUND: 'Session not found',
};

/** Lỗi xác thực/phân quyền có mã ổn định để frontend xử lý. */
export class AuthError extends HttpException {
  constructor(readonly code: AuthErrorCode) {
    const status = AUTH_ERROR_CODES[code];
    super({ code, message: PUBLIC_MESSAGES[code] }, status);
  }
}
