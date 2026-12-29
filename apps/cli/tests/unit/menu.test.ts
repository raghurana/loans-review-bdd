import { describe, expect, test } from '@jest/globals';
import { pendingMenu, reviewDecision } from '../../src/menu.ts';

describe('CLI menu tests', () => {
  const application = { reference: 'M-104', applicant: 'Jo Patel', amount: 400, status: 'Pending' };

  test('shows AUD in the list and formats the selected application details', () => {
    const [item] = pendingMenu([{ ...application, open: () => application }]);

    expect(item?.label).toBe('M-104 — Jo Patel — AUD 400');
    expect(item?.open()).toBe('Reference: M-104\nApplicant: Jo Patel\nAmount requested: 400');
  });

  test.each([
    ['approve', 'Approved'],
    ['reject', 'Rejected'],
  ])('translates %s into %s', async (action, expected) => {
    const result = await reviewDecision(async (reference, status) => ({ ...application, reference, status }), application.reference, action);

    expect(result).toBe(expected);
  });
});
