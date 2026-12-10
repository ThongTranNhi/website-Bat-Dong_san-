import type { ListingContent } from '../shared/listing-types.js';
import {
  applyContentPatch,
  emptyContent,
  findMissingFields,
  priceUnitFor,
} from './listing-content.js';

function completeContent(): ListingContent {
  return {
    ...emptyContent({
      categoryId: 'cat-1',
      locationId: 'loc-1',
      transactionType: 'SALE',
    }),
    title: 'Nhà phố 3 tầng gần chợ',
    description: 'Mô tả đầy đủ',
    priceAmount: 5_000_000_000,
    publicAddress: 'Đường Trần Quốc Thảo',
    area: 62.5,
    legalStatus: 'PINK_BOOK',
    fullAddress: '12 Đường Trần Quốc Thảo',
    ownerName: 'Chủ nhà',
    ownerPhone: '0900000000',
  };
}

describe('listing content', () => {
  it('đơn vị giá suy ra từ loại giao dịch', () => {
    expect(priceUnitFor('SALE')).toBe('TOTAL');
    expect(priceUnitFor('RENT')).toBe('PER_MONTH');
    expect(
      emptyContent({
        categoryId: 'c',
        locationId: 'l',
        transactionType: 'RENT',
      }).priceUnit,
    ).toBe('PER_MONTH');
  });

  it('nội dung đủ dữ liệu không thiếu trường nào', () => {
    expect(findMissingFields(completeContent())).toEqual([]);
  });

  it('liệt kê các trường bắt buộc còn thiếu', () => {
    expect(
      findMissingFields(
        emptyContent({
          categoryId: 'c',
          locationId: 'l',
          transactionType: 'SALE',
        }),
      ),
    ).toEqual([
      'title',
      'description',
      'priceAmount',
      'area',
      'legalStatus',
      'publicAddress',
      'fullAddress',
      'ownerName',
      'ownerPhone',
    ]);
  });

  it('giá thỏa thuận không cần priceAmount', () => {
    expect(
      findMissingFields({
        ...completeContent(),
        priceAmount: null,
        isNegotiable: true,
      }),
    ).toEqual([]);
  });

  it('chuỗi chỉ có khoảng trắng bị coi là thiếu', () => {
    expect(findMissingFields({ ...completeContent(), title: '   ' })).toEqual([
      'title',
    ]);
  });

  it('áp dụng bản vá: chỉ đổi trường có trong patch, null để xóa giá trị', () => {
    const next = applyContentPatch(completeContent(), {
      title: 'Tiêu đề mới',
      bedrooms: 3,
      frontage: null,
    });
    expect(next).toMatchObject({
      title: 'Tiêu đề mới',
      bedrooms: 3,
      frontage: null,
      description: 'Mô tả đầy đủ',
    });
  });
});
