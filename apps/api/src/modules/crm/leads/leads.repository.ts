import type { LeadSource, LeadStatus } from './lead.schemas.js';

export interface ContactRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
}

export interface NewLead {
  contactId: string;
  source: LeadSource;
  listingId: string | null;
  interest: string | null;
  preferredSchedule: string | null;
  message: string | null;
  pagePath: string | null;
  consentVersion: string;
  consentedAt: Date;
}

/** Điều kiện nhận diện một Lead gửi lặp (bấm gửi nhiều lần, tải lại trang). */
export interface DuplicateLeadProbe {
  contactId: string;
  source: LeadSource;
  listingId: string | null;
  interest: string | null;
  createdAfter: Date;
}

export interface LeadListItem {
  id: string;
  source: LeadSource;
  status: LeadStatus;
  listingSlug: string | null;
  interest: string | null;
  preferredSchedule: string | null;
  message: string | null;
  pagePath: string | null;
  consentVersion: string;
  consentedAt: Date;
  createdAt: Date;
  contact: { id: string; fullName: string; phone: string; email: string | null };
}

export interface LeadListFilter {
  status?: LeadStatus;
  source?: LeadSource;
  page: number;
  pageSize: number;
}

export abstract class LeadsRepository {
  /** Id của tin đang công khai có slug này; `null` nếu không có hoặc chưa/không còn công khai. */
  abstract findPublishedListingId(slug: string): Promise<string | null>;

  /**
   * Tìm Contact theo số điện thoại đã chuẩn hóa, tạo mới nếu chưa có.
   * Không ghi đè họ tên hay email đã có (người khác có thể nhập số điện thoại của khách);
   * chỉ bổ sung email khi Contact chưa có email.
   */
  abstract findOrCreateContact(input: {
    fullName: string;
    phone: string;
    email: string | null;
  }): Promise<ContactRecord>;

  abstract hasRecentDuplicate(probe: DuplicateLeadProbe): Promise<boolean>;

  abstract createLead(lead: NewLead): Promise<{ id: string }>;

  /** Danh sách Lead mới nhất trước, kèm tổng số bản ghi khớp bộ lọc. */
  abstract list(filter: LeadListFilter): Promise<{ items: LeadListItem[]; totalItems: number }>;
}
