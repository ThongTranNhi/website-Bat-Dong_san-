import { randomBytes } from 'node:crypto';

const MAX_BASE_LENGTH = 80;
const SUFFIX_LENGTH = 8;
const FALLBACK_BASE = 'tin-dang';
const SUFFIX_ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

/** "Nhà phố Quận 3" → "nha-pho-quan-3": bỏ dấu tiếng Việt, chữ thường, nối bằng gạch ngang. */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, MAX_BASE_LENGTH)
    .replace(/^-+|-+$/g, '');
}

function randomSuffix(): string {
  return Array.from(
    randomBytes(SUFFIX_LENGTH),
    (byte) => SUFFIX_ALPHABET[byte % SUFFIX_ALPHABET.length],
  ).join('');
}

/** Slug công khai = phần đọc được + hậu tố ngẫu nhiên; trùng hiếm khi xảy ra và được thử lại khi lưu. */
export function buildListingSlug(title: string): string {
  return `${slugify(title) || FALLBACK_BASE}-${randomSuffix()}`;
}
