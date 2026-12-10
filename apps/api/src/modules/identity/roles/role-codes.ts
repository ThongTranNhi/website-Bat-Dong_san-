/** Role hệ thống, xếp theo mức quyền tăng dần. Dữ liệu role/permission nằm trong database (bảng roles). */
export const ROLE_CODES = ['MEMBER', 'EMPLOYEE', 'TEAM_LEAD', 'ADMIN', 'SUPER_ADMIN'] as const;

export type RoleCode = (typeof ROLE_CODES)[number];

/** Role duy nhất được tạo qua đăng ký công khai. */
export const PUBLIC_REGISTRATION_ROLE: RoleCode = 'MEMBER';

export function isRoleCode(value: unknown): value is RoleCode {
  return typeof value === 'string' && (ROLE_CODES as readonly string[]).includes(value);
}

/**
 * Role có quyền cao nhất trong danh sách, dùng cho claim `role` của access token.
 * Danh sách rỗng trả MEMBER (mức thấp nhất); phân quyền thật vẫn kiểm tra danh sách role đầy đủ.
 */
export function highestRole(roles: readonly RoleCode[]): RoleCode {
  return roles.reduce<RoleCode>(
    (highest, role) => (ROLE_CODES.indexOf(role) > ROLE_CODES.indexOf(highest) ? role : highest),
    'MEMBER',
  );
}
