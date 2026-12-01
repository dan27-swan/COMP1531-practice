# 02 · Functions, callbacks, map/filter/reduce: tutor notes

Reference solutions: `.agent/ref/02_functions/`.

## q1 · Orders without loops (restriction: no `for`/`while`)
- **Key idea:** say it in words, then chain: filter → reduce; map → Set → sort; reduce into an object; reduce
  with a "best so far" accumulator starting at `null`.
- **Common mistakes:** `reduce` with no initial value (crashes on `[]`, and the first accumulator is an order, not a
  number); `forEach` with an outer `let` (allowed, but say why `reduce` is the idiom); `>=` in `biggestOrder`
  (returns the last tied); forgetting to `return acc` in the object reduce.
- **Hints:** r2 "what does `[].reduce((a, b) => a + b)` do?" · r3 show a reduce that builds `{ a: 1, b: 2 }` from
  `['a', 'b', 'b']` · r4 point at the missing initial value / return.
- **Edge case after:** `paidTotal` with amounts `0.1` and `0.2`: what does it return, and does the exam care?
  (Floating point; the tests use `toBe` on exact values, so `toBeCloseTo` is the safe tool for money.)

## q2 · Build map/filter/reduce yourself (restriction: no built-in versions)
- **Key idea:** each is a loop where one line differs; callbacks are just values you call.
- **Common mistakes:** `myMap` not passing the index; `myFilter` pushing the callback's **result** instead of the
  item; `myReduce` returning `initial`; `myFind` returning `null` instead of `undefined`, or not stopping early (a
  test counts calls); `items[i]` typed `T | undefined` under the strict tsconfig.
- **Hints:** r2 "what does `filter` keep: the item, or what your callback returned?" · r3 write a 3-line `forEach` together
  · r4 point at the push.
- **Edge case after:** what does the real `map` do with a sparse array `[1, , 3]`? (skips the hole; his won't).
  Mention only if he's interested.

## q3 · Function factories
- **Key idea:** closures: the returned function keeps the outer variables alive; every call to the factory makes
  fresh ones (so two counters are independent).
- **Common mistakes:** storing counter state at module level (counters share it); `once` checking `result ===
  undefined` instead of a `called` flag (breaks when `fn` returns `undefined`, and a test checks this);
  `compose` applying in the wrong order (`g(f(x))`).
- **Hints:** r2 "if `fn` returns `undefined`, how does your `once` know it already ran?" · r3 draw two counters'
  scopes · r4 point at the module-level `let`.
- **Edge case after:** what happens if `fn` throws the first time in `once`? (with his version, probably called
  again next time; discuss which is more sensible).
