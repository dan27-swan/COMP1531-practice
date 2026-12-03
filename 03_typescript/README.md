# 03 · TypeScript

The exam runs `npm run tsc` as one of its autotests, and the theory half asks about static typing
(the practice exam's Q18: *should a startup migrate to TypeScript?*). These problems use this folder's
`tsconfig.json`, which is the same strict setup as your labs (`noImplicitAny`, `strict`,
`noUncheckedIndexedAccess`). For these three, **type-checking cleanly is part of passing**.

**Your vault notes for this topic:** [TypeScript](obsidian://open?vault=COMP1531%20Vault&file=07%20Static%20Verification/TypeScript) · [Type Safety](obsidian://open?vault=COMP1531%20Vault&file=07%20Static%20Verification/Type%20Safety) · [Data Types and Type Coercion](obsidian://open?vault=COMP1531%20Vault&file=02%20JavaScript/Data%20Types%20and%20Type%20Coercion) · [JS and TS Syntax Reference](obsidian://open?vault=COMP1531%20Vault&file=_Reference/JS%20and%20TS%20Syntax%20Reference)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [TypeScript – The Basics](https://www.youtube.com/watch?v=ahCwqrYpIuM) | Fireship | 12 min | q1–q3: annotations, unions and interfaces, and why types pay off |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Add the types](#q1--add-the-types) | code | ★ | ~10 min | `npm run tsc` |
| q2 | [Every type error is a bug](#q2--every-type-error-is-a-bug) | code | ★★ | ~12 min | static verification |
| q3 | [Unions, literals and narrowing](#q3--unions-literals-and-narrowing) | code | ★★ | ~15 min | TS types cheatsheet |

---

## q1 · Add the types

**code** · ★ · ~10 min · `npm run tsc`

`q1_inventory.ts` works, but none of its parameters have types, so `tsc --noImplicitAny` rejects it. Add types
so it type-checks, **without changing what any function does**.

- Export a type called **`Item`** for the objects `makeItem` creates (the autotests import it).
- `tags` is an array of strings, and `percent` is a number.
- Give every function an explicit **return type**.

**Edit:** `q1_inventory.ts` · **Autotests:** `autotests/q1.test.ts` (type-checked together with your file)

**Restrictions:** no `any`, no `@ts-ignore` / `@ts-expect-error`, no `as unknown as`.

**Test:** `python3 check.py 03 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Run `python3 check.py 03 q1` first and read the tsc errors: each one names a parameter that "implicitly has an 'any' type".

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Write the object type once: `export type Item = { name: string; price: number; tags: string[]; inStock: boolean };`. Then `makeItem(name: string, price: number, tags: string[]): Item`, `totalValue(items: Item[]): number`, and so on.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`applyDiscount` returns `{ ...item, price: ... }`, which is still an `Item`. `describe` returns a `string`. That's every annotation the file needs.

</details>

---

## q2 · Every type error is a bug

**code** · ★★ · ~12 min · static verification

`tsc` reports errors on **four lines** of `q2_players.ts`, and every one of them is a real bug. Fix them so the file
type-checks **and** behaves like this:

- `average(player)` is the mean of the player's scores, or **0** if they have none.
- `teamName(player)` is the team upper-cased, or **`'FREE AGENT'`** if the player has no team.
- `best(players)` is the name of the player with the highest average (already correct).
- `addScore(player, score)` returns a **new** player with the **number** `score` added (it doesn't change the original).

**Edit:** `q2_players.ts` · **Autotests:** `autotests/q2.test.ts` (type-checked together with your file)

**Restrictions:** no `any`, no `@ts-ignore` / `@ts-expect-error`, no non-null `!` assertions on `team`.

**Test:** `python3 check.py 03 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

Read each tsc error message literally. "Type 'string' is not assignable to type 'number'" is telling you about a wrong return value or a wrong parameter type, not asking you to change the declared type to fit the bug.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

The four errors: a function returns a string where it promised a number; a property name is misspelt; an optional property is used as if it's always there; and a parameter has the wrong type for how it's used (and for what the tests pass in).

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`return 0;` · `.length` · `player.team === undefined ? 'FREE AGENT' : player.team.toUpperCase()` (or `?.` plus `??`) · `addScore(player: Player, score: number)`.

</details>

---

## q3 · Unions, literals and narrowing

**code** · ★★ · ~15 min · the TypeScript types cheatsheet (provided in the exam)

The types are given in `q3_shapes.ts`. Write:

- `area(shape)`: circle `πr²`, rectangle `w × h`, triangle `½ × base × height`, **rounded to 2 decimal places**.
- `describeId(id: string | number)`: a number becomes `#` plus at least 4 digits (`7` → `'#0007'`, `12345` →
  `'#12345'`); a string is upper-cased (`'ab12'` → `'AB12'`).
- `parseScore(input: string)`: the number if `input` is a **whole number from 0 to 100** (digits only, like
  `'85'`); otherwise `null` (`''`, `'abc'`, `'85.5'`, `'101'`, `'-1'`).
- `toGrade(score)`: `'HD'` ≥ 85, `'DN'` ≥ 75, `'CR'` ≥ 65, `'PS'` ≥ 50, otherwise `'FL'`.

**Edit:** `q3_shapes.ts` · **Autotests:** `autotests/q3.test.ts` (type-checked together with your file)

**Restrictions:** no `any`, no `@ts-ignore`. Use `shape.kind` to narrow the union.

**Test:** `python3 check.py 03 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

Inside `if (shape.kind === 'circle') { ... }`, TypeScript knows `shape` is a `Circle`, so `shape.radius` is allowed there and nowhere else.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`switch (shape.kind)` with a `case` per kind. For `describeId`, narrow with `typeof id === 'number'` and use `String(id).padStart(4, '0')`. For `parseScore`, test the shape of the string with a regex before converting.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`if (!/^\d+$/.test(input)) return null; const n = Number(input); return n <= 100 ? n : null;`. Round with `Math.round(x * 100) / 100`. A circle of radius 1 is `3.14`.

</details>
