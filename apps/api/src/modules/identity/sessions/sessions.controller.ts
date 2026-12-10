import { Controller, Delete, Get, HttpCode, HttpStatus, Inject, Param, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { openApiSchema } from '../../../common/http/openapi.js';
import { CurrentAuth } from '../auth/auth.decorators.js';
import { errorResponseSchema, sessionIdParamSchema, sessionListResponseSchema } from '../auth/auth.schemas.js';
import type { AuthContext } from '../auth/authentication.service.js';
import { clientContextFrom } from '../auth/client-context.js';
import { SessionService } from './session.service.js';
import type { SessionView } from './session.types.js';

const ERROR = { schema: openApiSchema(errorResponseSchema) };

/** Người dùng chỉ xem và thu hồi session của chính mình. */
@ApiTags('auth')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ ...ERROR, description: 'AUTH_UNAUTHENTICATED | AUTH_TOKEN_INVALID | AUTH_SESSION_REVOKED' })
@Controller('auth/sessions')
export class SessionsController {
  constructor(@Inject(SessionService) private readonly sessions: SessionService) {}

  @Get()
  @ApiOperation({ summary: 'Danh sách session đang hoạt động của tôi' })
  @ApiOkResponse({ schema: openApiSchema(sessionListResponseSchema) })
  async list(@CurrentAuth() auth: AuthContext): Promise<{ sessions: SessionView[] }> {
    return { sessions: await this.sessions.list(auth.user.id, auth.sessionId) };
  }

  @Delete(':sessionId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Thu hồi một session của tôi' })
  @ApiNoContentResponse({ description: 'Đã thu hồi' })
  @ApiNotFoundResponse({ ...ERROR, description: 'AUTH_SESSION_NOT_FOUND (gồm cả session của người khác)' })
  async revoke(
    @CurrentAuth() auth: AuthContext,
    @Param('sessionId', { schema: sessionIdParamSchema }) sessionId: string,
    @Req() request: Request,
  ): Promise<void> {
    await this.sessions.revoke(auth.user.id, sessionId, clientContextFrom(request));
  }
}
