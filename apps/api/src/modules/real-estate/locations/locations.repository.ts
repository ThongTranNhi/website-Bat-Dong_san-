import type { LocationLevel } from '../shared/listing-types.js';

export interface LocationRecord {
  id: string;
  code: string;
  slug: string;
  name: string;
  level: LocationLevel;
  parentId: string | null;
  isActive: boolean;
}

export interface LocationFilter {
  level?: LocationLevel;
  /** `null`: chỉ cấp gốc (tỉnh/thành); `undefined`: không lọc theo cha. */
  parentId?: string | null;
}

/** Số địa giới tối đa trả về một lần (một tỉnh có tối đa vài trăm phường/xã). */
export const MAX_LOCATIONS_PER_QUERY = 1000;

export abstract class LocationsRepository {
  /** Địa giới đang hoạt động, sắp xếp theo tên. */
  abstract listActive(filter: LocationFilter): Promise<LocationRecord[]>;
  abstract findById(id: string): Promise<LocationRecord | null>;
}
