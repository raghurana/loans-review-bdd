import assert from 'node:assert/strict';
import { type Review } from './types.ts';
import { createMemoryLoanRepository, listPending } from '@loans/core';
import { Given, When, Then, type DataTable } from '@cucumber/cucumber';

Given('the following loan applications are on file:', function (this: Review, table: DataTable) {
  this.repository = createMemoryLoanRepository(
    table.hashes().map((row) => ({
      reference: row['Application reference']!,
      status: row.Status!,
      applicant: row['Applicant name'] ?? 'Alex',
      amount: Number(row['Requested amount (AUD)'] ?? 500),
    })),
  );
});

When('the loan reviewer views the pending applications', async function (this: Review) {
  this.pending = (await listPending(this.repository)()).items;
});

Then('the reviewer sees exactly these application references in order:', function (this: Review, table: DataTable) {
  assert.deepEqual(
    this.pending.map((item) => item.reference),
    table.rows().flat(),
  );
});

Then('the pending application list is empty', function (this: Review) {
  assert.deepEqual(this.pending, []);
});

Then('the reviewer sees these pending applications in order:', function (this: Review, table: DataTable) {
  assert.deepEqual(
    this.pending.map(({ reference, applicant, amount }) => ({ reference, applicant, amount })),
    table.rows().map(([reference, applicant, amount]) => ({ reference, applicant, amount: Number(amount) })),
  );
});

Given('Sam Lee has two pending applications with references {string} and {string}', function (this: Review, first: string, second: string) {
  this.repository = createMemoryLoanRepository(
    [first, second].map((reference) => ({ reference, applicant: 'Sam Lee', amount: 500, status: 'Pending' })),
  );
});

Given('the loan reviewer is viewing these pending applications:', async function (this: Review, table: DataTable) {
  this.repository = createMemoryLoanRepository(
    table
      .rows()
      .flat()
      .map((reference) => ({
        reference,
        status: 'Pending',
        applicant: `Applicant ${reference}`,
        amount: 500,
      })),
  );
  this.pending = (await listPending(this.repository)()).items;
});

When('the reviewer chooses {string} from the pending applications', function (this: Review, reference: string) {
  const choice = this.pending.find((item) => item.reference === reference);
  assert.ok(choice);
  this.details = choice.open();
});

Then('the reviewer sees the application details for {string}', function (this: Review, reference: string) {
  assert.equal(this.details.reference, reference);
});
