# 08 · Auth and security: tutor notes

Reference solutions: `.agent/ref/08_auth_security/`.

## q1 · Salted password storage
- **Key idea:** `hash = sha256(salt + password)`, random salt per user, stored beside the hash; login re-hashes
  with the stored salt.
- **Common mistakes:** `Math.random()` for the salt (works for the tests; mention `crypto.randomBytes` is the
  right tool); hashing `password + salt` in one place and `salt + password` in the other; overwriting an existing
  user instead of throwing.
- **Hints:** r2 "why do two users with the same password need different hashes?" · r3 show `createHash` on `'abc'`
  · r4 point at the concatenation.
- **Theory link:** hashing (one-way, deterministic) vs encryption (reversible with a key) vs encoding (no secret);
  salts defeat rainbow tables. SHA-256 is fast, so real systems use bcrypt/argon2; good one-liner for a short answer.

## q2 · Signed tokens and permissions
- **Key idea:** a signature is recomputed and compared; base64 is **encoding**, not encryption (the payload is
  readable); 401 = who are you? 403 = I know you, and no.
- **Common mistakes:** checking expiry before the signature; `now >= exp` vs `now > exp` (spec: expired if
  `now > exp`); not catching a bad base64/JSON (`Invalid token`); `authorise` returning 403 for an invalid token.
- **Hints:** r2 "if an attacker edits `exp` in the data, what happens to your check order?" · r3 decode a token by
  hand with `Buffer.from(t, 'base64').toString()` · r4 name the check.
- **Edge case after:** comparing signatures with `===` leaks timing; `crypto.timingSafeEqual` exists. One line, only
  if he's curious.
