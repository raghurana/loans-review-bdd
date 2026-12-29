import type { LoanRepository, LoanApplication, PendingApplication } from '@loans/core';

export type Review = {
  repository: LoanRepository;
  pending: readonly PendingApplication[];
  details: LoanApplication;
};
