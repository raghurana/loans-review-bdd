import { createStore } from 'zustand';
import type { QueueState } from '../types.ts';

export const createQueueStore = () =>
  createStore<QueueState>((set, get) => ({
    pending: undefined,
    error: undefined,
    receipt: undefined,
    loadingMore: false,
    request: {},
    loadMore: () => {
      const { loadingMore, pending } = get();
      if (loadingMore || pending?.nextCursor === undefined) return;
      set({ loadingMore: true, request: { cursor: pending.nextCursor } });
    },
    reload: () => set({ pending: undefined, error: undefined, loadingMore: false, request: {} }),
    dismissReceipt: () => set({ receipt: undefined }),
    recordDecision: (decided) =>
      set(({ pending }) => ({
        pending: pending && { ...pending, items: pending.items.filter((application) => application.reference !== decided.reference) },
        receipt: decided,
      })),
  }));
