import { describe, expect, test } from '@jest/globals';
import { createQueueStore } from '../../app/features/loan-review/stores/queue.ts';

describe('createQueueStore tests', () => {
  test('ignores duplicate pagination requests and resets the cursor on reload', () => {
    const store = createQueueStore();
    store.setState({ pending: { items: [], nextCursor: 'A' }, request: undefined });

    store.getState().loadMore();
    const request = store.getState().request;
    store.getState().loadMore();

    expect(request).toEqual({ cursor: 'A' });
    expect(store.getState().request).toBe(request);
    expect(store.getState().loadingMore).toBe(true);

    store.getState().reload();
    expect(store.getState()).toMatchObject({ request: {}, loadingMore: false, pending: undefined });
  });

  test('removes a decided application and keeps its receipt local to the queue', () => {
    const store = createQueueStore();
    const application = { reference: 'A', applicant: 'Alex', amount: 500, status: 'Pending' };
    const item = { ...application, open: () => application };
    const decided = { ...application, status: 'Approved' };
    store.setState({ pending: { items: [item], nextCursor: 'A' } });

    store.getState().recordDecision(decided);

    expect(store.getState().pending).toEqual({ items: [], nextCursor: 'A' });
    expect(store.getState().receipt).toEqual(decided);
    expect(createQueueStore().getState().receipt).toBeUndefined();
    store.getState().dismissReceipt();
    expect(store.getState().receipt).toBeUndefined();
  });
});
