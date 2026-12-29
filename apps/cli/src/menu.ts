import type { DecideApplication, PendingApplication } from '@loans/core';

export const reviewDecision = async (decide: DecideApplication, reference: string, action: string) => {
  if (action !== 'approve' && action !== 'reject') return 'Invalid decision';
  return (await decide(reference, action === 'approve' ? 'Approved' : 'Rejected')).status;
};

export const pendingMenu = (list: readonly PendingApplication[]) =>
  list.map(({ reference, applicant, amount, open }) => ({
    reference,
    label: `${reference} — ${applicant} — AUD ${amount}`,
    open: () => {
      const application = open();
      return `Reference: ${application.reference}\nApplicant: ${application.applicant}\nAmount requested: ${application.amount}`;
    },
  }));
