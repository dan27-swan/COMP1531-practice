# 02 · Functions, Callbacks and map/filter/reduce

The lecture on advanced functions (04.2) is examinable in both halves: MCQs on what first-class and
higher-order functions are, and code that's much shorter with `map`, `filter` and `reduce`. q1 bans loops so
you have to use them; q2 makes you build them, which is the best way to understand what they do with your callback.

**Your vault notes for this topic:** [map filter reduce](obsidian://open?vault=COMP1531%20Vault&file=03%20Functions/map%20filter%20reduce) · [First-Class Functions and Callbacks](obsidian://open?vault=COMP1531%20Vault&file=03%20Functions/First-Class%20Functions%20and%20Callbacks) · [Higher-Order Functions](obsidian://open?vault=COMP1531%20Vault&file=03%20Functions/Higher-Order%20Functions) · [Function Syntax and Arrow Functions](obsidian://open?vault=COMP1531%20Vault&file=03%20Functions/Function%20Syntax%20and%20Arrow%20Functions)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [Higher Order Functions JavaScript](https://www.youtube.com/watch?v=7BeT6lsudL4) | Dave Gray | 11 min | q1, q2: what each method does, with the classic-loop version beside it. Watch before q2 |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Orders without loops](#q1--orders-without-loops) | code | ★ | ~12 min | like exam Q21–22 (restricted) |
| q2 | [Build map, filter and reduce yourself](#q2--build-map-filter-and-reduce-yourself) | code | ★★ | ~15 min | callbacks |
| q3 | [Function factories](#q3--function-factories) | code | ★★ | ~15 min | higher-order functions, closures |

---

## q1 · Orders without loops

**code** · ★ · ~12 min · like exam Q21–Q22, with a restriction a marker checks

An `Order` is `{ id: number; customer: string; amount: number; status: 'paid' | 'pending' | 'refunded' }`.
Write in `q1_orders.ts`:

- `paidTotal(orders)`: the sum of the amounts of **paid** orders.
- `customers(orders)`: each customer's name once, sorted A → Z.
- `countByStatus(orders)`: an object mapping each status that appears to how many orders have it.
- `biggestOrder(orders)`: the order with the largest amount (the first one if tied), or `null` for an empty list.

**Edit:** `q1_orders.ts` · **Autotests:** `autotests/q1.test.ts`

**Restrictions:** **no `for` or `while` loops** anywhere in the file. Use `map`, `filter`, `reduce` (and `sort`, `Set`, etc.).

**Examples:**

```ts
const orders = [
  { id: 1, customer: 'Rani', amount: 30, status: 'paid' },
  { id: 2, customer: 'Bob', amount: 12.5, status: 'pending' },
  { id: 3, customer: 'Rani', amount: 20, status: 'paid' },
];
paidTotal(orders)      // 50
customers(orders)      // ['Bob', 'Rani']
countByStatus(orders)  // { paid: 2, pending: 1 }
biggestOrder(orders)   // the id 1 order
```

**Test:** `python3 check.py 02 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Say each function in words first: "keep the paid ones, then add up their amounts" is a `filter` then a `reduce`.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`customers`: `map` to names, `new Set` to drop repeats, spread back to an array, `sort()`. `countByStatus` is a `reduce` whose accumulator is an object. `biggestOrder` is a `reduce` whose accumulator is "the best order so far" (start it at `null`).

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`orders.reduce((acc: Record<string, number>, o) => { acc[o.status] = (acc[o.status] ?? 0) + 1; return acc; }, {})`. For the biggest: `orders.reduce<Order | null>((best, o) => (best === null || o.amount > best.amount ? o : best), null)`. Strictly greater keeps the first one on a tie.

</details>

---

## q2 · Build map, filter and reduce yourself

**code** · ★★ · ~15 min · callbacks

Write your own versions in `q2_my_array.ts`. They take the array as the first argument:

| Yours | Behaves like |
|---|---|
| `myMap(items, fn)` | `items.map(fn)`. `fn` receives `(item, index)` |
| `myFilter(items, keep)` | `items.filter(keep)` |
| `myReduce(items, fn, initial)` | `items.reduce(fn, initial)` (an initial value is always given) |
| `myFind(items, pred)` | `items.find(pred)`: the first match, or `undefined` |

None of them may change `items`, and each must call the callback **exactly once per element, in order**
(except `myFind`, which stops at the first match).

**Edit:** `q2_my_array.ts` · **Autotests:** `autotests/q2.test.ts`

**Restrictions:** don't use the built-in `.map(`, `.filter(`, `.reduce(`, `.find(` or `.forEach(`. Loops are fine here.

**Test:** `python3 check.py 02 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

Each one is a loop with one line that's different. Where does the callback get called, and what do you do with what it returns?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Map: push `fn(item, index)` onto a new array. Filter: push `item` only if `keep(item)` is truthy. Reduce: `let acc = initial;` then `acc = fn(acc, item)` each time; return `acc`. Find: `return item` as soon as `pred(item)` is true, `undefined` after the loop.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

With this folder's strict tsconfig, `items[i]` has type `T | undefined`. Loop with `for (const item of items)` and keep your own `index` counter instead, then everything stays typed as `T`.

</details>

---

## q3 · Function factories

**code** · ★★ · ~15 min · higher-order functions and closures

Write in `q3_factories.ts`. Each function **returns a function** (or an object of functions):

- `makeMultiplier(n)` returns a function that multiplies its argument by `n`.
- `makeCounter(start)` returns `{ increment, reset, value }`: `increment()` adds 1 and returns the new value,
  `reset()` goes back to `start`, `value()` returns the current value. Two counters must be independent.
- `once(fn)` returns a function that calls `fn` the **first** time it's called and returns its result; every
  later call returns that same result **without** calling `fn` again.
- `compose(f, g)` returns a function where `compose(f, g)(x)` is `f(g(x))`.

**Edit:** `q3_factories.ts` · **Autotests:** `autotests/q3.test.ts`

**Examples:**

```ts
const triple = makeMultiplier(3);   triple(5)  // 15
const c = makeCounter(10);  c.increment(); c.increment();  c.value()  // 12
const init = once(() => { console.log('setup'); return 42; });
init(); init();             // prints 'setup' once, returns 42 both times
compose((x) => x + 1, (x) => x * 2)(5)   // 11
```

**Test:** `python3 check.py 02 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

A function created inside another function can still see the outer function's variables after the outer one has returned. That's where a counter's state can live.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`makeCounter`: `let count = start;` then return an object of three arrow functions that read and change `count`. `once`: keep `let called = false; let result;` outside the returned function.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`export function once<T>(fn: () => T): () => T { let called = false; let result: T; return () => { if (!called) { result = fn(); called = true; } return result; }; }`. TypeScript may want `let result: T | undefined` and a `result as T` at the return.

</details>
