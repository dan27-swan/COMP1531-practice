# 03 · TypeScript: tutor notes

Reference solutions: `.agent/ref/03_typescript/`. These are checked with `tsc` (the checker type-checks the
student's file **together with the autotests**), so type errors in the tests' calls count.

## q1 · Add the types (restrictions: no `any`, `@ts-ignore`, `as unknown as`)
- **Key idea:** define `Item` once and use it everywhere; annotate every return type.
- **Common mistakes:** not **exporting** `Item` (the autotests import it); `tags: []` (that's an empty-tuple type)
  instead of `string[]`; `object` or `{}` as a type; changing behaviour while adding types.
- **Hints:** r2 "the tsc error says the test can't import something: what?" · r3 show `type P = { x: number }` and
  a function using it · r4 point at the parameter list.
- **Edge case after:** type vs interface: when would he pick `interface`? (one-liner: either is fine here; interfaces
  can be merged/extended, types can do unions.)

## q2 · Every type error is a bug
- **Key idea:** fix the **code**, not the types. Four bugs: `return 'no scores'` where a number was promised →
  `return 0`; misspelt property (`.lenght`) → `.length`; optional `team` used without a check → `'FREE AGENT'`;
  `score` parameter typed as `string` → `number` (the tests pass numbers, and the result must contain numbers).
- **Common mistakes:** widening the return type to `number | string`; `player.team!`; `as string`.
- **Hints:** r2 "is the declared type wrong, or the value?" (for each error) · r3 show `?.` and `??` on a tiny
  optional field · r4 name the line.
- **Edge case after:** `best([])` returns `''`, and `best` starts at `-1`: what if every average were negative?
  (It would still work only because scores are ≥ 0; `-Infinity` is the safer start.)

## q3 · Unions, literals and narrowing
- **Key idea:** discriminated unions: `switch (shape.kind)` narrows; `typeof` narrows `string | number`.
- **Common mistakes:** `parseInt('85.5')` → 85 (accepted when it shouldn't be); `Number('')` → 0 (accepted);
  `Number(' 85')` → 85; rounding with `toFixed` (string); grade boundaries off by one (`> 85`).
- **Hints:** r2 "what's `Number('')`? `parseInt('85abc')`?" · r3 show `/^\d+$/.test(...)` on three strings ·
  r4 point at the conversion line.
- **Edge case after:** add a `square` kind to the union: what does TypeScript tell him if `area` has no case for it?
  (Only if he used an exhaustive `switch` with a `never` check; nice to show.)
