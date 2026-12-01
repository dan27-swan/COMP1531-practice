# 06 · Express servers: tutor notes

Reference solutions: `.agent/ref/06_express_servers/`. Express **5** (see AGENT_README section 8).

## q1 · params, query and body
- **Key idea:** `req.params` (path), `req.query` (after `?`), `req.body` (JSON, needs `express.json()`); params and
  query are **strings**.
- **Common mistakes:** `res.status(400).json(...)` without `return` (then "headers already sent"); `Number('')` is
  0, so `/square/` … (Express won't match an empty param anyway); `shout === true` (it's the string `'true'`);
  `numbers.every(Number.isFinite)` vs `typeof x === 'number'` (both fine).
- **Hints:** r2 "what's the type of `req.query.shout`?" · r3 a three-line route that echoes `req.params` · r4 point at the missing return.
- **Edge case after:** `GET /square/1e3` → `{ result: 1000000 }`. Is that what he expected?

## q2 · Gym classes API from swagger (practice exam Q24 shape)
- **Key idea:** backend first, unit-tested; then each route is "inputs from the right place → call → catch
  `HttpError` → status + `{ error }`". A `findClass` helper gives the 404-first ordering for free.
- **Common mistakes:** duplicate check not normalising both sides (`trim().toLowerCase()`); capacity `0`/`51`/`2.5`
  accepted; `spotsLeft` not decreasing; cancel route reading `member` from the body (it's **query**);
  `classId` left as a string (`'1' !== 1` in `find`); `classRemove` not removing bookings' effect (fine: the class is gone).
- **Hints:** r2 "which part of the request does the swagger say `member` is in, for DELETE?" · r3 show the
  `handle(res, fn)` helper idea on one route · r4 name the route/check.
- **Edge case after:** `POST /classes/abc/bookings` → `Number('abc')` is `NaN` → 404. Is that the right code per
  the swagger? (Yes, "no such class".)

## q3 · Notes API with auth (401 → 400 → 403 in this spec)
- **Key idea:** `sessions: token → userId`; `userIdFromToken` throws 401 and runs first; salted SHA-256; same
  login error for unknown email and wrong password.
- **Common mistakes:** storing the plain password (the test reads `debugUser` and checks the hash/salt); one
  global salt; logout deleting **all** of the user's sessions; `noteList` returning everyone's notes; checking
  ownership before existence (crashes on `undefined.ownerId`); header read as `req.headers.token` (fine) vs
  `req.body.token` (wrong).
- **Hints:** r2 "two users with password `abc123`: are their stored hashes equal?" · r3 sketch the three lookup
  maps · r4 name the function.
- **Edge case after:** why is "Invalid email or password" one message? (user enumeration.) Where should the
  salt live? (next to the hash; it isn't secret.)

## q4 · Make it persist
- **Key idea:** `data = { todos, nextId }` loaded once at start, saved after every mutation.
- **Common mistakes:** not persisting `nextId` (ids restart at 1 after a restart → duplicates); saving before the
  change; `/clear` not saving; reading the file on every request but writing a different object.
- **Hints:** r2 "after a restart, what's `nextId`?" · r3 show load/save as two 3-line functions · r4 name the route.
- **Edge case after:** what if the server crashes half-way through `writeFileSync`? (corrupt JSON; real systems
  write to a temp file then rename, or use a database). One sentence only.
