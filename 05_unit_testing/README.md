# 05 · Writing Unit Tests

In these problems **you write the tests**. The implementation is given and correct, and the checker judges
your test file three ways: it must **pass** on the real code, reach a **coverage** target, and/or **catch buggy
versions** of the code that the checker swaps in (if your tests still pass on a broken version, you missed
that bug). The practice exam's Q25 was exactly this: *"write tests to achieve 100% statement, branch, function
and line coverage"*.

**Your vault notes for this topic:** [Vitest](obsidian://open?vault=COMP1531%20Vault&file=06%20Testing%20and%20Verification/Vitest) · [Code Coverage](obsidian://open?vault=COMP1531%20Vault&file=06%20Testing%20and%20Verification/Code%20Coverage) · [Black-Box Testing and Design by Contract](obsidian://open?vault=COMP1531%20Vault&file=06%20Testing%20and%20Verification/Black-Box%20Testing%20and%20Design%20by%20Contract) · [Vitest Reference](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Vitest%20Reference)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [Unit Testing (Vitest) #1 – What is Unit Testing?](https://www.youtube.com/watch?v=XdDZKeM5_pQ) | Net Ninja | 11 min | q2, q3: what a unit test is, in Vitest itself |
| [Unit Testing (Vitest) #2 – Writing Your First Test](https://www.youtube.com/watch?v=9Op6lK4wnRE) | Net Ninja | 15 min | q2, q3: writing `describe`/`test`/`expect` from scratch |
| [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) | QA Stickman | 4 min | q1: statement vs branch coverage on one small function. Watch this first |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [100% coverage](#q1--100-coverage) | write tests | ★ | ~12 min | practice exam Q25a |
| q2 | [Catch the buggy password checkers](#q2--catch-the-buggy-password-checkers) | write tests | ★★ | ~20 min | black-box testing from a spec |
| q3 | [Test a stateful module](#q3--test-a-stateful-module) | write tests | ★★ | ~20 min | `beforeEach`, `toThrow`, `toStrictEqual` |

Check one problem with `python3 check.py 05 q1`. You can also run your own tests directly with
`npx vitest run 05_unit_testing/q1_shipping.test.ts`, and see coverage with
`npx vitest run 05_unit_testing/q1_shipping.test.ts --coverage --coverage.include=05_unit_testing/q1_shipping.ts`.

---

## q1 · 100% coverage

**write tests** · ★ · ~12 min · like practice exam Q25a

`q1_shipping.ts` (given, don't change it) has two functions:

- `shippingCost(weightKg, zone, express)`: throws `Error('Weight must be positive')` for weights ≤ 0. Otherwise
  the base cost is metro **10**, regional **15**, international **40**; add **25** if the weight is over 20 kg,
  or **10** if it's over 5 kg; then **double** it for express, except international (express doesn't apply there).
- `freeShipping(total, member)`: members get free shipping from **$50**, everyone else from **$100**.

Write tests in `q1_shipping.test.ts` that reach **100% statement, branch, function and line coverage** of
`q1_shipping.ts`.

**Edit:** `q1_shipping.test.ts` · **Given (don't change):** `q1_shipping.ts`

**Restrictions:** make **one call to the function under test per `test(...)`**, as the exam asked. The checker
can't count this for you, so keep yourself honest.

**Test:** `python3 check.py 05 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Read the function and list every way control can go: each `if` has a true side **and** a false side. (Test the `&&` both ways too. Vitest's v8 coverage only checks that its right-hand side ran at least once, but a marker would expect express-to-international to be tested.)

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

One test per path: the throw; each zone; light (≤5), medium (>5) and heavy (>20); express on a domestic zone (doubles); express on international (doesn't). For `freeShipping`: a member and a non-member, each above and below their threshold.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

The throw needs `expect(() => shippingCost(0, 'metro', false)).toThrow('Weight must be positive')`. If coverage still says branches < 100%, run the coverage command above and open `coverage/index.html`: the yellow/red highlights show exactly which side of which condition never ran.

</details>

---

## q2 · Catch the buggy password checkers

**write tests** · ★★ · ~20 min · black-box testing from a spec

`q2_password.ts` (given, correct) implements this spec:

**`validatePassword(pw)`** returns an array of the problems with `pw`, **in this order**, or `[]` if it's valid:

| Problem string | When |
|---|---|
| `'too short'` | fewer than 8 characters |
| `'too long'` | more than 64 characters |
| `'needs a number'` | no digit `0`–`9` |
| `'needs an uppercase letter'` | no `A`–`Z` |
| `'needs a lowercase letter'` | no `a`–`z` |
| `'contains spaces'` | any space character |

Every applicable problem is listed, not just the first.

**`strength(pw)`** returns `'weak'` if `validatePassword` reports any problem; `'strong'` if it's valid **and** at
least 12 characters **and** contains a symbol (a character that isn't a letter, digit or space); otherwise `'medium'`.

The checker runs your tests on the correct version (they must pass) and then on **7 buggy versions** (each
must make at least one of your tests fail). Test from the spec, not from the code: the bugs are the kind you
only catch by thinking about **boundaries**, **ordering** and **every rule**.

**Edit:** `q2_password.test.ts` · **Given (don't change):** `q2_password.ts`

**Test:** `python3 check.py 05 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

For every rule, ask: what's the input *just* inside the rule, and *just* outside it? 7 characters vs 8. 64 vs 65. 11 vs 12.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Use `toStrictEqual` on the **whole array**, so order and completeness are both checked. Include a password that breaks several rules at once. Include a password whose only digit is `0`. For `strength`, test each outcome right at its boundary, and a long valid password with no symbol.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`'a'.repeat(7)` style helpers make boundary inputs easy: `'Abcdef1'` (7) vs `'Abcdefg1'` (8); `'A1' + 'a'.repeat(62)` is 64 and one more `a` makes 65. `validatePassword('abc')` should be `['too short', 'needs a number', 'needs an uppercase letter']`.

</details>

---

## q3 · Test a stateful module

**write tests** · ★★ · ~20 min · `beforeEach`, `toThrow`, `toStrictEqual`

`q3_library.ts` (given, correct) keeps a list of books in memory:

| Function | Does | Throws `Error(...)` |
|---|---|---|
| `clear()` | removes every book and **resets ids** | — |
| `addBook(title)` | adds a book; returns `{ bookId }`. Ids start at **1** and go up by 1. The title is stored trimmed. | `'Invalid title'` if the title is empty or only spaces |
| `borrowBook(bookId, member)` | marks the book as borrowed by `member` | `'No such book'`, then `'Already borrowed'` |
| `returnBook(bookId)` | marks it available again | `'No such book'`, then `'Not borrowed'` |
| `listAvailable()` | titles of the books not borrowed, in the order they were added | — |

Write tests that pass on this version and catch **7 buggy versions**.

**Edit:** `q3_library.test.ts` · **Given (don't change):** `q3_library.ts`

**Test:** `python3 check.py 05 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

The module has state. If your tests don't start from a clean slate, they depend on each other, and a bug in `clear` can hide.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`beforeEach(() => { clear(); })`. Then test every row of the table: the return value, each error message (exactly), and the effect on `listAvailable()`. Some bugs only show up across **two** operations (borrow then borrow again; return then return again; clear then add).

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

Check exact ids: after `clear()`, the first `addBook` must give `{ bookId: 1 }`, even if books were added before. Check the stored title is trimmed (`addBook('  Dune  ')` then `listAvailable()` is `['Dune']`). Use `expect(() => borrowBook(1, 'x')).toThrow('Already borrowed')` with the exact message.

</details>
