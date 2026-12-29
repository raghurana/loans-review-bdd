import type { Decision, LoanApplication, Page } from '../types.ts';

export type LoanRepository = {
  findPending: (reference: string) => Promise<LoanApplication | undefined>;
  /** Ordered by reference, strictly after the cursor. */
  listByStatus: (status: string, cursor?: string, limit?: number) => Promise<Page<LoanApplication>>;
  /** Atomically update a matching application. Return undefined for a missing reference or status mismatch. */
  updateStatus: (reference: string, expectedStatus: string, decision: Decision) => Promise<LoanApplication | undefined>;
};
