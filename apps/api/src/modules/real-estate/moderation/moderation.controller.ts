import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import {
  type AuthContext,
  CurrentAuth,
  RequirePermissions,
} from '../../identity/index.js';
import type { Page } from '../shared/listing-types.js';
import { REASON_CODES } from '../shared/listing-types.js';
import { paginationFields, uuidParamSchema } from '../shared/pagination.js';
import { checklistSchema } from './checklist.js';
import {
  type DecisionResultView,
  ModerationService,
  type QueueItemView,
  type ReviewView,
} from './moderation.service.js';

export const MODERATE_LISTINGS_PERMISSION = 'real_estate.listings.moderate';

const queueQuerySchema = z.strictObject(paginationFields);

const internalNote = z.string().trim().min(1).max(2000).optional();

const approveBodySchema = z.strictObject({
  checklist: checklistSchema,
  internalNote,
});

const feedbackBodySchema = z.strictObject({
  checklist: checklistSchema.default([]),
  reasonCode: z.enum(REASON_CODES),
  memberFeedback: z.string().trim().min(10).max(2000),
  internalNote,
});

/** Kiểm duyệt tin đăng; mọi endpoint yêu cầu permission real_estate.listings.moderate. */
@ApiTags('moderation')
@ApiBearerAuth()
@RequirePermissions(MODERATE_LISTINGS_PERMISSION)
@Controller('moderation/revisions')
export class ModerationController {
  constructor(
    @Inject(ModerationService) private readonly moderation: ModerationService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Hàng chờ kiểm duyệt (cũ nhất trước)' })
  queue(
    @Query({ schema: queueQuerySchema })
    query: z.infer<typeof queueQuerySchema>,
  ): Promise<Page<QueueItemView>> {
    return this.moderation.queue(query.page, query.pageSize);
  }

  @Get(':revisionId')
  @ApiOperation({
    summary:
      'Dữ liệu đầy đủ để kiểm duyệt, gồm thông tin nội bộ và lịch sử quyết định',
  })
  review(
    @Param('revisionId', { schema: uuidParamSchema }) revisionId: string,
  ): Promise<ReviewView> {
    return this.moderation.review(revisionId);
  }

  @Post(':revisionId/approve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Duyệt revision (cần checklist đầy đủ)' })
  approve(
    @CurrentAuth() auth: AuthContext,
    @Param('revisionId', { schema: uuidParamSchema }) revisionId: string,
    @Body({ schema: approveBodySchema })
    body: z.infer<typeof approveBodySchema>,
  ): Promise<DecisionResultView> {
    return this.moderation.approve(auth.user.id, revisionId, body);
  }

  @Post(':revisionId/reject')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Từ chối revision (cần lý do và feedback cho thành viên)',
  })
  reject(
    @CurrentAuth() auth: AuthContext,
    @Param('revisionId', { schema: uuidParamSchema }) revisionId: string,
    @Body({ schema: feedbackBodySchema })
    body: z.infer<typeof feedbackBodySchema>,
  ): Promise<DecisionResultView> {
    return this.moderation.reject(auth.user.id, revisionId, body);
  }

  @Post(':revisionId/request-changes')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Yêu cầu thành viên chỉnh sửa (cần lý do và feedback)',
  })
  requestChanges(
    @CurrentAuth() auth: AuthContext,
    @Param('revisionId', { schema: uuidParamSchema }) revisionId: string,
    @Body({ schema: feedbackBodySchema })
    body: z.infer<typeof feedbackBodySchema>,
  ): Promise<DecisionResultView> {
    return this.moderation.requestChanges(auth.user.id, revisionId, body);
  }
}
