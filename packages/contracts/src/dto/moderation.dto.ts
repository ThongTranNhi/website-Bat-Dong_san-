import { ListingStatus } from '../enums';

export interface ModerationDecisionDto {
  revisionId: string;
  decision: ListingStatus.APPROVED | ListingStatus.REJECTED;
  feedback?: string;
}
