import assert from 'node:assert/strict';
import { type Review } from './types.ts';
import { Given, When, Then } from '@cucumber/cucumber';
import { decideApplication, listPending } from '@loans/core';

Given('the loan reviewer has reviewed the application details for {string}', function (this: Review, reference: string) {
  const choice = this.pending.find((item) => item.reference === reference);
  assert.ok(choice);
  this.details = choice.open();
  assert.equal(this.details.reference, reference);
});

When(/^the reviewer (approve|reject)s application "([^"]+)"$/, async function (this: Review, action: string, reference: string) {
  const decide = decideApplication(this.repository);
  await decide(reference, action === 'approve' ? 'Approved' : 'Rejected');
});

Then('application {string} has the status {string}', async function (this: Review, reference: string, status: string) {
  const { items: applications } = await this.repository.listByStatus(status);
  assert.ok(applications.some((item) => item.reference === reference));
});

Then('only {string} remains on the pending application list', async function (this: Review, reference: string) {
  const { items: pending } = await listPending(this.repository)();
  assert.deepEqual(
    pending.map((item) => item.reference),
    [reference],
  );
});
