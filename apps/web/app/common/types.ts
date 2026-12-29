import type { ReactNode } from 'react';
export type { Decision, PendingApplication } from '@loans/core';

export type RootLayoutProps = {
  children: ReactNode;
};

export type ApplicantProps = {
  name: string;
  variant?: 'list' | 'detail';
  className?: string | undefined;
};

export type HeroProps = {
  children: ReactNode;
};
