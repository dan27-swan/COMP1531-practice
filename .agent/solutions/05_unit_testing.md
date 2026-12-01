# 05 · Writing unit tests: tutor notes

Reference test files: `.agent/ref/05_unit_testing/`. Buggy versions: `.agent/mutants/05/`. **Never show a mutant
or describe its exact change before rung 4**; the checker's one-line hint is the rung 1 clue.

## q1 · 100% coverage (practice exam Q25a)
- **Key idea:** one test per outcome of each decision; one call to the function under test per test.
- **Path list:** throw (weight 0); metro/regional/international; ≤5, >5, >20; express domestic (doubles);
  express international (doesn't); `freeShipping` member ≥50 / <50, non-member ≥100 / <100.
- **Common mistakes:** several calls in one test (passes coverage but breaks the exam rule; call it out); testing
  `toThrow()` without the arrow function (`expect(f()).toThrow()` throws before `expect` runs).
- **Hints:** r2 "which `if` has a side that never ran? open `coverage/index.html`" · r3 draw the decision list for
  `freeShipping` · r4 name the missing input.
- **Edge case after:** why is 100% branch coverage not proof of correctness? (He'll need that sentence in the theory half.)

## q2 · Catch the buggy password checkers (7 mutants)
- **What the mutants do (for you):** m1 `< 8` → `<= 8` (an 8-char password); m2 a rule dropped (the 'too long'
  check is gone); m3 problems reported in a different order; m4 digits `[1-9]` (a password whose only digit is
  `0`); m5 `>= 12` → `> 12` for strong; m6 'strong' no longer needs a symbol; m7 only the first problem is reported.
- **Key idea:** boundaries (7/8, 64/65, 11/12), whole-array `toStrictEqual` (order and completeness), every rule
  at least once.
- **Common mistakes:** `toContain('too short')` (misses order and extra/missing problems); no test > 64 chars.
- **Hints:** r1 the checker's hint · r2 "what's the shortest password that should be valid?" · r3 show
  `'a'.repeat(65).length` · r4 name the rule/boundary.

## q3 · Test a stateful module (7 mutants)
- **What the mutants do:** m1 ids start at 0; m2 `clear` doesn't reset ids; m3 borrowing twice allowed; m4
  returning twice allowed; m5 `listAvailable` includes borrowed books; m6 a spaces-only title accepted; m7 wrong
  message for a missing book.
- **Key idea:** `beforeEach(clear)`, exact ids, exact messages, and **two-step** scenarios.
- **Common mistakes:** tests that share state (pass alone, fail together); `toThrow()` without the message.
- **Hints:** r1 the hint · r2 "add a book, clear, add a book: what id should it get?" · r4 name the operation.
