import type * as React from 'react';
import styles from './decision-receipt.module.css';
import { money } from '../../../common/utils/money.ts';
import type { DecisionReceiptProps } from '../types.ts';

export const DecisionReceipt: React.FC<DecisionReceiptProps> = ({ receipt, onDismiss }) => (
  <div className={styles.receipt}>
    {approvedIcon}
    <span role="status">
      {receipt.reference} {receipt.status.toLowerCase()} · {receipt.applicant} · {money.format(receipt.amount)} AUD
    </span>
    <button aria-label="Dismiss confirmation" onClick={onDismiss}>
      {closeIcon}
    </button>
  </div>
);

const approvedIcon = (
  <svg width="36" height="36" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="var(--yellow)" />
    <path d="M11 18l5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const closeIcon = (
  <svg width="20" height="20" aria-hidden="true">
    <path d="M3 3l14 14m0-14-14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
