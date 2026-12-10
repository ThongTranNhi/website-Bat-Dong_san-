import { Inject, Injectable } from '@nestjs/common';
import { Clock } from '../../identity/index.js';
import { CategoriesRepository } from '../categories/categories.repository.js';
import { LocationsRepository } from '../locations/locations.repository.js';
import type {
  ListingAggregate,
  ListingContent,
  ListingStatus,
  Page,
  TransactionType,
} from '../shared/listing-types.js';
import { RealEstateError } from '../shared/real-estate-error.js';
import {
  applyContentPatch,
  emptyContent,
  findMissingFields,
  type ListingContentPatch,
} from './listing-content.js';
import { canArchive, planEdit, planSubmit } from './listing-state.js';
import {
  contentOf,
  type MemberListingDetail,
  type MemberListingSummary,
  toMemberDetail,
  toMemberSummary,
} from './listing-views.js';
import { ListingsRepository } from './listings.repository.js';

export type CreateListingInput = ListingContentPatch & {
  transactionType: TransactionType;
  categoryId: string;
  locationId: string;
};

export interface MemberListingQuery {
  status?: ListingStatus;
  page: number;
  pageSize: number;
}

/**
 * Use case của thành viên: tạo, sửa, gửi duyệt, lưu trữ tin của chính mình.
 * memberId luôn lấy từ người dùng đã xác thực; tin của người khác được báo "không tìm thấy".
 */
@Injectable()
export class MemberListingsService {
  constructor(
    @Inject(ListingsRepository) private readonly listings: ListingsRepository,
    @Inject(CategoriesRepository)
    private readonly categories: CategoriesRepository,
    @Inject(LocationsRepository)
    private readonly locations: LocationsRepository,
    @Inject(Clock) private readonly clock: Clock,
  ) {}

  async create(
    memberId: string,
    input: CreateListingInput,
  ): Promise<MemberListingDetail> {
    const { transactionType, ...patch } = input;
    const content = applyContentPatch(emptyContent(input), patch);
    await this.assertReferences(content, transactionType);
    const aggregate = await this.listings.create({
      memberId,
      transactionType,
      content,
      now: this.clock.now(),
    });
    return toMemberDetail(aggregate);
  }

  async list(
    memberId: string,
    query: MemberListingQuery,
  ): Promise<Page<MemberListingSummary>> {
    const page = await this.listings.listForMember(memberId, query);
    return { ...page, items: page.items.map(toMemberSummary) };
  }

  async get(memberId: string, listingId: string): Promise<MemberListingDetail> {
    return toMemberDetail(await this.findOwned(memberId, listingId));
  }

  async update(
    memberId: string,
    listingId: string,
    patch: ListingContentPatch,
  ): Promise<MemberListingDetail> {
    const { listing, latestRevision } = await this.findOwned(
      memberId,
      listingId,
    );
    const plan = planEdit(listing, latestRevision);
    const content = applyContentPatch(contentOf(latestRevision), patch);
    if (patch.categoryId !== undefined || patch.locationId !== undefined) {
      await this.assertReferences(content, listing.transactionType);
    }

    const now = this.clock.now();
    const saved =
      plan.kind === 'update-draft'
        ? await this.listings.updateDraft(plan.revisionId, content, now)
        : await this.listings.createRevision({
            listingId,
            revisionNumber: plan.revisionNumber,
            createdById: memberId,
            content,
            now,
          });
    if (!saved) throw new RealEstateError('REVISION_CONFLICT');
    return this.get(memberId, listingId);
  }

  async submit(
    memberId: string,
    listingId: string,
  ): Promise<MemberListingDetail> {
    const { listing, latestRevision } = await this.findOwned(
      memberId,
      listingId,
    );
    const { listingStatus } = planSubmit(listing, latestRevision);

    const missing = findMissingFields(latestRevision);
    if (missing.length > 0)
      throw new RealEstateError('LISTING_INCOMPLETE', missing);
    await this.assertReferences(latestRevision, listing.transactionType);

    const submitted = await this.listings.submit({
      listingId,
      revisionId: latestRevision.id,
      listingStatus,
      now: this.clock.now(),
    });
    if (!submitted) throw new RealEstateError('LISTING_INVALID_STATE');
    return this.get(memberId, listingId);
  }

  async archive(
    memberId: string,
    listingId: string,
  ): Promise<MemberListingDetail> {
    const { listing, latestRevision } = await this.findOwned(
      memberId,
      listingId,
    );
    if (
      !canArchive(listing, latestRevision) ||
      !(await this.listings.archive(listingId, this.clock.now()))
    ) {
      throw new RealEstateError('LISTING_INVALID_STATE');
    }
    return this.get(memberId, listingId);
  }

  private async findOwned(
    memberId: string,
    listingId: string,
  ): Promise<ListingAggregate> {
    const aggregate = await this.listings.findForMember(listingId, memberId);
    if (!aggregate) throw new RealEstateError('LISTING_NOT_FOUND');
    return aggregate;
  }

  /** Category và location phải tồn tại, đang hoạt động; category phải cho phép loại giao dịch. */
  private async assertReferences(
    content: Pick<ListingContent, 'categoryId' | 'locationId'>,
    transactionType: TransactionType,
  ) {
    const category = await this.categories.findById(content.categoryId);
    if (!category?.isActive)
      throw new RealEstateError('CATEGORY_NOT_AVAILABLE');
    if (!category.allowedTransactionTypes.includes(transactionType)) {
      throw new RealEstateError('TRANSACTION_TYPE_NOT_ALLOWED');
    }
    const location = await this.locations.findById(content.locationId);
    if (!location?.isActive)
      throw new RealEstateError('LOCATION_NOT_AVAILABLE');
  }
}
