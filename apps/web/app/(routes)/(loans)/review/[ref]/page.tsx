import type * as React from 'react';
import { requireReviewer } from '../../../../features/auth/session.ts';
import type { ReviewPageProps } from '../../../../features/loan-review/types.ts';
import { LoanReview } from '../../../../features/loan-review/components/loan-review.tsx';

const ReviewPage: React.FC<ReviewPageProps> = async ({ params }) => {
  await requireReviewer();
  const { ref } = await params;
  return <LoanReview key={ref} reference={ref} />;
};

export default ReviewPage;
