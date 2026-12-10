import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';
import { PrismaUsersRepository } from '../src/modules/identity/users/prisma-users.repository.js';
import { UsersRepository } from '../src/modules/identity/users/users.repository.js';
import { CategoriesRepository } from '../src/modules/real-estate/categories/categories.repository.js';
import { PrismaCategoriesRepository } from '../src/modules/real-estate/categories/prisma-categories.repository.js';
import { ListingsRepository } from '../src/modules/real-estate/listings/listings.repository.js';
import { PrismaListingsRepository } from '../src/modules/real-estate/listings/prisma-listings.repository.js';
import { PrismaPublicListingsQuery } from '../src/modules/real-estate/listings/prisma-public-listings.query.js';
import { PublicListingsQuery } from '../src/modules/real-estate/listings/public-listings.query.js';
import { LocationsRepository } from '../src/modules/real-estate/locations/locations.repository.js';
import { PrismaLocationsRepository } from '../src/modules/real-estate/locations/prisma-locations.repository.js';
import { ModerationRepository } from '../src/modules/real-estate/moderation/moderation.repository.js';
import { PrismaModerationRepository } from '../src/modules/real-estate/moderation/prisma-moderation.repository.js';
import { createTestConfig } from './test-config.js';

/**
 * Dựng AppModule KHÔNG override provider: xác nhận runtime dùng Prisma repository thật.
 * PrismaService không mở kết nối khi khởi tạo nên test không chạm database nào.
 */
describe('Runtime wiring (không override)', () => {
  it('mọi port repository được gắn với bản Prisma', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule.forRoot(createTestConfig())],
    }).compile();
    try {
      expect(moduleRef.get(UsersRepository, { strict: false })).toBeInstanceOf(
        PrismaUsersRepository,
      );
      expect(
        moduleRef.get(CategoriesRepository, { strict: false }),
      ).toBeInstanceOf(PrismaCategoriesRepository);
      expect(
        moduleRef.get(LocationsRepository, { strict: false }),
      ).toBeInstanceOf(PrismaLocationsRepository);
      expect(
        moduleRef.get(ListingsRepository, { strict: false }),
      ).toBeInstanceOf(PrismaListingsRepository);
      expect(
        moduleRef.get(PublicListingsQuery, { strict: false }),
      ).toBeInstanceOf(PrismaPublicListingsQuery);
      expect(
        moduleRef.get(ModerationRepository, { strict: false }),
      ).toBeInstanceOf(PrismaModerationRepository);
    } finally {
      await moduleRef.close();
    }
  });
});
