import { z } from 'zod';
import type { ChecklistEntry } from '../shared/listing-types.js';
import { RealEstateError } from '../shared/real-estate-error.js';

/** Tiêu chí kiểm duyệt giai đoạn 1. Danh sách chính thức cần nghiệp vụ xác nhận. */
export const CHECKLIST_ITEMS = [
  'LEGAL_DOCUMENTS_VERIFIED',
  'ADDRESS_VERIFIED',
  'PRICE_REASONABLE',
  'CONTENT_ACCURATE',
  'NO_CONTACT_INFO_IN_CONTENT',
] as const;

export const checklistSchema = z
  .array(
    z.strictObject({
      code: z.enum(CHECKLIST_ITEMS),
      passed: z.boolean(),
      note: z.string().trim().max(500).optional(),
    }),
  )
  .max(CHECKLIST_ITEMS.length)
  .refine(
    (entries) =>
      new Set(entries.map((entry) => entry.code)).size === entries.length,
    {
      message: 'Checklist codes must be unique',
    },
  );

/** Chỉ duyệt khi checklist có đủ mọi mục và mọi mục đều đạt. */
export function assertChecklistComplete(
  checklist: readonly ChecklistEntry[],
): void {
  const passed = new Set(
    checklist.filter((entry) => entry.passed).map((entry) => entry.code),
  );
  const missing = CHECKLIST_ITEMS.filter((code) => !passed.has(code));
  if (missing.length > 0)
    throw new RealEstateError('MODERATION_CHECKLIST_INCOMPLETE', missing);
}
