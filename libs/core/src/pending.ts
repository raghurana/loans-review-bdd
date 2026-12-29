import type { LoanRepository } from './ports/loan-repository.ts';
import type { ListPending, LoanApplication, PendingApplication } from './types.ts';

export const listPending =
  (repository: Pick<LoanRepository, 'listByStatus'>): ListPending =>
  async (cursor, limit) => {
    const page = await repository.listByStatus('Pending', cursor, limit);
    return { ...page, items: pendingOptions(page.items) };
  };

export const pendingOptions = (applications: readonly LoanApplication[]): readonly PendingApplication[] =>
  applications
    .filter((application) => application.status === 'Pending')
    .map((application) => ({
      reference: application.reference,
      applicant: application.applicant,
      amount: application.amount,
      open: () => application,
    }));
