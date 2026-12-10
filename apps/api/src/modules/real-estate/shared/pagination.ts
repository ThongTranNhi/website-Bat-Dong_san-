import { z } from 'zod';

/** Giới hạn kích thước trang cho mọi danh sách, tránh truy vấn quá nặng. */
export const MAX_PAGE_SIZE = 50;
const MAX_PAGE = 1000;

export const paginationFields = {
  page: z.coerce.number().int().min(1).max(MAX_PAGE).default(1),
  pageSize: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(20),
};

export const uuidParamSchema = z.uuid();
