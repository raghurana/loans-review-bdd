import type * as React from 'react';
import { redirect } from 'next/navigation';
import { getReviewer } from '../../features/auth/session.ts';
import { AuthForm } from '../../features/auth/components/auth-form.tsx';

export const metadata = { title: 'Log in | Loan review' };

const Login: React.FC = async () => {
  if (await getReviewer()) redirect('/');
  return <AuthForm mode="login" />;
};

export default Login;
