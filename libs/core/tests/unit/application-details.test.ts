import { createMemoryLoanRepository, listPending } from '../../src/index.ts';
import { describe, expect, test } from '@jest/globals';

describe('Application details tests', () => {
  test('opening a pending application returns its own applicant and requested amount', async () => {
    const repository = createMemoryLoanRepository([
      { reference: 'A-105', status: 'Pending', applicant: 'Alex Chen', amount: 500 },
      { reference: 'M-104', status: 'Pending', applicant: 'Jo Patel', amount: 400 },
    ]);

    const { items: pending } = await listPending(repository)();
    const details = pending.find(({ reference }) => reference === 'M-104')?.open();

    expect(details).toMatchObject({ applicant: 'Jo Patel', amount: 400 });
  });
});
