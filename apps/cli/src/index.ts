import { stdin, stdout } from 'node:process';
import { createMemoryLoanRepository, decideApplication, listPending } from '@loans/core';
import { pendingMenu, reviewDecision } from './menu.ts';
import { createInterface } from 'node:readline/promises';
import samples from '@loans/data/applications.sample.json' with { type: 'json' };

const repository = createMemoryLoanRepository(samples);
const decide = decideApplication(repository);
const menu = pendingMenu((await listPending(repository)()).items);
console.log('Pending applications');
menu.forEach(({ label }, index) => console.log(`${index + 1}. ${label}`));
if (menu.length) {
  const input = createInterface({ input: stdin, output: stdout });
  const lines = input[Symbol.asyncIterator]();
  stdout.write('Choose a reference or number: ');
  const selection = (await lines.next()).value?.trim();
  const item = menu.find(({ reference }) => reference === selection) ?? menu[Number(selection) - 1];
  if (item) {
    console.log(item.open());
    stdout.write('Approve or reject: ');
    const action = (await lines.next()).value;
    if (action) console.log(await reviewDecision(decide, item.reference, action.trim().toLowerCase()));
  }
  input.close();
}
