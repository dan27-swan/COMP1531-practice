# 01 · JavaScript basics: tutor notes

Reference solutions: `.agent/ref/01_js_basics/`. These are the exam's Q21 "assorted" marks: the aim is speed
and no silly slips, so after he passes, ask how long it took.

## q1 · Assorted strings
- **Key idea:** strings → arrays (`split('')`) for anything order-based; regex `replace(/[^a-z0-9]/g, '')` to normalise.
- **Common mistakes:** `s.reverse()` (strings have none); forgetting the `g` flag (only the first match is
  replaced); `titleCase` with `split(/\s+/)` collapses double spaces; `w[0].toUpperCase()` on `''` crashes
  (and is `string | undefined` under `noUncheckedIndexedAccess`).
- **Hints:** r2 "what does `'a  b'.split(' ')` give you?" · r3 show `'Hi!'.replace(/[^a-z]/gi, '')` · r4 point at the
  split/regex line.
- **Edge case after:** what does his `isPalindrome` do with `'Été'`? (accents are stripped by `[^a-z0-9]`; fine for
  the spec, worth knowing.)

## q2 · Counting characters
- **Key idea:** `freq[ch] = (freq[ch] ?? 0) + 1`; ties resolved by re-walking the **string**, not the object.
- **Common mistakes:** `freq[ch]++` on undefined → `NaN`; `>=` instead of `>` in the tie-break (returns the
  last tied char); iterating `Object.keys` for ties (integer-like keys like `'1'` get reordered first!);
  `isAnagram` forgetting to drop spaces or lower-case **both** sides.
- **Hints:** r2 "after `const f = {}; f.x++`, what's `f.x`?" · r3 show that `Object.keys({ b: 1, 2: 1, a: 1 })`
  is `['2', 'b', 'a']` · r4 the comparison operator in the loop.
- **Edge case after:** `mostCommonChar('2211')`: does his version return `'2'`?

## q3 · Assorted arrays
- **Key idea:** `[...new Set(nums)]`, sort a **copy** numerically, `?? null`.
- **Common mistakes:** `sort()` without a comparator (string order); sorting the input in place (the test
  checks the input is unchanged); `arr[1]` returning `undefined` not `null`; `chunk` off-by-one with `i < length - size`.
- **Hints:** r2 "what does `[10, 9, 2].sort()` give?" · r3 show `slice` vs `splice` on a 3-element array · r4 the sort line.
- **Edge case after:** `secondLargestUnique([])` and `[NaN, 1]` (what does `Set` do with `NaN`?).

## q4 · Students as objects
- **Key idea:** "group by" = empty object + create-if-missing; comparator `b.score - a.score || a.name.localeCompare(b.name)`.
- **Common mistakes:** mutating the input with `students.sort`; averaging then rounding with `toFixed` (returns a
  **string**); integer division thinking; forgetting `slice(0, n)` handles `n > length` on its own.
- **Hints:** r2 "what type does `(91.456).toFixed(2)` return?" · r3 show `||` chaining on a two-key sort of
  `[{a:1,b:'y'},{a:1,b:'x'}]` · r4 point at the sort.
- **Edge case after:** a tutorial with three students averaging 66.666…: does he get `66.67`?
