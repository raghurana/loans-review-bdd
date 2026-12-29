'use client';

import type * as React from 'react';
import { useQueue } from '../contexts/queue.tsx';
import { DecisionReceipt } from '../../decision/components/decision-receipt.tsx';
import { PendingApplications } from '../../pending-applications/components/pending-applications.tsx';

export const LoanQueue: React.FC = () => {
  const review = useQueue();

  if (review.error)
    return (
      <div role="alert">
        <p>{review.error}</p>
        <button onClick={review.reload}>Reload applications</button>
      </div>
    );
  if (!review.pending) return <p role="status">Loading applications…</p>;

  return (
    <PendingApplications
      pending={review.pending.items}
      hasMore={review.pending.nextCursor !== undefined}
      loadingMore={review.loadingMore}
      onLoadMore={review.loadMore}
      receipt={review.receipt ? <DecisionReceipt receipt={review.receipt} onDismiss={review.dismissReceipt} /> : null}
    />
  );
};
