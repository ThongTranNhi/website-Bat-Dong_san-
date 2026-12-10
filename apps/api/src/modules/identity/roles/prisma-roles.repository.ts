import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service.js';
import { isRoleCode } from './role-codes.js';
import { RolesRepository, type RoleWithPermissions } from './roles.repository.js';

@Injectable()
export class PrismaRolesRepository extends RolesRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  async listWithPermissions(): Promise<RoleWithPermissions[]> {
    const roles = await this.prisma.role.findMany({
      orderBy: { code: 'asc' },
      include: { permissions: { select: { permission: { select: { code: true } } } } },
    });
    return roles.flatMap((role) =>
      isRoleCode(role.code)
        ? [
            {
              code: role.code,
              name: role.name,
              description: role.description,
              isSystem: role.isSystem,
              permissions: role.permissions.map(({ permission }) => permission.code).sort(),
            },
          ]
        : [],
    );
  }
}
