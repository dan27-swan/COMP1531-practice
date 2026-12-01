# 09 q2 - Testing, coverage and static verification
# Write your answer after the dot on each "# N." line, like the exam's mcq.md:
#   single-select:  # 3. B        multi-select (write every correct letter):  # 4. A C D
# Check: python3 check.py 09 q2

# 1. B
1. "Testing shows the presence, not the absence of bugs" (Dijkstra) means:
   A) Enough tests can prove code is correct
   B) Passing tests don't prove there are no bugs
   C) You should only test for missing features
   D) Testing is unnecessary

# 2. B
2. Running a program with test inputs and checking its outputs is:
   A) Static verification
   B) Dynamic verification
   C) Linting
   D) Type checking

# 3. A B
3. [Multi-Select] Which are forms of **static** verification?
   [A] Type-checking with `tsc`
   [B] Running `eslint`
   [C] Running Vitest unit tests
   [D] Checking an HTTP response's status code in a test

# 4. B
4. Preventing a user from *accidentally* reading past the end of an array is about:
   A) Security
   B) Safety
   C) Both equally
   D) Neither

# 5. B
5. `function grade(s) { let g = 'FL'; if (s >= 50) { g = 'PS'; } return g; }` is tested only with `grade(70)`. Which is true?
   A) 100% statement and 100% branch coverage
   B) 100% statement and 50% branch coverage
   C) 50% statement and 100% branch coverage
   D) 50% statement and 50% branch coverage

# 6. B
6. Why does the lecture recommend branch coverage over statement coverage?
   A) It's faster to compute
   B) It's a more accurate measure of what the tests exercised
   C) It's the only metric Vitest supports
   D) Statement coverage is always 100%

# 7. B
7. Your HTTP tests pass, but `vitest --coverage` reports 0% for `server.ts`. Why?
   A) The tests are wrong
   B) The server runs in a separate process the tests can't see into; run the server under c8 instead
   C) Express code can't be covered
   D) You need more tests

# 8. B
8. Writing tests from a function's specification without looking at its code is:
   A) White-box testing
   B) Black-box testing
   C) Integration testing
   D) Linting

# 9. B
9. The spec for `sqrt(n)` says `n >= 0`. Calling it with `-1` is:
   A) Implementation-defined behaviour that you must test
   B) Undefined behaviour: outside the contract, so you don't test it
   C) A type error
   D) A logic error

# 10. A B D
10. [Multi-Select] Which of these can eslint report?
   [A] Inconsistent indentation
   [B] An unused variable
   [C] A poorly named variable
   [D] Using `==` instead of `===`

# 11. B
11. `tsx file.ts` compared with `tsc --noEmit file.ts`:
   A) Both only type-check
   B) tsx runs the code; tsc type-checks without running it
   C) tsc runs the code; tsx type-checks it
   D) They do the same thing

# 12. B
12. A unit test is:
   A) A test of the whole system through its user interface
   B) A test of an individual function or component in isolation
   C) A test performed by the customer
   D) A performance test
