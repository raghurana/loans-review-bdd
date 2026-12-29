import type * as React from 'react';
import styles from './application-details.module.css';
import { money } from '../../../common/utils/money.ts';
import { Hero } from '../../../common/components/hero.tsx';
import type { ApplicationDetailsProps } from '../types.ts';
import { Applicant } from '../../../common/components/applicant.tsx';
import { focusHeading } from '../../../common/utils/focus-heading.ts';

export const ApplicationDetails: React.FC<ApplicationDetailsProps> = ({ application, onBack }) => {
  const { reference, applicant, amount } = application;

  return (
    <>
      <Hero>
        <button onClick={onBack}>
          {backIcon}
          Pending applications
        </button>
        <h1 tabIndex={-1} ref={focusHeading}>
          Application {reference} <span>{application.status}</span>
        </h1>
      </Hero>
      <dl className={styles.details}>
        <div>
          <dt>Applicant</dt>
          <dd>
            <Applicant name={applicant} variant="detail" />
          </dd>
        </div>
        <div>
          <dt>Loan amount requested</dt>
          <dd>
            {money.format(amount)} <small>AUD</small>
          </dd>
        </div>
      </dl>
    </>
  );
};

const backIcon = (
  <svg width="20" height="18" aria-hidden="true">
    <path d="M2 9h16m-9-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
