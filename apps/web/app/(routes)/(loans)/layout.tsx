import type * as React from 'react';
import { requireReviewer } from '../../features/auth/session.ts';
import { QueueProvider } from '../../features/loan-review/contexts/queue.tsx';

const Layout: React.FC<React.PropsWithChildren> = async ({ children }) => {
  const reviewer = await requireReviewer();
  return <QueueProvider key={reviewer.id}>{children}</QueueProvider>;
};

export default Layout;
