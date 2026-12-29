import Link from 'next/link';
import type * as React from 'react';
import styles from './pending-list.module.css';
import type { PendingListProps } from '../types.ts';
import { money } from '../../../common/utils/money.ts';
import { Applicant } from '../../../common/components/applicant.tsx';

export const PendingList: React.FC<PendingListProps> = ({ pending }) => (
  <div className={styles.list}>
    <div className={styles.columns}>
      <span>Reference ↑</span>
      <span>Applicant</span>
      <span>Requested amount (AUD)</span>
    </div>
    {pending.map((item) => (
      <Link key={item.reference} className={styles.row} href={`/review/${encodeURIComponent(item.reference)}`}>
        <strong>{item.reference}</strong>
        <Applicant name={item.applicant} className={styles.applicantCell} />
        <span className={styles.amount}>{money.format(item.amount)}</span>
        {chevronIcon}
      </Link>
    ))}
  </div>
);

const chevronIcon = (
  <svg className={styles.chevron} width="12" height="18" aria-hidden="true">
    <path d="M2 2l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
