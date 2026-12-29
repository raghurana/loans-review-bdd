import type * as React from 'react';
import { EmptyList } from './empty-list.tsx';
import { PendingList } from './pending-list.tsx';
import styles from './pending-list.module.css';
import { Hero } from '../../../common/components/hero.tsx';
import type { PendingApplicationsProps } from '../types.ts';
import { focusHeading } from '../../../common/utils/focus-heading.ts';

export const PendingApplications: React.FC<PendingApplicationsProps> = ({ pending, receipt, hasMore, loadingMore, onLoadMore }) => (
  <>
    <Hero>
      <h1 tabIndex={-1} ref={focusHeading}>
        Pending applications
      </h1>
      <p aria-live="polite">
        {hasMore
          ? `Showing ${pending.length} pending applications`
          : `${pending.length} ${pending.length === 1 ? 'application' : 'applications'} awaiting review`}
      </p>
    </Hero>
    {receipt}
    {pending.length ? <PendingList pending={pending} /> : hasMore ? null : <EmptyList />}
    {hasMore ? (
      <button className={styles.more} disabled={loadingMore} onClick={onLoadMore}>
        {loadingMore ? 'Loading…' : 'Load more applications'}
      </button>
    ) : null}
  </>
);
