import type { ApiResponseSchemaHost } from '@nestjs/swagger';
import { z } from 'zod';

type ResponseSchema = ApiResponseSchemaHost['schema'];

/**
 * Chuyển schema Zod thành schema OpenAPI 3.0 cho `@ApiResponse({ schema })`.
 * Zod trả về JSON Schema dạng chung; với target openapi-3.0 cấu trúc tương thích với SchemaObject của Swagger.
 */
export function openApiSchema(schema: z.ZodType): ResponseSchema {
  return z.toJSONSchema(schema, { target: 'openapi-3.0', io: 'output' }) as ResponseSchema;
}
