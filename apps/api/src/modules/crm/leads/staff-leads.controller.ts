import { Controller, Get, Inject, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RequirePermissions } from '../../identity/index.js';
import { type ListLeadsQuery, listLeadsQuerySchema } from './lead.schemas.js';
import { type LeadPage, LeadsService } from './leads.service.js';

export const READ_LEADS_PERMISSION = 'crm.leads.read';

/** Lead chứa thông tin liên hệ của khách: chỉ nhân viên có permission crm.leads.read (BR-008). */
@ApiTags('crm')
@ApiBearerAuth()
@RequirePermissions(READ_LEADS_PERMISSION)
@Controller('crm/leads')
export class StaffLeadsController {
  constructor(@Inject(LeadsService) private readonly leads: LeadsService) {}

  @Get()
  @ApiOperation({ summary: 'Danh sách Lead mới nhất trước (lọc theo trạng thái, nguồn; tối đa 50/trang)' })
  list(@Query({ schema: listLeadsQuerySchema }) query: ListLeadsQuery): Promise<LeadPage> {
    return this.leads.list(query);
  }
}
