import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { backendUrl, publishableKey } from './config.ts';
import { createServerAuth, getSessionCookie } from '@aws-amplifygen3/auth-js/server';

export const getReviewer = cache(async () => {
  const jar = await cookies();
  const baseUrl = `${backendUrl}/auth`;
  if (!backendUrl || !publishableKey || !getSessionCookie(jar, { baseUrl })) return null;

  const auth = createServerAuth({ baseUrl, publishableKey, cookies: jar });
  const { data, error } = await auth.getUser();
  return !error && data.user?.emailVerified ? data.user : null;
});

export const requireReviewer = async () => {
  const reviewer = await getReviewer();
  if (!reviewer) redirect('/login');
  return reviewer;
};
