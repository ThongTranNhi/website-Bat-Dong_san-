import { randomUUID } from 'node:crypto';
import {
  type ContactRecord,
  type DuplicateLeadProbe,
  type LeadListFilter,
  type LeadListItem,
  LeadsRepository,
  type NewLead,
} from '../../src/modules/crm/leads/leads.repository.js';
import type { LeadStatus } from '../../src/modules/crm/leads/lead.schemas.js';
import type { Clock } from '../../src/modules/identity/index.js';

interface StoredLead extends NewLead {
  id: string;
  status: LeadStatus;
  createdAt: Date;
}

/** LeadsRepository in-memory, cùng hành vi với bản Prisma (chống trùng Contact, chỉ bổ sung email còn thiếu). */
export class InMemoryLeadsRepository extends LeadsRepository {
  readonly contacts: ContactRecord[] = [];
  readonly leads: StoredLead[] = [];
  /** slug → id của các tin đang công khai. */
  readonly publishedListings = new Map<string, string>();

  constructor(private readonly clock: Clock) {
    super();
  }

  async findPublishedListingId(slug: string): Promise<string | null> {
    return this.publishedListings.get(slug) ?? null;
  }

  async findOrCreateContact(input: { fullName: string; phone: string; email: string | null }): Promise<ContactRecord> {
    const existing = this.contacts.find((contact) => contact.phone === input.phone);
    if (existing) {
      if (!existing.email && input.email) existing.email = input.email;
      return { ...existing };
    }
    const contact = { id: randomUUID(), ...input };
    this.contacts.push(contact);
    return { ...contact };
  }

  async hasRecentDuplicate(probe: DuplicateLeadProbe): Promise<boolean> {
    return this.leads.some(
      (lead) =>
        lead.contactId === probe.contactId &&
        lead.source === probe.source &&
        lead.listingId === probe.listingId &&
        lead.interest === probe.interest &&
        lead.createdAt >= probe.createdAfter,
    );
  }

  async createLead(lead: NewLead): Promise<{ id: string }> {
    const stored = { ...lead, id: randomUUID(), status: 'NEW' as const, createdAt: this.clock.now() };
    this.leads.push(stored);
    return { id: stored.id };
  }

  async list(filter: LeadListFilter): Promise<{ items: LeadListItem[]; totalItems: number }> {
    const slugById = new Map([...this.publishedListings].map(([slug, id]) => [id, slug]));
    const matching = this.leads
      .filter((lead) => (!filter.status || lead.status === filter.status) && (!filter.source || lead.source === filter.source))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    const start = (filter.page - 1) * filter.pageSize;
    const items = matching.slice(start, start + filter.pageSize).map((lead) => {
      const contact = this.contacts.find((candidate) => candidate.id === lead.contactId);
      if (!contact) throw new Error('contact missing');
      return {
        id: lead.id,
        source: lead.source,
        status: lead.status,
        listingSlug: lead.listingId ? (slugById.get(lead.listingId) ?? null) : null,
        interest: lead.interest,
        preferredSchedule: lead.preferredSchedule,
        message: lead.message,
        pagePath: lead.pagePath,
        consentVersion: lead.consentVersion,
        consentedAt: lead.consentedAt,
        createdAt: lead.createdAt,
        contact: { ...contact },
      };
    });
    return { items, totalItems: matching.length };
  }
}
