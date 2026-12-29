import '@fontsource-variable/inter/index.css';
import './styles.css';
import type * as React from 'react';
import type { Metadata } from 'next';
import { getReviewer } from './features/auth/session.ts';
import type { RootLayoutProps } from './common/types.ts';
import { Logout } from './features/auth/components/logout.tsx';

export const metadata: Metadata = { title: 'Loan review' };

const RootLayout: React.FC<RootLayoutProps> = async ({ children }) => {
  const reviewer = await getReviewer();
  return (
    <html lang="en-AU">
      <body>
        <header>
          <div className="brand">
            {brandMark}
            Loan review
          </div>
          {reviewer ? (
            <div className="reviewer">
              <span>{reviewer.email}</span>
              <Logout />
            </div>
          ) : null}
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;

const brandMark = (
  <svg width="36" height="36" aria-hidden="true">
    <rect width="36" height="36" rx="10" fill="#ffda47" />
    <path d="M9 18l6 6 12-13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
