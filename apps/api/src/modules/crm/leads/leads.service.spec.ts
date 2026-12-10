import { InMemoryLeadsRepository } from '../../../../test/support/crm-fakes.js';
import { FakeClock } from '../../../../test/support/identity-fakes.js';
import { type CreateLeadBody, createLeadBodySchema } from './lead.schemas.js';
import { DUPLICATE_WINDOW_MINUTES, LeadsService } from './leads.service.js';

function body(overrides: Record<string, unknown> = {}): CreateLeadBody {
  return createLeadBodySchema.parse({
    source: 'VIEWING_REQUEST',
    fullName: 'Nguyễn Văn A',
    phone: '090 123 4567',
    consent: true,
    consentVersion: '2026-12',
    ...overrides,
  });
}

describe('LeadsService.submit', () => {
  let clock: FakeClock;
  let repository: InMemoryLeadsRepository;
  let service: LeadsService;

  beforeEach(() => {
    clock = new FakeClock();
    repository = new InMemoryLeadsRepository(clock);
    service = new LeadsService(repository, clock);
  });

  it('tạo Contact theo số đã chuẩn hóa và Lead trạng thái NEW kèm consent', async () => {
    await expect(service.submit(body({ preferredSchedule: 'Thứ Bảy 09:00' }))).resolves.toBe('created');

    expect(repository.contacts).toEqual([
      expect.objectContaining({ fullName: 'Nguyễn Văn A', phone: '0901234567', email: null }),
    ]);
    expect(repository.leads).toEqual([
      expect.objectContaining({
        source: 'VIEWING_REQUEST',
        status: 'NEW',
        preferredSchedule: 'Thứ Bảy 09:00',
        consentVersion: '2026-12',
        consentedAt: clock.now(),
      }),
    ]);
  });

  it('ghép vào Contact cũ, không ghi đè họ tên, chỉ bổ sung email còn thiếu', async () => {
    await service.submit(body());
    await service.submit(
      body({ source: 'PRICE_LIST', fullName: 'Tên Khác', phone: '+84901234567', email: 'A@Example.com' }),
    );

    expect(repository.contacts).toHaveLength(1);
    expect(repository.contacts[0]).toMatchObject({ fullName: 'Nguyễn Văn A', email: 'a@example.com' });
    expect(repository.leads).toHaveLength(2);
  });

  it('gắn Lead với tin đang công khai khi slug khớp (BR-007), bỏ qua slug không khớp', async () => {
    repository.publishedListings.set('can-ho-thao-dien', 'listing-1');

    await service.submit(body({ listingSlug: 'can-ho-thao-dien' }));
    await service.submit(body({ listingSlug: 'tin-khong-ton-tai', source: 'PRICE_LIST' }));

    expect(repository.leads.map((lead) => lead.listingId)).toEqual(['listing-1', null]);
  });

  it(`không tạo Lead trùng trong ${DUPLICATE_WINDOW_MINUTES} phút, tạo lại sau khoảng đó`, async () => {
    await expect(service.submit(body({ interest: 'The OpusK' }))).resolves.toBe('created');
    await expect(service.submit(body({ interest: 'The OpusK' }))).resolves.toBe('duplicate');
    // Khác bất động sản quan tâm thì là yêu cầu mới.
    await expect(service.submit(body({ interest: 'Masteri Thảo Điền' }))).resolves.toBe('created');

    clock.advanceMinutes(DUPLICATE_WINDOW_MINUTES + 1);
    await expect(service.submit(body({ interest: 'The OpusK' }))).resolves.toBe('created');
    expect(repository.leads).toHaveLength(3);
  });

  it('bỏ qua yêu cầu có honeypot mà không lưu gì', async () => {
    await expect(service.submit(body({ website: 'http://spam.example' }))).resolves.toBe('discarded');
    expect(repository.contacts).toHaveLength(0);
    expect(repository.leads).toHaveLength(0);
  });
});

describe('createLeadBodySchema', () => {
  const valid = {
    source: 'CONSULTATION',
    fullName: 'Khách',
    phone: '0901234567',
    consent: true,
    consentVersion: '2026-12',
  };

  it.each([
    ['thiếu consent', { consent: undefined }],
    ['consent false', { consent: false }],
    ['số điện thoại sai', { phone: '12345' }],
    ['email sai', { email: 'khong-phai-email' }],
    ['source lạ', { source: 'ADMIN' }],
    ['field lạ (mass assignment)', { status: 'WON' }],
    ['họ tên rỗng', { fullName: '   ' }],
  ])('từ chối %s', (_label, overrides) => {
    expect(createLeadBodySchema.safeParse({ ...valid, ...overrides }).success).toBe(false);
  });

  it('bỏ query string khỏi pagePath và coi chuỗi rỗng là không gửi', () => {
    const parsed = createLeadBodySchema.parse({
      ...valid,
      pagePath: '/category.html?cat=ban-dat&utm_source=x#top',
      email: '  ',
      message: '',
    });
    expect(parsed).toMatchObject({ pagePath: '/category.html', email: undefined, message: undefined });
  });
});
