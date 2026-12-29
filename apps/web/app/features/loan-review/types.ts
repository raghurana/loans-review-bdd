import type { LoanApplication, Page, PendingApplication } from '@loans/core';

export type LoanReviewProps = { reference: string };
export type ReviewPageProps = { params: Promise<{ ref: string }> };

export type ReviewState = {
  application?: LoanApplication;
  error?: string;
  saving: boolean;
};

export type QueueState = {
  pending: Page<PendingApplication> | undefined;
  loadingMore: boolean;
  error: string | undefined;
  request: { cursor?: string } | undefined;
  receipt: LoanApplication | undefined;
  loadMore: () => void;
  reload: () => void;
  dismissReceipt: () => void;
  recordDecision: (decided: LoanApplication) => void;
};
