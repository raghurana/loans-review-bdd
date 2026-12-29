import type * as React from 'react';
import { requireReviewer } from '../../features/auth/session.ts';
import { LoanQueue } from '../../features/loan-review/components/loan-queue.tsx';

const Page: React.FC = async () => {
  await requireReviewer();
  return <LoanQueue />;
};

export default Page;
