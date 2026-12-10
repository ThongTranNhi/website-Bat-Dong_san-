// Che thông tin nhạy cảm trước khi ghi log. Thông điệp lỗi của driver/ORM có thể chứa
// connection string, nên mọi log lỗi không rõ nguồn gốc đều phải đi qua đây.

const CONNECTION_STRING_PATTERN = /\b(postgres(?:ql)?|prisma(?:\+postgres)?):\/\/[^\s'"`]+/gi;
const CREDENTIAL_PAIR_PATTERN = /\b(password|passwd|pwd)=([^\s&;'"`]+)/gi;

export function redactSecrets(text: string): string {
  return text
    .replace(CONNECTION_STRING_PATTERN, (_match, scheme: string) => `${scheme}://[REDACTED]`)
    .replace(CREDENTIAL_PAIR_PATTERN, (_match, key: string) => `${key}=[REDACTED]`);
}
