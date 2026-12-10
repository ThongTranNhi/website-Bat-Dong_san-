import { Body, Controller, HttpCode, HttpStatus, Inject, Post } from '@nestjs/common';
import {
  ApiAcceptedResponse,
  ApiBadRequestResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
} from '@nestjs/swagger';
import { openApiSchema } from '../../../common/http/openapi.js';
import { Public, PublicFormRateLimit } from '../../identity/index.js';
import { type CreateLeadBody, createLeadBodySchema, leadAcceptedResponseSchema } from './lead.schemas.js';
import { LeadsService } from './leads.service.js';

/** Cùng một nội dung cho mọi trường hợp (tạo mới, gửi lặp, bot), không tiết lộ khách đã có trong hệ thống. */
export const LEAD_ACCEPTED = {
  message: 'Thank you. Our advisor will contact you shortly.',
} as const;

/** Form tư vấn công khai: không cần tài khoản (PRD — luồng người mua). */
@ApiTags('leads')
@Public()
@Controller('leads')
export class PublicLeadsController {
  constructor(@Inject(LeadsService) private readonly leads: LeadsService) {}

  @Post()
  @HttpCode(HttpStatus.ACCEPTED)
  @PublicFormRateLimit()
  @ApiOperation({
    summary: 'Gửi yêu cầu tư vấn / đặt lịch xem / nhận bảng giá (cần đồng ý chính sách bảo mật)',
  })
  @ApiAcceptedResponse({ schema: openApiSchema(leadAcceptedResponseSchema) })
  @ApiBadRequestResponse({ description: 'Dữ liệu không hợp lệ (số điện thoại, thiếu consent, field lạ)' })
  @ApiTooManyRequestsResponse({ description: 'Gửi quá nhiều lần từ cùng một địa chỉ IP' })
  async create(@Body({ schema: createLeadBodySchema }) body: CreateLeadBody): Promise<typeof LEAD_ACCEPTED> {
    await this.leads.submit(body);
    return LEAD_ACCEPTED;
  }
}
