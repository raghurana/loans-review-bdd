'use client';

import Link from 'next/link';
import type * as React from 'react';
import { getAuth } from '../client.ts';
import { tryCatch } from 'try-catch-util';
import styles from './auth-form.module.css';
import type { AuthFormProps } from '../types.ts';
import { backendUrl, publishableKey } from '../config.ts';
import { Hero } from '../../../common/components/hero.tsx';
import { useLocalStore } from '../../../common/hooks/use-local-store.ts';

export const AuthForm: React.FC<AuthFormProps> = ({ mode }) => {
  const signup = mode === 'signup';
  const [{ pending, error, sent }, store] = useLocalStore(() => ({ pending: false, error: '', sent: false }));
  const fail = (message: string) => store.setState({ pending: false, error: message });
  const showVerification = () => store.setState({ pending: false, sent: true });
  const title = signup ? 'Create your account' : 'Log in';

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (store.getState().pending) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email')).trim();
    const password = String(form.get('password'));
    store.setState({ pending: true, error: '' });
    const auth = getAuth();
    const callbackURL = `${window.location.origin}/login`;
    const { result } = await tryCatch(async () =>
      signup ? auth.signUp.email({ email, password, name: email, callbackURL }) : auth.signIn.email({ email, password }),
    );
    if (result?.data?.session && !result.data.session.user.emailVerified) {
      const { result: verification } = await tryCatch(() => auth.resendVerificationEmail({ email, callbackURL }));
      await tryCatch(() => auth.signOut());
      if (!verification || verification.error) return fail('Unable to send a verification email. Try logging in again later.');
      return showVerification();
    }
    if (!result) return fail('Unable to connect. Please try again.');
    if (result.error?.code === 'EMAIL_NOT_VERIFIED') return showVerification();
    if (result.error) {
      return fail(
        signup
          ? 'Unable to create your account. Check your details and try again.'
          : 'Unable to log in. Check your email and password and try again.',
      );
    }
    if (signup) return showVerification();
    window.location.replace('/');
  };

  return (
    <>
      <Hero>
        <h1>{sent ? 'Check your email' : title}</h1>
        <p>
          {sent ? 'Follow the verification link, then log in.' : signup ? 'Use your email to get started.' : 'Continue to your loan applications.'}
        </p>
      </Hero>
      {sent ? (
        <div className={styles.card} role="status">
          <p>Look for a verification email in your inbox or spam folder.</p>
          <a href="/login">Back to login</a>
        </div>
      ) : (
        <form className={styles.card} method="post" onSubmit={onSubmit}>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={signup ? 'new-password' : 'current-password'}
              minLength={signup ? 8 : undefined}
              maxLength={128}
              required
            />
            {signup ? <small>Use at least 8 characters.</small> : null}
          </label>
          {error ? <p role="alert">{error}</p> : null}
          {!backendUrl || !publishableKey ? <p role="alert">Authentication is not configured.</p> : null}
          <button disabled={pending || !backendUrl || !publishableKey}>{pending ? 'Please wait…' : signup ? 'Sign up' : 'Log in'}</button>
          <p>
            {signup ? 'Already have an account? ' : 'New to Loan review? '}
            <Link href={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Sign up'}</Link>
          </p>
        </form>
      )}
    </>
  );
};
