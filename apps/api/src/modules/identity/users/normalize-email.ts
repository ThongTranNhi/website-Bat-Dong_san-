/**
 * Chuẩn hóa email để tra cứu và kiểm tra trùng: trim và chuyển chữ thường.
 * Không bỏ dấu chấm hay "+tag" vì quy tắc đó chỉ đúng với một số nhà cung cấp email.
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
