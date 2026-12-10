/**
 * Chuẩn hóa số điện thoại Việt Nam về dạng nội địa `0xxxxxxxxx` để chống trùng Contact.
 *
 * Chấp nhận khoảng trắng, dấu chấm, gạch ngang, ngoặc đơn và tiền tố +84 / 84 / 0084.
 * Trả `null` nếu sau khi chuẩn hóa không phải 10 chữ số (di động) hoặc 11 chữ số (cố định 02x).
 */
export function normalizeVietnamesePhone(input: string): string | null {
  const compact = input.trim().replace(/[\s.\-()]/g, '');
  if (!/^\+?\d+$/.test(compact)) return null;

  let digits = compact.replace(/^\+/, '');
  if (digits.startsWith('0084')) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith('84') && digits.length >= 11) digits = `0${digits.slice(2)}`;

  if (/^0[35789]\d{8}$/.test(digits)) return digits;
  if (/^02\d{9}$/.test(digits)) return digits;
  return null;
}

/** Che số điện thoại khi ghi log hoặc hiển thị một phần: 0901234567 → 090****567. */
export function maskPhone(phone: string): string {
  if (phone.length < 7) return '***';
  return `${phone.slice(0, 3)}${'*'.repeat(phone.length - 6)}${phone.slice(-3)}`;
}
