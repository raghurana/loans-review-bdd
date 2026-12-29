import assert from 'node:assert/strict';
import { type Review } from './types.ts';
import { createMemoryLoanRepository, listPending } from '@loans/core';
import { Given, Then, type DataTable } from '@cucumber/cucumber';

Given('the following pending applications are available for review:', async function (this: Review, table: DataTable) {
  const applications = table.hashes().map((row) => ({
    reference: row['Application reference']!,
    applicant: row.Applicant!,
    amount: Number(row['Loan amount requested']),
    status: 'Pending',
  }));
  this.repository = createMemoryLoanRepository(applications);
  this.pending = (await listPending(this.repository)()).items;
});

Then('the application details show {string} as the applicant', function (this: Review, applicant: string) {
  assert.equal(this.details.applicant, applicant);
});

Then('the application details show a loan amount requested of {int}', function (this: Review, amount: number) {
  assert.equal(this.details.amount, amount);
});
