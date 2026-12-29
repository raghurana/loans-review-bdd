'use client';

import type * as React from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { tryCatch } from 'try-catch-util';
import { useQueue } from '../contexts/queue.tsx';
import { getBackend } from '../../auth/client.ts';
import type { LoanReviewProps, ReviewState } from '../types.ts';
import { useLocalStore } from '../../../common/hooks/use-local-store.ts';
import { Decision } from '../../decision/components/decision.tsx';
import { ApplicationDetails } from '../../application-details/components/application-details.tsx';
import { createAmplifyLoanRepository, decideApplication, type Decision as Choice } from '@loans/core';

export const LoanReview: React.FC<LoanReviewProps> = ({ reference }) => {
  const router = useRouter();
  const queue = useQueue();
  const [{ application, error, saving }, store] = useLocalStore<ReviewState>(() => ({ saving: false }));

  useEffect(() => {
    let active = true;
    const loadApplication = async () => {
      const repository = createAmplifyLoanRepository(getBackend());
      const { result, error: loadError } = await tryCatch(() => repository.findPending(reference));
      if (!active) return;
      if (loadError) return store.setState({ error: 'Could not load the application.' });
      if (!result) return store.setState({ error: 'This application is unavailable or no longer pending.' });
      store.setState({ application: result });
    };

    void loadApplication();
    return () => {
      active = false;
    };
  }, [reference, store]);

  const onConfirm = async (decision: Choice) => {
    if (store.getState().saving) return;
    store.setState({ saving: true });
    const decide = decideApplication(createAmplifyLoanRepository(getBackend()));
    const { result: decided } = await tryCatch(() => decide(reference, decision));
    if (!decided) {
      store.setState({ saving: false, error: 'Could not confirm the decision. Reload to check the latest status.' });
      return;
    }
    queue.recordDecision(decided);
    router.replace('/');
  };

  const onBack = () => {
    queue.dismissReceipt();
    if (error) queue.reload();
    router.push('/');
  };

  if (error)
    return (
      <div role="alert">
        <p>{error}</p>
        <button onClick={onBack}>Reload applications</button>
      </div>
    );
  if (!application) return <p role="status">Loading application…</p>;
  if (saving) return <p role="status">Saving decision…</p>;

  return (
    <>
      <ApplicationDetails application={application} onBack={onBack} />
      <Decision application={application} onConfirm={onConfirm} />
    </>
  );
};
