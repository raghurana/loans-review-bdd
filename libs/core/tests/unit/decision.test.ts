import { describe, expect, test } from '@jest/globals';
import { createMemoryLoanRepository, decideApplication } from '../../src/index.ts';

describe('DecideApplication tests', () => {
  const application = { reference: 'M-104', applicant: 'Jo Patel', amount: 400, status: 'Pending' };

  test.each(['Approved', 'Rejected'] as const)('records %s for the reviewed application', async (status) => {
    const repository = createMemoryLoanRepository([application]);
    const decide = decideApplication(repository);

    const result = await decide('M-104', status);

    expect(result).toEqual({ ...application, status });
    expect((await repository.listByStatus(status)).items).toEqual([result]);
  });

  test('a second reviewer cannot overwrite a decision', async () => {
    const repository = createMemoryLoanRepository([application]);
    const decide = decideApplication(repository);

    await decide('M-104', 'Approved');

    await expect(decide('M-104', 'Rejected')).rejects.toThrow('Application is not pending');
    expect((await repository.listByStatus('Approved')).items).toEqual([{ ...application, status: 'Approved' }]);
  });

  test('a missing application cannot be decided', async () => {
    const decide = decideApplication(createMemoryLoanRepository([]));

    await expect(decide('missing', 'Approved')).rejects.toThrow('Application is not pending');
  });

  test('propagates a failed write from an asynchronous adapter', async () => {
    const failure = new Error('Storage unavailable');
    const decide = decideApplication({ updateStatus: () => Promise.reject(failure) });

    await expect(decide('M-104', 'Approved')).rejects.toBe(failure);
  });
});
