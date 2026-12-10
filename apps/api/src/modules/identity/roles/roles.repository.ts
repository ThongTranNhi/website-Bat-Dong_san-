import type { RoleCode } from './role-codes.js';

export interface RoleWithPermissions {
  code: RoleCode;
  name: string;
  description: string | null;
  isSystem: boolean;
  permissions: string[];
}

/** Port đọc role và permission từ database. */
export abstract class RolesRepository {
  abstract listWithPermissions(): Promise<RoleWithPermissions[]>;
}
