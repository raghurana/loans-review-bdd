import { useState } from 'react';
import type * as React from 'react';
import styles from './decision.module.css';
import type { DecisionProps } from '../types.ts';
import { money } from '../../../common/utils/money.ts';
import type { Decision as DecisionChoice } from '../../../common/types.ts';

export const Decision: React.FC<DecisionProps> = ({ application, onConfirm }) => {
  const [decision, setDecision] = useState<DecisionChoice>();
  const choice = options.find((option) => option.status === decision);
  const { applicant, amount } = application;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (decision) onConfirm(decision);
      }}
    >
      <fieldset className={styles.decision}>
        <legend>Decision</legend>
        {options.map(({ status, action }) => (
          <label key={status}>
            <input type="radio" name="decision" value={status} checked={decision === status} onChange={() => setDecision(status)} />
            {action} application
          </label>
        ))}
      </fieldset>
      <div className={styles.confirm}>
        <p aria-live="polite">
          {choice
            ? `You’re about to ${choice.action.toLowerCase()} ${applicant}’s request for ${money.format(amount)} AUD.`
            : 'Select a decision to continue.'}
        </p>
        <button disabled={!choice}>Confirm {choice?.confirmation ?? 'decision'}</button>
      </div>
    </form>
  );
};

const options = [
  { status: 'Approved', action: 'Approve', confirmation: 'approval' },
  { status: 'Rejected', action: 'Reject', confirmation: 'rejection' },
] as const;
