import { describe, expect, test } from '@jest/globals';
import { createMemoryLoanRepository, listPending } from '../../src/index.ts';

describe('Pending applications tests', () => {
  test('continues after a decided reference without skipping the next pending application', async () => {
    const repository = createMemoryLoanRepository(
      ['C', 'A', 'B', 'D'].map((reference) => ({ reference, status: 'Pending', applicant: 'Jo', amount: 400 })),
    );
    const list = listPending(repository);

    const first = await list(undefined, 2);
    await repository.updateStatus('B', 'Pending', 'Approved');
    const last = await list(first.nextCursor, 2);

    expect(first.items.map((item) => item.reference)).toEqual(['A', 'B']);
    expect(first.nextCursor).toBe('B');
    expect(last.items.map((item) => item.reference)).toEqual(['C', 'D']);
    expect(last.nextCursor).toBeUndefined();
  });

  test('only pending references can be opened, in alphabetical order', async () => {
    const chosen = { reference: 'Z', status: 'Pending', applicant: 'Jo', amount: 400 };
    const repository = createMemoryLoanRepository([
      chosen,
      { ...chosen, reference: 'B', status: 'Rejected' },
      { ...chosen, reference: 'A', applicant: 'Al' },
    ]);

    const { items: options } = await listPending(repository)();

    expect(options.map((option) => option.reference)).toEqual(['A', 'Z']);
    expect(options[1]?.open()).toEqual(chosen);
  });
});
