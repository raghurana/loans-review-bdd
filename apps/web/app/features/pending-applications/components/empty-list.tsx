import type * as React from 'react';
import styles from './empty-list.module.css';

export const EmptyList: React.FC = () => (
  <div className={styles.empty}>
    {illustration}
    <h2>No pending applications</h2>
    <p>Every application has a decision.</p>
  </div>
);

const illustration = (
  <svg width="96" height="96" viewBox="592 361 96 96" aria-hidden="true">
    <circle cx="640" cy="409" r="48" fill="var(--blue)" />
    <rect x="617" y="377" width="46" height="62" rx="6" fill="white" stroke="currentColor" />
    <path d="M628 392h24m-24 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="660" cy="428" r="20" fill="var(--yellow)" />
    <path d="M651 428l6 6 12-13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
