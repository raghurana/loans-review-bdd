import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { createQueueStore } from '../stores/queue.ts';
import { tryCatch } from 'try-catch-util';
import { usePathname } from 'next/navigation';
import { getBackend } from '../../auth/client.ts';
import { createAmplifyLoanRepository, listPending } from '@loans/core';

export const useLoanQueue = () => {
  const isQueue = usePathname() === '/';
  const [store] = useState(createQueueStore);
  const request = useStore(store, (state) => state.request);

  useEffect(() => {
    if (!isQueue || !request) return;
    let active = true;
    const loadPage = async () => {
      const list = listPending(createAmplifyLoanRepository(getBackend()));
      const { result: page } = await tryCatch(() => list(request.cursor));
      if (!active || store.getState().request !== request) return;
      if (!page) return store.setState({ loadingMore: false, error: 'Could not load pending applications.' });
      store.setState(({ pending }) => ({
        pending: pending ? { ...page, items: [...pending.items, ...page.items] } : page,
        loadingMore: false,
        request: undefined,
        error: undefined,
      }));
    };

    void loadPage();
    return () => {
      active = false;
    };
  }, [request, isQueue, store]);

  return store;
};
