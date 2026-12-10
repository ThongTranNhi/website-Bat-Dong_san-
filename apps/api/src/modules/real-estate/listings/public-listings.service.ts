import { Inject, Injectable } from '@nestjs/common';
import type { Page } from '../shared/listing-types.js';
import { RealEstateError } from '../shared/real-estate-error.js';
import {
  type PublicListingDetail,
  type PublicListingSummary,
  toPublicDetail,
  toPublicSummary,
} from './listing-views.js';
import {
  type PublicListingFilter,
  PublicListingsQuery,
} from './public-listings.query.js';

/** Tin công khai: chỉ tin PUBLISHED, chỉ nội dung của revision đã duyệt. */
@Injectable()
export class PublicListingsService {
  constructor(
    @Inject(PublicListingsQuery) private readonly query: PublicListingsQuery,
  ) {}

  async list(filter: PublicListingFilter): Promise<Page<PublicListingSummary>> {
    const page = await this.query.list(filter);
    return { ...page, items: page.items.map(toPublicSummary) };
  }

  async getBySlug(slug: string): Promise<PublicListingDetail> {
    const record = await this.query.findBySlug(slug);
    if (!record) throw new RealEstateError('LISTING_NOT_FOUND');
    return toPublicDetail(record);
  }
}
