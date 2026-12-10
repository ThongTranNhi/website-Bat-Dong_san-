import { Inject, Injectable, Logger } from '@nestjs/common';
import { Clock } from '../../identity/index.js';
import type { CreateLeadBody, ListLeadsQuery } from './lead.schemas.js';
import { type LeadListItem, LeadsRepository } from './leads.repository.js';

/** Cùng khách, cùng form, cùng bất động sản trong khoảng này được coi là gửi lặp và không tạo Lead mới. */
export const DUPLICATE_WINDOW_MINUTES = 15;

export type SubmitOutcome = 'created' | 'duplicate' | 'discarded';

export interface LeadPage {
  items: LeadListItem[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(
    @Inject(LeadsRepository) private readonly leads: LeadsRepository,
    @Inject(Clock) private readonly clock: Clock,
  ) {}

  /**
   * Nhận yêu cầu từ form công khai: ghép hoặc tạo Contact theo số điện thoại, rồi tạo Lead trạng thái NEW.
   * Kết quả chỉ dùng nội bộ (log, test); phản hồi HTTP luôn giống nhau để không tiết lộ khách đã tồn tại.
   */
  async submit(body: CreateLeadBody): Promise<SubmitOutcome> {
    // Honeypot có dữ liệu: gần như chắc chắn là bot. Bỏ qua nhưng vẫn trả thành công cho bot.
    if (body.website?.trim()) {
      this.logger.warn(`Discarded lead submission (honeypot) source=${body.source}`);
      return 'discarded';
    }

    const now = this.clock.now();
    const listingId = body.listingSlug ? await this.leads.findPublishedListingId(body.listingSlug) : null;
    const interest = body.interest ?? null;

    const contact = await this.leads.findOrCreateContact({
      fullName: body.fullName,
      phone: body.phone,
      email: body.email ?? null,
    });

    const isDuplicate = await this.leads.hasRecentDuplicate({
      contactId: contact.id,
      source: body.source,
      listingId,
      interest,
      createdAfter: new Date(now.getTime() - DUPLICATE_WINDOW_MINUTES * 60_000),
    });
    if (isDuplicate) return 'duplicate';

    const lead = await this.leads.createLead({
      contactId: contact.id,
      source: body.source,
      listingId,
      interest,
      preferredSchedule: body.preferredSchedule ?? null,
      message: body.message ?? null,
      pagePath: body.pagePath ?? null,
      consentVersion: body.consentVersion,
      consentedAt: now,
    });
    // Không ghi tên, số điện thoại hay email vào log.
    this.logger.log(`Lead created id=${lead.id} source=${body.source}`);
    return 'created';
  }

  async list(query: ListLeadsQuery): Promise<LeadPage> {
    const { items, totalItems } = await this.leads.list(query);
    return {
      items,
      page: query.page,
      pageSize: query.pageSize,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / query.pageSize)),
    };
  }
}
