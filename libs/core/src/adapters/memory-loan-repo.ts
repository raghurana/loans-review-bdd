import type { LoanApplication } from '../types.ts';
import { applicationPage, pageSize } from './pagination.ts';
import type { LoanRepository } from '../ports/loan-repository.ts';

export const createMemoryLoanRepository = (initial: readonly LoanApplication[]): LoanRepository => {
  const applications = new Map(initial.map((application) => [application.reference, application]));

  return {
    findPending: async (reference) => {
      const application = applications.get(reference);
      return application?.status === 'Pending' ? application : undefined;
    },
    listByStatus: async (status, cursor, limit) => {
      const size = pageSize(limit);
      const rows = Array.from(applications.values())
        .filter((row) => row.status === status && (cursor === undefined || row.reference.localeCompare(cursor, 'en') > 0))
        .toSorted((a, b) => a.reference.localeCompare(b.reference, 'en'));
      return applicationPage(rows, size);
    },
    updateStatus: async (reference, expectedStatus, status) => {
      const application = applications.get(reference);
      if (application?.status !== expectedStatus) return undefined;
      const updated = { ...application, status };
      applications.set(reference, updated);
      return updated;
    },
  };
};
