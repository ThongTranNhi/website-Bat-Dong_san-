import { buildListingSlug, slugify } from './listing-slug.js';

describe('listing slug', () => {
  it('bỏ dấu tiếng Việt, chữ thường, nối bằng gạch ngang', () => {
    expect(slugify('Nhà phố 3 tầng, hẻm rộng – Quận 3!')).toBe(
      'nha-pho-3-tang-hem-rong-quan-3',
    );
    expect(slugify('Đất nền ĐÔNG Nam')).toBe('dat-nen-dong-nam');
  });

  it('giới hạn độ dài và không để gạch ngang ở đầu/cuối', () => {
    const slug = slugify(`${'a'.repeat(200)} kết thúc`);
    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug).not.toMatch(/^-|-$/);
  });

  it('tiêu đề không có ký tự hợp lệ vẫn cho ra slug', () => {
    expect(buildListingSlug('!!!')).toMatch(/^tin-dang-[a-z0-9]{8}$/);
  });

  it('thêm hậu tố ngẫu nhiên để tránh trùng, định dạng hợp lệ', () => {
    const first = buildListingSlug('Căn hộ view sông');
    const second = buildListingSlug('Căn hộ view sông');
    expect(first).toMatch(/^can-ho-view-song-[a-z0-9]{8}$/);
    expect(first).not.toBe(second);
    expect(first).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
