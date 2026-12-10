import { Controller, Get, Inject } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../../identity/index.js';
import type { TransactionType } from '../shared/listing-types.js';
import { CategoriesRepository } from './categories.repository.js';

interface CategoryView {
  id: string;
  slug: string;
  name: string;
  allowedTransactionTypes: TransactionType[];
}

@ApiTags('catalog')
@Public()
@Controller('categories')
export class CategoriesController {
  constructor(
    @Inject(CategoriesRepository)
    private readonly categories: CategoriesRepository,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Loại bất động sản đang hoạt động' })
  async list(): Promise<{ categories: CategoryView[] }> {
    const categories = await this.categories.listActive();
    return {
      categories: categories.map(
        ({ id, slug, name, allowedTransactionTypes }) => ({
          id,
          slug,
          name,
          allowedTransactionTypes,
        }),
      ),
    };
  }
}
