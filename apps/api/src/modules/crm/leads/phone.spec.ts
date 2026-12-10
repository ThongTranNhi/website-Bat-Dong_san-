import { maskPhone, normalizeVietnamesePhone } from './phone.js';

describe('normalizeVietnamesePhone', () => {
  it.each([
    ['0901234567', '0901234567'],
    ['090 123 4567', '0901234567'],
    ['090.123.4567', '0901234567'],
    ['090-123-4567', '0901234567'],
    ['+84 901 234 567', '0901234567'],
    ['84901234567', '0901234567'],
    ['0084901234567', '0901234567'],
    ['(028) 7302 3456', '02873023456'],
    ['  0381234567  ', '0381234567'],
  ])('chuẩn hóa %s → %s', (input, expected) => {
    expect(normalizeVietnamesePhone(input)).toBe(expected);
  });

  it.each([
    ['', 'rỗng'],
    ['abc', 'chữ'],
    ['090123456', 'thiếu số'],
    ['09012345678', 'thừa số di động'],
    ['0101234567', 'đầu số không hợp lệ'],
    ['+1 415 555 0100', 'số nước ngoài'],
    ['0901234567;DROP', 'ký tự lạ'],
  ])('từ chối %s (%s)', (input) => {
    expect(normalizeVietnamesePhone(input)).toBeNull();
  });
});

describe('maskPhone', () => {
  it('chỉ giữ 3 số đầu và 3 số cuối', () => {
    expect(maskPhone('0901234567')).toBe('090****567');
  });
});
