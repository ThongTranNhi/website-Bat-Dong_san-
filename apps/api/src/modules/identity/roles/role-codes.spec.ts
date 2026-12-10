import { highestRole, isRoleCode } from './role-codes.js';

describe('role codes', () => {
  it('chọn role có quyền cao nhất', () => {
    expect(highestRole(['MEMBER', 'ADMIN', 'EMPLOYEE'])).toBe('ADMIN');
    expect(highestRole(['TEAM_LEAD', 'SUPER_ADMIN'])).toBe('SUPER_ADMIN');
    expect(highestRole([])).toBe('MEMBER');
  });

  it('chỉ chấp nhận mã role hệ thống', () => {
    expect(isRoleCode('ADMIN')).toBe(true);
    expect(isRoleCode('admin')).toBe(false);
    expect(isRoleCode('ROOT')).toBe(false);
    expect(isRoleCode(1)).toBe(false);
  });
});
