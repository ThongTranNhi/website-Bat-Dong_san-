import { normalizeEmail } from './normalize-email.js';

describe('normalizeEmail', () => {
  it('trim và chuyển chữ thường', () => {
    expect(normalizeEmail('  Member.One@Example.TEST ')).toBe('member.one@example.test');
  });

  it('không thay đổi phần local khác (không bỏ dấu chấm hay +tag)', () => {
    expect(normalizeEmail('A.B+tag@example.test')).toBe('a.b+tag@example.test');
  });
});
