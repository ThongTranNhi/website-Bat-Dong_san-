import { RealEstateError } from '../shared/real-estate-error.js';
import {
  assertChecklistComplete,
  CHECKLIST_ITEMS,
  checklistSchema,
} from './checklist.js';

const allPassed = CHECKLIST_ITEMS.map((code) => ({ code, passed: true }));

describe('moderation checklist', () => {
  it('schema chấp nhận checklist hợp lệ và từ chối mã lạ, mã trùng hoặc field thừa', () => {
    expect(checklistSchema.safeParse(allPassed).success).toBe(true);
    expect(
      checklistSchema.safeParse([{ code: 'UNKNOWN', passed: true }]).success,
    ).toBe(false);
    expect(
      checklistSchema.safeParse([allPassed[0], allPassed[0]]).success,
    ).toBe(false);
    expect(
      checklistSchema.safeParse([{ ...allPassed[0], extra: 1 }]).success,
    ).toBe(false);
  });

  it('duyệt cần đủ mọi mục và mọi mục đều đạt', () => {
    expect(() => assertChecklistComplete(allPassed)).not.toThrow();

    for (const checklist of [
      allPassed.slice(1),
      [{ ...allPassed[0], passed: false }, ...allPassed.slice(1)],
    ]) {
      const error = (() => {
        try {
          assertChecklistComplete(checklist);
        } catch (caught) {
          return caught;
        }
      })();
      expect(error).toBeInstanceOf(RealEstateError);
      expect((error as RealEstateError).code).toBe(
        'MODERATION_CHECKLIST_INCOMPLETE',
      );
    }
  });
});
