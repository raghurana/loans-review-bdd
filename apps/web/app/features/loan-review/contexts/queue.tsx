'use client';

import type * as React from 'react';
import { useStore } from 'zustand';
import { createContext, use } from 'react';
import { useLoanQueue } from '../hooks/use-loan-queue.ts';

const QueueContext = createContext<ReturnType<typeof useLoanQueue> | null>(null);

export const QueueProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const queue = useLoanQueue();
  return <QueueContext value={queue}>{children}</QueueContext>;
};

export const useQueue = () => useStore(useQueueStore());

const useQueueStore = () => {
  const queue = use(QueueContext);
  if (!queue) throw new Error('Missing queue provider');
  return queue;
};
