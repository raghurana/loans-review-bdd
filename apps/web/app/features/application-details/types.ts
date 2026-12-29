import type { LoanApplication } from '@loans/core';

export type ApplicationDetailsProps = {
  application: LoanApplication;
  onBack: () => void;
};
