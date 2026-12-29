import type * as React from 'react';
import styles from './applicant.module.css';
import type { ApplicantProps } from '../types.ts';

export const Applicant: React.FC<ApplicantProps> = ({ name, variant = 'list', className }) => {
  const rootClassName = [styles.applicant, variant === 'detail' && styles.detail, className].filter(Boolean).join(' ');

  return (
    <span className={rootClassName}>
      <span className={styles.initials} aria-hidden="true">
        {initialsOf(name)}
      </span>
      {name}
    </span>
  );
};

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('');
