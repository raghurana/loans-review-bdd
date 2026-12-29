'use client';

import type * as React from 'react';
import { getAuth } from '../client.ts';
import { tryCatch } from 'try-catch-util';
import { useLocalStore } from '../../../common/hooks/use-local-store.ts';

export const Logout: React.FC = () => {
  const [{ pending, failed }, store] = useLocalStore(() => ({ pending: false, failed: false }));

  const onLogout = async () => {
    if (store.getState().pending) return;
    store.setState({ pending: true });
    const { result } = await tryCatch(() => getAuth().signOut());
    if (result && !result.error) return window.location.replace('/login');
    store.setState({ failed: true, pending: false });
  };

  return (
    <button disabled={pending} onClick={onLogout}>
      {failed ? 'Retry logout' : 'Log out'}
    </button>
  );
};
