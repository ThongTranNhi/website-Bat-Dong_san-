import { Module } from '@nestjs/common';
import { IdentityModule } from '../identity/index.js';
import { LeadsRepository } from './leads/leads.repository.js';
import { LeadsService } from './leads/leads.service.js';
import { PrismaLeadsRepository } from './leads/prisma-leads.repository.js';
import { PublicLeadsController } from './leads/public-leads.controller.js';
import { StaffLeadsController } from './leads/staff-leads.controller.js';

/**
 * Bounded context CRM giai đoạn 1: Contact và Lead từ form công khai.
 * Phân công, hoạt động chăm sóc và pipeline sẽ được bổ sung ở các giai đoạn sau.
 */
@Module({
  imports: [IdentityModule],
  controllers: [PublicLeadsController, StaffLeadsController],
  providers: [{ provide: LeadsRepository, useClass: PrismaLeadsRepository }, LeadsService],
})
export class CrmModule {}
