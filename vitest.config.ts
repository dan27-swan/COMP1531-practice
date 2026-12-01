import { defineConfig } from 'vitest/config';

// `npm test` runs only the test files YOU write (05, 07 and the mock's q24/q25).
// The autotests are run by check.py, which starts servers for you first.
export default defineConfig({
  test: {
    include: ['**/*.test.ts'],
    exclude: ['**/node_modules/**', '**/autotests/**', '.agent/**', '.tmp/**'],
    disableConsoleIntercept: true,
    fileParallelism: false,
    testTimeout: 10_000,
    hookTimeout: 10_000,
    sequence: { concurrent: false },
  },
});
