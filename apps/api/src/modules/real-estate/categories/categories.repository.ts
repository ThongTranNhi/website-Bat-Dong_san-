import type { TransactionType } from '../shared/listing-types.js';

export interface CategoryRecord {
  id: string;
  slug: string;
  name: string;
  allowedTransactionTypes: TransactionType[];
  sortOrder: number;
  isActive: boolean;
}

export abstract class CategoriesRepository {
  /** Category đang hoạt động, theo thứ tự hiển thị. */
  abstract listActive(): Promise<CategoryRecord[]>;
  abstract findById(id: string): Promise<CategoryRecord | null>;
}
