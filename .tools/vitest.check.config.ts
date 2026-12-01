import { defineConfig } from 'vitest/config';

// Used by check.py: runs exactly the test file it's given (autotests included).
export default defineConfig({
  test: {
    include: ['**/*.test.ts'],
    exclude: ['**/node_modules/**', '.agent/**'],
    fileParallelism: false,
    testTimeout: 10_000,
    hookTimeout: 10_000,
    sequence: { concurrent: false },
  },
});
