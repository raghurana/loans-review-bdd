import type { DecideApplication } from './types.ts';
import type { LoanRepository } from './ports/loan-repository.ts';

export const decideApplication =
  (repository: Pick<LoanRepository, 'updateStatus'>): DecideApplication =>
  async (reference, status) => {
    const decided = await repository.updateStatus(reference, 'Pending', status);
    if (!decided) throw new Error('Application is not pending');
    return decided;
  };
