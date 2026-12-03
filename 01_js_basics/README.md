# 01 · JavaScript Basics

The exam's first programming question has been an "assorted" set of small functions: the 26T3 practice
exam's Q21 was *reverse a string, character frequency, second largest unique number*. These are quick marks if
your string, array and object idioms are automatic, so this topic drills exactly those.

**Your vault notes for this topic:** [Arrays](obsidian://open?vault=COMP1531%20Vault&file=02%20JavaScript/Arrays) · [Objects](obsidian://open?vault=COMP1531%20Vault&file=02%20JavaScript/Objects) · [Data Types and Type Coercion](obsidian://open?vault=COMP1531%20Vault&file=02%20JavaScript/Data%20Types%20and%20Type%20Coercion) · [JS and TS Syntax Reference](obsidian://open?vault=COMP1531%20Vault&file=_Reference/JS%20and%20TS%20Syntax%20Reference)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

No video of its own: these are warm-ups on basics you already know. If array methods feel rusty, the one below (from topic 02) covers them.

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [Higher Order Functions JavaScript](https://www.youtube.com/watch?v=7BeT6lsudL4) | Dave Gray | 11 min | q3, q4: `map`, `filter`, `reduce` and `forEach`, each beside its loop version |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Assorted strings](#q1--assorted-strings) | code | ★ | ~10 min | like exam Q21 |
| q2 | [Counting characters](#q2--counting-characters) | code | ★★ | ~12 min | like exam Q21 |
| q3 | [Assorted arrays](#q3--assorted-arrays) | code | ★★ | ~12 min | like exam Q21 |
| q4 | [Students as objects](#q4--students-as-objects) | code | ★★ | ~15 min | like exam Q22–23 data handling |

Check one problem with `python3 check.py 01 q1`, or the whole topic with `python3 check.py 01`. Clues are folded away under each problem. Open them one at a time, only when you're stuck.

---

## q1 · Assorted strings

**code** · ★ · ~10 min · like exam Q21

Write three functions in `q1_strings.ts`:

- `reverseString(s)` returns `s` backwards.
- `isPalindrome(s)` returns `true` if `s` reads the same forwards and backwards, **ignoring case and every
  character that isn't a letter or a digit**. The empty string is a palindrome.
- `titleCase(s)` capitalises the first letter of every space-separated word and lower-cases the rest. Keep the
  spaces exactly as they are (two spaces stay two spaces).

**Edit:** `q1_strings.ts` · **Autotests:** `autotests/q1.test.ts`

**Examples:**

```ts
reverseString('ab c')                           // 'c ba'
isPalindrome('A man, a plan, a canal: Panama')  // true
isPalindrome('ab')                              // false
titleCase('hELLO   wORLD')                      // 'Hello   World'
titleCase('3rd place')                          // '3rd Place'
```

**Restrictions / assumptions:** none. Use whatever built-ins you like (MDN is provided in the exam).

**Test:** `python3 check.py 01 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Strings have no `reverse`, but arrays do. How do you get from a string to an array and back?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`split('')` → `reverse()` → `join('')`. For the palindrome: lower-case it, delete everything that isn't `a-z` or `0-9` (a regex with `replace` and the `g` flag), then compare it with its reverse. For title case, `split(' ')` keeps empty strings between double spaces, so mapping and re-joining with `' '` preserves them.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`s.toLowerCase().replace(/[^a-z0-9]/g, '')`. For each word: `w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()`. `charAt(0)` on an empty string is `''`, so empty "words" are safe (and it avoids the `string | undefined` you get from `w[0]` under this folder's strict tsconfig).

</details>

---

## q2 · Counting characters

**code** · ★★ · ~12 min · like exam Q21

Write three functions in `q2_frequency.ts`:

- `charFrequency(s)` returns an object mapping every character in `s` to how many times it appears.
  Case-sensitive, and spaces count too. `''` gives `{}`.
- `mostCommonChar(s)` returns the most frequent character, **ignoring spaces**. If there's a tie, return the one
  that appears **first** in `s`. If there are no non-space characters, return `null`.
- `isAnagram(a, b)` returns `true` if `a` and `b` use exactly the same letters the same number of times,
  ignoring case and spaces.

**Edit:** `q2_frequency.ts` · **Autotests:** `autotests/q2.test.ts`

**Examples:**

```ts
charFrequency('hello')            // { h: 1, e: 1, l: 2, o: 1 }
charFrequency('a a')              // { a: 2, ' ': 1 }
mostCommonChar('abcabc')          // 'a'   (a, b and c tie; a appears first)
mostCommonChar('   ')             // null
isAnagram('Dormitory', 'dirty room')  // true
isAnagram('aab', 'abb')           // false
```

**Test:** `python3 check.py 01 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

The counting pattern is one line inside a loop over the characters. What does `freq[ch]` give you the first time you see `ch`?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`freq[ch] = (freq[ch] ?? 0) + 1;` inside `for (const ch of s)`. For the tie-break, don't loop over the object: loop over `s` again in order, and only replace your best when a count is **strictly** greater. For anagrams, normalise both strings the same way and compare.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

Normalise with `x.toLowerCase().replaceAll(' ', '').split('').sort().join('')`. If the two normalised strings are equal, they're anagrams. `mostCommonChar` can start with `let best: string | null = null; let bestCount = 0;`.

</details>

---

## q3 · Assorted arrays

**code** · ★★ · ~12 min · like exam Q21

Write three functions in `q3_arrays.ts`:

- `secondLargestUnique(nums)` returns the second largest **distinct** value, or `null` if there isn't one.
- `removeDuplicates(nums)` returns a new array without repeats, keeping each value's **first** position.
- `chunk(nums, size)` splits the array into groups of `size` (the last group may be shorter). `size` is at least 1.

None of them may change the array they're given.

**Edit:** `q3_arrays.ts` · **Autotests:** `autotests/q3.test.ts`

**Examples:**

```ts
secondLargestUnique([5, 3, 9, 9, 7])   // 7
secondLargestUnique([4, 4, 4])         // null
secondLargestUnique([-1, -5, -3])      // -3
removeDuplicates([3, 1, 3, 2, 1])      // [3, 1, 2]
chunk([1, 2, 3, 4, 5], 2)              // [[1, 2], [3, 4], [5]]
chunk([], 3)                           // []
```

**Test:** `python3 check.py 01 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

Which built-in data structure throws away duplicates for you, and keeps insertion order?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`[...new Set(nums)]` removes duplicates in first-seen order. Sort that copy descending with a **numeric** comparator and take index 1. For `chunk`, step `i` by `size` and `slice(i, i + size)`.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`const unique = [...new Set(nums)].sort((a, b) => b - a); return unique[1] ?? null;`. Two traps: `sort()` with no comparator compares as **strings** (`[10, 9, 100, 2].sort()` gives `[10, 100, 2, 9]`), and `sort` **mutates**, which is why you sort the copy.

</details>

---

## q4 · Students as objects

**code** · ★★ · ~15 min · like exam Q22–Q23 (data handling behind a route)

A `Student` is `{ name: string; score: number; tutorial: string }`. Write in `q4_objects.ts`:

- `groupByTutorial(students)` returns an object mapping each tutorial to the **names** of its students, in input order.
- `topStudents(students, n)` returns the names of the top `n` students by score (highest first). Ties are broken
  by name, A to Z. If `n` is bigger than the list, return everyone. Don't change the input array.
- `averageByTutorial(students)` returns an object mapping each tutorial to its average score, **rounded to 2
  decimal places** (`Math.round(x * 100) / 100`).

**Edit:** `q4_objects.ts` · **Autotests:** `autotests/q4.test.ts`

**Examples:**

```ts
const s = [
  { name: 'Rani', score: 91, tutorial: 'W11A' },
  { name: 'Yuchao', score: 50, tutorial: 'T09B' },
  { name: 'Giuliana', score: 91, tutorial: 'W11A' },
];
groupByTutorial(s)    // { W11A: ['Rani', 'Giuliana'], T09B: ['Yuchao'] }
topStudents(s, 2)     // ['Giuliana', 'Rani']   (tie on 91 → alphabetical)
averageByTutorial(s)  // { W11A: 91, T09B: 50 }
```

**Test:** `python3 check.py 01 q4`

<details><summary>🔎 Clue 1 — a nudge</summary>

Both "group by" and "average by" start the same way: an empty object, then for each student, create the key if it doesn't exist yet.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Group: `(groups[t] ??= []).push(name)`, or check `if (!(t in groups))` first. Top n: copy with `[...students]`, sort with a comparator that compares score first and then name, `slice(0, n)`, `map` to names. Average: collect totals and counts per tutorial, then divide.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

Comparator: `(a, b) => b.score - a.score || a.name.localeCompare(b.name)`. When the scores are equal, `b.score - a.score` is `0` (falsy), so `||` falls through to the name comparison.

</details>
