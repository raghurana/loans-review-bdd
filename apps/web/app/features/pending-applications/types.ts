import type { ReactNode } from 'react';
import type { PendingApplication } from '../../common/types.ts';

export type PendingApplicationsProps = {
  pending: readonly PendingApplication[];
  receipt: ReactNode;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
};

export type PendingListProps = {
  pending: readonly PendingApplication[];
};
