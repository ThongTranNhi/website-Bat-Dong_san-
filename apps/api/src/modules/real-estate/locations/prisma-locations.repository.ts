import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service.js';
import {
  type LocationFilter,
  type LocationRecord,
  LocationsRepository,
  MAX_LOCATIONS_PER_QUERY,
} from './locations.repository.js';

const LOCATION_SELECT = {
  id: true,
  code: true,
  slug: true,
  name: true,
  level: true,
  parentId: true,
  isActive: true,
} as const;

@Injectable()
export class PrismaLocationsRepository extends LocationsRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  listActive(filter: LocationFilter): Promise<LocationRecord[]> {
    return this.prisma.location.findMany({
      where: {
        isActive: true,
        ...(filter.level ? { level: filter.level } : {}),
        ...(filter.parentId !== undefined ? { parentId: filter.parentId } : {}),
      },
      orderBy: { name: 'asc' },
      take: MAX_LOCATIONS_PER_QUERY,
      select: LOCATION_SELECT,
    });
  }

  findById(id: string): Promise<LocationRecord | null> {
    return this.prisma.location.findUnique({
      where: { id },
      select: LOCATION_SELECT,
    });
  }
}
