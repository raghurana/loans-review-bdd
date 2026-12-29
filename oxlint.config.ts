import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: { correctness: 'error', suspicious: 'warn' },
  rules: {
    'no-restricted-properties': [
      'error',
      { property: 'then', message: 'Use async/await instead of .then().' },
      { property: 'catch', message: 'Use await tryCatch(() => operation()) from try-catch-util.' },
    ],
  },
  ignorePatterns: ['**/dist/**'],
});
