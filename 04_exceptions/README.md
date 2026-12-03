# 04 · Exceptions

Backend functions in this course report errors by **throwing**, and routes turn those throws into status
codes. The exam tests both sides: code that throws the right error in the right order, and MCQs on EAFP vs
LBYL and error types. q2 is the exact pattern behind every Express route you'll write.

**Your vault notes for this topic:** [Exceptions](obsidian://open?vault=COMP1531%20Vault&file=10%20Persistence%20and%20Exceptions/Exceptions) · [EAFP vs LBYL](obsidian://open?vault=COMP1531%20Vault&file=10%20Persistence%20and%20Exceptions/EAFP%20vs%20LBYL) · [Types of Errors](obsidian://open?vault=COMP1531%20Vault&file=10%20Persistence%20and%20Exceptions/Types%20of%20Errors) · [Persistence](obsidian://open?vault=COMP1531%20Vault&file=10%20Persistence%20and%20Exceptions/Persistence)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [JavaScript Error handling in 9 minutes!](https://www.youtube.com/watch?v=NwoAZF66_Go) | Bro Code | 9 min | q1, q3: `try`/`catch`/`finally` and throwing your own errors |
| [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) | Web Dev Simplified | 10 min | q2: status codes class by class, including 401 vs 403 |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Validate, then throw](#q1--validate-then-throw) | code | ★ | ~10 min | error order in a spec |
| q2 | [From exceptions to status codes](#q2--from-exceptions-to-status-codes) | code | ★★ | ~15 min | the route wrapper pattern |
| q3 | [EAFP with files](#q3--eafp-with-files) | code | ★★ | ~15 min | `try/catch`, `fs`, JSON |

---

## q1 · Validate, then throw

**code** · ★ · ~10 min · error order in a spec

An `Account` is `{ name: string; age: number; email: string }`. Write in `q1_accounts.ts`:

**`createAccount(name, age, email)`** returns `{ name: <trimmed>, age, email: <lower-cased> }`, or throws an
`Error` with **exactly** these messages, checked **in this order**:

1. `'Name is required'`: the name is empty or only spaces.
2. `'Must be at least 13'`: the age isn't a whole number, or is under 13.
3. `'Invalid email'`: the email doesn't have **exactly one** `@` with at least one character on each side.

**`tryCreate(name, age, email)`** calls `createAccount` and returns the account, or **the error message** (a
string) if it threw. Use `try/catch`; don't repeat the checks.

**Edit:** `q1_accounts.ts` · **Autotests:** `autotests/q1.test.ts`

**Examples:**

```ts
createAccount('  Rani ', 19, 'Rani@UNSW.edu')  // { name: 'Rani', age: 19, email: 'rani@unsw.edu' }
createAccount('', 5, 'nope')                   // throws Error('Name is required')  (first check wins)
tryCreate('Bo', 12.5, 'b@c')                   // 'Must be at least 13'
```

**Test:** `python3 check.py 04 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

"Checked in this order" means the first failing check throws, and nothing after it runs. That's just three `if` statements, one after another.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`Number.isInteger(age)` handles the whole-number part. For the email, `email.split('@')` must give exactly two parts, and both must be non-empty.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`tryCreate`: `try { return createAccount(name, age, email); } catch (e) { return (e as Error).message; }`.

</details>

---

## q2 · From exceptions to status codes

**code** · ★★ · ~15 min · the route-wrapper pattern

Write in `q2_errors.ts`:

- **`class HttpError extends Error`**, with a `status: number` property, constructed as `new HttpError(status, message)`.
- **`handle(fn)`** runs `fn()` and returns a result object:
  - it returned normally → `{ status: 200, body: <what it returned> }`
  - it threw an `HttpError` → `{ status: err.status, body: { error: err.message } }`
  - it threw anything else → `{ status: 500, body: { error: 'Internal server error' } }`
- **`viewProfile(users, token, userId)`**, where `users` maps a token to `{ userId, name, admin }`:
  1. the token isn't in `users` → throw `HttpError(401, 'Invalid token')`
  2. the requester isn't an admin **and** isn't asking for their own profile → `HttpError(403, 'Not allowed')`
  3. no user has that `userId` → `HttpError(400, 'No such user')`
  4. otherwise return `{ userId, name }` of the requested user.

**Edit:** `q2_errors.ts` · **Autotests:** `autotests/q2.test.ts`

**Test:** `python3 check.py 04 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

`handle` needs to tell an `HttpError` apart from any other error. Which operator checks what class an object was made from?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`catch (e) { if (e instanceof HttpError) { ... } return { status: 500, ... }; }`. In the class, call `super(message)` first, then set `this.status = status`.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`viewProfile`: `const me = users[token]; if (me === undefined) throw ...401...; if (!me.admin && me.userId !== userId) throw ...403...; const target = Object.values(users).find((u) => u.userId === userId); if (!target) throw ...400...; return { userId: target.userId, name: target.name };`

</details>

---

## q3 · EAFP with files

**code** · ★★ · ~15 min · `try/catch`, `fs`, JSON

`Settings` is `{ theme: 'light' | 'dark'; fontSize: number }` and `DEFAULTS` (given) is `{ theme: 'light', fontSize: 14 }`.
Write in `q3_settings.ts`:

- **`safeParse(text, fallback)`**: `JSON.parse(text)`, or `fallback` if parsing throws.
- **`loadSettings(path)`**: read the file and return the settings, **never throwing**:
  - file missing, unreadable, or not valid JSON → a **copy** of `DEFAULTS`
  - otherwise use the file's `theme` if it's `'light'` or `'dark'` (else the default), and its `fontSize` if
    it's a number from **8 to 72** inclusive (else the default). Ignore any other keys.
- **`saveSettings(path, settings)`**: write them as JSON.

**Edit:** `q3_settings.ts` · **Autotests:** `autotests/q3.test.ts` (they use temporary files)

**Restrictions:** use `try/catch` (EAFP) for the missing-file case, not `fs.existsSync`.

**Test:** `python3 check.py 04 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

Two different things can go wrong when loading (the file isn't there; the text isn't JSON), and both lead to the same result. One `try` can cover both.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`try { raw = JSON.parse(fs.readFileSync(path, 'utf8')); } catch { return { ...DEFAULTS }; }`. Then build the result field by field, checking each one's type and range.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`JSON.parse('null')` and `JSON.parse('[1]')` succeed, so check the parsed value is an object before reading `.theme` from it: `typeof raw === 'object' && raw !== null`.

</details>
