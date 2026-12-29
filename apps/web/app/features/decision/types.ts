import type { LoanApplication } from '@loans/core';
import type { Decision } from '../../common/types.ts';

export type DecisionProps = {
  application: LoanApplication;
  onConfirm: (decision: Decision) => void;
};

export type DecisionReceiptProps = {
  receipt: LoanApplication;
  onDismiss: () => void;
};
