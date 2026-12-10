import { Controller, Get, Inject, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { Public } from '../../identity/index.js';
import {
  LOCATION_LEVELS,
  type LocationLevel,
} from '../shared/listing-types.js';
import { LocationsRepository } from './locations.repository.js';

const locationQuerySchema = z.strictObject({
  level: z.enum(LOCATION_LEVELS).optional(),
  parentId: z.uuid().optional(),
});

interface LocationView {
  id: string;
  code: string;
  slug: string;
  name: string;
  level: LocationLevel;
  parentId: string | null;
}

@ApiTags('catalog')
@Public()
@Controller('locations')
export class LocationsController {
  constructor(
    @Inject(LocationsRepository)
    private readonly locations: LocationsRepository,
  ) {}

  /** Không truyền tham số: trả các tỉnh/thành. Truyền parentId: trả các đơn vị trực thuộc. */
  @Get()
  @ApiOperation({
    summary: 'Địa giới đang hoạt động theo cấp hoặc theo đơn vị cha',
  })
  async list(
    @Query({ schema: locationQuerySchema })
    query: z.infer<typeof locationQuerySchema>,
  ): Promise<{ locations: LocationView[] }> {
    const locations = await this.locations.listActive({
      level: query.level,
      parentId:
        query.parentId ??
        (query.level === undefined || query.level === 'PROVINCE'
          ? null
          : undefined),
    });
    return {
      locations: locations.map(
        ({ isActive: _isActive, ...location }) => location,
      ),
    };
  }
}
