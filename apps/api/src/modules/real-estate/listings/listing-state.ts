import { RealEstateError } from '../shared/real-estate-error.js';
import type {
  DecisionType,
  ListingRecord,
  ListingStatus,
  RevisionRecord,
  RevisionStatus,
} from '../shared/listing-types.js';

// State machine của listing/revision. Hàm thuần: chỉ quyết định chuyển trạng thái nào hợp lệ;
// việc ghi database (có điều kiện, trong transaction) nằm ở repository.

type RevisionRef = Pick<RevisionRecord, 'id' | 'status' | 'revisionNumber'>;

export type EditPlan =
  | { kind: 'update-draft'; revisionId: string }
  | { kind: 'new-revision'; revisionNumber: number };

export interface DecisionPlan {
  revisionStatus: RevisionStatus;
  listingStatus: ListingStatus;
  /** Revision đang công khai sẽ chuyển SUPERSEDED (chỉ khi duyệt). */
  supersededRevisionId: string | null;
}

const DECIDED_REVISION_STATUSES: readonly RevisionStatus[] = [
  'APPROVED',
  'REJECTED',
  'CHANGES_REQUESTED',
];

function assertNotArchived(listing: ListingRecord): void {
  if (listing.status === 'ARCHIVED')
    throw new RealEstateError('LISTING_INVALID_STATE');
}

function hasApprovedVersion(listing: ListingRecord): boolean {
  return listing.currentApprovedRevisionId !== null;
}

/**
 * Revision DRAFT được sửa trực tiếp. Revision đã có quyết định thì tạo revision mới (bản công khai cũ,
 * nếu có, vẫn hiển thị). Revision đang chờ duyệt không được sửa.
 */
export function planEdit(
  listing: ListingRecord,
  latest: RevisionRef,
): EditPlan {
  assertNotArchived(listing);
  if (latest.status === 'DRAFT')
    return { kind: 'update-draft', revisionId: latest.id };
  if (latest.status === 'SUBMITTED')
    throw new RealEstateError('REVISION_LOCKED');
  if (DECIDED_REVISION_STATUSES.includes(latest.status)) {
    return { kind: 'new-revision', revisionNumber: latest.revisionNumber + 1 };
  }
  throw new RealEstateError('LISTING_INVALID_STATE');
}

/** Gửi revision DRAFT đi duyệt. Tin đang công khai giữ PUBLISHED cho đến khi bản mới được duyệt. */
export function planSubmit(
  listing: ListingRecord,
  latest: RevisionRef,
): { listingStatus: ListingStatus } {
  assertNotArchived(listing);
  if (latest.status !== 'DRAFT')
    throw new RealEstateError('LISTING_INVALID_STATE');
  return {
    listingStatus: hasApprovedVersion(listing) ? 'PUBLISHED' : 'PENDING_REVIEW',
  };
}

export function planDecision(
  listing: ListingRecord,
  revision: RevisionRef,
  decision: DecisionType,
): DecisionPlan {
  assertNotArchived(listing);
  if (revision.status !== 'SUBMITTED')
    throw new RealEstateError('LISTING_INVALID_STATE');

  if (decision === 'APPROVED') {
    return {
      revisionStatus: 'APPROVED',
      listingStatus: 'PUBLISHED',
      supersededRevisionId: listing.currentApprovedRevisionId,
    };
  }
  // Từ chối/yêu cầu sửa bản mới của tin đang công khai: bản đã duyệt trước đó vẫn hiển thị.
  const listingStatus: ListingStatus = hasApprovedVersion(listing)
    ? 'PUBLISHED'
    : decision;
  return {
    revisionStatus: decision,
    listingStatus,
    supersededRevisionId: null,
  };
}

/** Lưu trữ khi tin chưa lưu trữ và không có revision đang chờ duyệt (để không bỏ sót trong hàng chờ). */
export function canArchive(
  listing: ListingRecord,
  latest: RevisionRef,
): boolean {
  return listing.status !== 'ARCHIVED' && latest.status !== 'SUBMITTED';
}

export function isPubliclyVisible(listing: ListingRecord): boolean {
  return (
    listing.status === 'PUBLISHED' && listing.currentApprovedRevisionId !== null
  );
}
