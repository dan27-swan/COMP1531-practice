# 04 · Exceptions: tutor notes

Reference solutions: `.agent/ref/04_exceptions/`.

## q1 · Validate, then throw
- **Key idea:** sequential guard clauses in the spec's order; `tryCreate` is the catch side of the same contract.
- **Common mistakes:** `!age` (rejects age 0 for the wrong reason, accepts `NaN`?); `email.includes('@')` (accepts
  `a@b@c` and `@x`); trimming the name for the check but storing it untrimmed; `catch (e) { return e.message }`
  without narrowing (`e` is `unknown`).
- **Hints:** r2 "how many parts does `'a@b@c'.split('@')` have?" · r3 show `Number.isInteger(12.5)` · r4 name the check.
- **Edge case after:** what if `name` isn't a string at all (called from JS)? (`.trim` throws a `TypeError`.)

## q2 · From exceptions to status codes
- **Key idea:** custom error class carrying a status; one wrapper maps exceptions → responses. This is exactly
  the exam's server pattern.
- **Common mistakes:** forgetting `super(message)`; checking `e.status` without `instanceof` (a plain `Error`
  would give `undefined` status); wrong order in `viewProfile` (this spec: 401 → 403 → 400); looking up the target
  user before the permission check.
- **Hints:** r2 "a `TypeError` gets thrown inside `fn`: which branch of your catch handles it?" · r3 show
  `class A extends Error { constructor(m) { super(m); } }` · r4 point at the order.
- **Edge case after:** why might a spec put 403 **before** 400? (Don't leak whether a resource exists to someone
  not allowed to see it.) And when 400 first? (06 q3: you can't check ownership of a note that doesn't exist.)

## q3 · EAFP with files (restriction: no `existsSync`)
- **Key idea:** EAFP: try it, handle failure; one `try` covers missing file **and** bad JSON. Then validate each
  field independently.
- **Common mistakes:** returning `DEFAULTS` itself (callers can mutate the shared default: a test checks for a
  copy); `JSON.parse('null').theme` crash; `fontSize` as a string `'14'` accepted; `saveSettings` writing
  `[object Object]` (forgot `JSON.stringify`).
- **Hints:** r2 "what does `JSON.parse('null')` return, and what's `null.theme`?" · r3 show spreading to copy
  · r4 point at the `return DEFAULTS`.
- **Edge case after:** a race condition argument for EAFP: the file can disappear between `existsSync` and
  `readFileSync`. (That's the LBYL vs EAFP MCQ.)
