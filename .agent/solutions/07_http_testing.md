# 07 · Writing HTTP tests: tutor notes

Reference test files: `.agent/ref/07_http_testing/`. Buggy servers: `.agent/mutants/07/q2/`.

## q1 · Theme park: 100% server coverage (practice exam Q25b)
- **Key idea:** one request per `return`/`res.status(400)` in the server and the logic file; coverage is measured on
  the **running** server (c8), so importing `q1_rides.ts` in the test does nothing for the mark.
- **Common mistakes:** forgetting `GET /rides` or the unknown-ride branch; sending `withAdult: 'true'` (a 400, not
  the adult branch); asserting nothing (coverage still counts, but say so: the exam's tests must pass).
- **Hints:** r2 "the checker lists the lines that never ran: which `return` is that, and who reaches it?" · r3 build
  the rider table for one ride together · r4 name the rider.
- **Edge case after:** statement vs branch coverage on the server: which `||` sides are still untested?

## q2 · Shop API: catch the buggy servers (7 mutants)
- **What the mutants do:** m1 price `0` accepted; m2 product list sorted by id not price; m3 `< maxPrice`
  instead of `<=`; m4 adding to the cart again **replaces** the quantity; m5 total ignores quantity; m6 `/clear`
  doesn't empty the cart; m7 (in the server) missing product → 400 instead of 404.
- **Key idea:** test from the spec: boundaries, ordering, accumulation, totals with quantity > 1, the effect of
  `/clear`, and the **status code** of every error.
- **Hints:** r1 the checker hint · r2 "add products in price order 5, 3, 9: what does a by-id sort return?" · r4 name the route.
