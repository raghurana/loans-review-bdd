import type { LoanApplication, Page } from '../types.ts';

export const pageSize = (limit = 10) => {
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new RangeError('Page size must be between 1 and 100');
  return limit;
};

export const applicationPage = (rows: readonly LoanApplication[], limit: number): Page<LoanApplication> => {
  if (rows.length <= limit) return { items: rows };
  return { items: rows.slice(0, limit), nextCursor: rows[limit - 1]!.reference };
};
