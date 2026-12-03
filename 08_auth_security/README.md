# 08 · Auth and Security

Pure functions, no server, so you can focus on the ideas the theory questions ask about: why passwords are
**hashed** and **salted**, how a **signed token** makes tampering detectable, and the difference between **401**
(who are you?) and **403** (you can't do that). Node's built-in `crypto` module is all you need.

**Your vault notes for this topic:** [Password Hashing and Salting](obsidian://open?vault=COMP1531%20Vault&file=11%20Auth%20and%20Security/Password%20Hashing%20and%20Salting) · [Encryption vs Hashing](obsidian://open?vault=COMP1531%20Vault&file=11%20Auth%20and%20Security/Encryption%20vs%20Hashing) · [Tokens and Sessions](obsidian://open?vault=COMP1531%20Vault&file=11%20Auth%20and%20Security/Tokens%20and%20Sessions) · [Authentication vs Authorisation](obsidian://open?vault=COMP1531%20Vault&file=11%20Auth%20and%20Security/Authentication%20vs%20Authorisation)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [Password Storage Tier List](https://www.youtube.com/watch?v=qgpsIBLvrGY) | Studying With Alex | 10 min | q1: plaintext → encryption → hashing → salting → bcrypt |
| [Authorization vs Authentication – What's the Difference?](https://www.youtube.com/watch?v=85BBfKo6bdo) | Roberts Dev Talk | 6 min | q2: who are you (401) vs are you allowed (403) |
| [What Is JWT and Why Should You Use JWT](https://www.youtube.com/watch?v=7Q17ubqLfaM) | Web Dev Simplified | 15 min | q2: sessions vs tokens, and how a signature stops tampering |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Salted password storage](#q1--salted-password-storage) | code | ★★ | ~15 min | hashing MCQs, 06 q3 |
| q2 | [Signed tokens and permissions](#q2--signed-tokens-and-permissions) | code | ★★★ | ~25 min | tokens, 401 vs 403 |

---

## q1 · Salted password storage

**code** · ★★ · ~15 min

Write in `q1_passwords.ts` (the in-memory store and `clear`/`storedRecord` are given):

- `sha256(text)`: the SHA-256 hex digest of `text` (64 hex characters).
- `register(email, password)`: store `{ salt, hash }` for the email, where `salt` is a fresh **random** value
  (at least 16 hex characters) and `hash` is `sha256(salt + password)`. Throw `Error('Email taken')` if the
  email is already registered.
- `login(email, password)`: `true` if the email exists and the password matches, otherwise `false`.

**Edit:** `q1_passwords.ts` · **Autotests:** `autotests/q1.test.ts`

**Examples:**

```ts
sha256('abc123')  // '6ca13d52ca70c883e0f0bb101e425a89e8624de51db2d2392593af6a84118090'
register('a@b.com', 'hunter22');
storedRecord('a@b.com')  // { salt: '9f1c...', hash: '3b0e...' }  (never the password itself)
login('a@b.com', 'hunter22')  // true
```

**Test:** `python3 check.py 08 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

`import crypto from 'crypto';` is built into Node. You need one function to hash and one to make random bytes.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`crypto.createHash('sha256').update(text).digest('hex')`. Salt: `crypto.randomBytes(16).toString('hex')` (32 hex characters). Login re-hashes the attempt **with the stored salt** and compares.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`const rec = records[email]; return rec !== undefined && sha256(rec.salt + password) === rec.hash;`. Two users with the same password get different hashes because their salts differ, which is exactly what one of the tests checks.

</details>

---

## q2 · Signed tokens and permissions

**code** · ★★★ · ~25 min · tokens, tamper-proofing, 401 vs 403

A token carries `{ userId, role }` plus an expiry, and is signed so the client can't edit it. Write in `q2_tokens.ts`:

- **`signToken(payload, secret, now, ttlSeconds)`**: let `data = JSON.stringify({ ...payload, exp: now + ttlSeconds })`
  and `sig` = the **HMAC-SHA256** of `data` with `secret`, as hex. Return
  `Buffer.from(JSON.stringify({ data, sig })).toString('base64')`.
- **`verifyToken(token, secret, now)`**: decode it and return `{ userId, role }`. Throw `Error('Invalid token')` if
  it can't be decoded or parsed, or the signature doesn't match; throw `Error('Token expired')` if `now > exp`.
- **`authorise(token, secret, now, action, ownerId)`** returns a status code: **401** if the token is invalid or
  expired; for `'read'` → **200**; for `'delete'` → **200** if the user owns the resource (`userId === ownerId`)
  or is an `'admin'`, otherwise **403**.

`now` is in seconds and is passed in, so the tests can control time.

**Edit:** `q2_tokens.ts` · **Autotests:** `autotests/q2.test.ts`

**Test:** `python3 check.py 08 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

Verifying means doing the signing step again yourself and comparing. If anyone changed `data`, your signature won't match the one in the token.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`crypto.createHmac('sha256', secret).update(data).digest('hex')`. Decode with `JSON.parse(Buffer.from(token, 'base64').toString())`, inside a `try` that turns any failure into `Invalid token`. Check the signature **before** the expiry (an attacker could edit `exp` too).

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`authorise` wraps `verifyToken` in `try/catch`: any throw → `401`. Then `if (action === 'read') return 200; return user.userId === ownerId || user.role === 'admin' ? 200 : 403;`.

</details>
