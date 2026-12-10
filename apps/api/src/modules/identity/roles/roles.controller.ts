import { Controller, Get, Inject } from '@nestjs/common';
import { ApiBearerAuth, ApiForbiddenResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { openApiSchema } from '../../../common/http/openapi.js';
import { Roles } from '../auth/auth.decorators.js';
import { errorResponseSchema } from '../auth/auth.schemas.js';
import { ROLE_CODES } from './role-codes.js';
import { RolesRepository, type RoleWithPermissions } from './roles.repository.js';

const roleListResponseSchema = z.object({
  roles: z.array(
    z.object({
      code: z.enum(ROLE_CODES),
      name: z.string(),
      description: z.string().nullable(),
      isSystem: z.boolean(),
      permissions: z.array(z.string()),
    }),
  ),
});

@ApiTags('identity')
@ApiBearerAuth()
@Controller('identity/roles')
export class RolesController {
  constructor(@Inject(RolesRepository) private readonly roles: RolesRepository) {}

  @Get()
  @Roles('ADMIN', 'SUPER_ADMIN')
  @ApiOperation({ summary: 'Danh sách role và permission (chỉ ADMIN, SUPER_ADMIN)' })
  @ApiOkResponse({ schema: openApiSchema(roleListResponseSchema) })
  @ApiForbiddenResponse({ schema: openApiSchema(errorResponseSchema), description: 'AUTH_FORBIDDEN' })
  async list(): Promise<{ roles: RoleWithPermissions[] }> {
    return { roles: await this.roles.listWithPermissions() };
  }
}
