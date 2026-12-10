import { z } from 'zod';
import { ROLE_CODES } from '../roles/role-codes.js';
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '../shared/password-hasher.js';

// Schema request dùng `z.strictObject`: field lạ (ví dụ "role") bị từ chối với 400, chống mass assignment.
// Mật khẩu không bị trim hay biến đổi.

const emailField = z.string().trim().max(254).pipe(z.email());
const newPasswordField = z.string().min(PASSWORD_MIN_LENGTH).max(PASSWORD_MAX_LENGTH);
/** Token gửi qua email: 43 ký tự base64url; cho phép khoảng rộng hơn để không lộ định dạng. */
const emailTokenField = z.string().min(20).max(256);

export const registerBodySchema = z.strictObject({
  email: emailField,
  password: newPasswordField,
  displayName: z.string().trim().min(1).max(100),
});

export const loginBodySchema = z.strictObject({
  email: emailField,
  // Khi đăng nhập chỉ giới hạn độ dài tối đa, không áp quy tắc tối thiểu.
  password: z.string().min(1).max(PASSWORD_MAX_LENGTH),
});

export const emailBodySchema = z.strictObject({ email: emailField });

export const tokenBodySchema = z.strictObject({ token: emailTokenField });

export const resetPasswordBodySchema = z.strictObject({
  token: emailTokenField,
  password: newPasswordField,
});

export const sessionIdParamSchema = z.uuid();

// ----- Response (dùng cho tài liệu Swagger) -----

export const accessTokenResponseSchema = z.object({
  accessToken: z.string().describe('JWT, gửi trong header Authorization: Bearer <token>'),
  tokenType: z.literal('Bearer'),
  expiresIn: z.number().int().describe('Số giây còn hiệu lực'),
});

export const acceptedResponseSchema = z.object({ message: z.string() });

export const currentUserResponseSchema = z.object({
  id: z.uuid(),
  email: z.string(),
  displayName: z.string(),
  role: z.enum(ROLE_CODES),
  emailVerifiedAt: z.string().nullable(),
});

export const sessionListResponseSchema = z.object({
  sessions: z.array(
    z.object({
      id: z.uuid(),
      userAgent: z.string().nullable(),
      lastUsedAt: z.string(),
      expiresAt: z.string(),
      isCurrent: z.boolean(),
    }),
  ),
});

export const errorResponseSchema = z.object({
  statusCode: z.number().int(),
  error: z.string(),
  code: z.string().optional().describe('Mã lỗi ổn định, ví dụ AUTH_INVALID_CREDENTIALS'),
  message: z.union([z.string(), z.array(z.string())]),
  requestId: z.string().optional(),
  path: z.string(),
  timestamp: z.string(),
});

export type RegisterBody = z.infer<typeof registerBodySchema>;
export type LoginBody = z.infer<typeof loginBodySchema>;
export type EmailBody = z.infer<typeof emailBodySchema>;
export type TokenBody = z.infer<typeof tokenBodySchema>;
export type ResetPasswordBody = z.infer<typeof resetPasswordBodySchema>;
