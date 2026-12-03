# 06 · Express Servers

Half the programming marks on the practice exam came from **"implement the routes in the swagger
interface"** (Q24: a backend file worth 4 marks and a server-wrapping file worth 6). These problems practise
that split: write the backend functions, then wrap each one in a route that reads its input from the right
place and turns thrown errors into status codes.

The checker starts **your** server on a free port (it sets `process.env.PORT`), then runs HTTP tests against it.
To try your server by hand: `npx tsx 06_express_servers/q1_server.ts`, then use ARC, `curl`, or your browser for GETs.

**Your vault notes for this topic:** [Express Servers](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/Express%20Servers) · [Sending Data - params query body](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/Sending%20Data%20-%20params%20query%20body) · [HTTP Status Codes](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/HTTP%20Status%20Codes) · [Swagger and OpenAPI](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/Swagger%20and%20OpenAPI) · [Persistence](obsidian://open?vault=COMP1531%20Vault&file=10%20Persistence%20and%20Exceptions/Persistence) · [HTTP Reference](obsidian://open?vault=COMP1531%20Vault&file=_Reference/HTTP%20Reference)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [RESTful APIs in 100 Seconds // Build an API with Node.js Express](https://www.youtube.com/watch?v=-MTSQjw5DrM) | Fireship | 11 min | q1, q2: building an Express API from scratch |
| [What is a REST API?](https://www.youtube.com/watch?v=lsMQRaeKNDk) | IBM Technology | 9 min | q1, q2: resources, verbs, JSON and statelessness |
| [REST API and OpenAPI: It's Not an Either/Or Question](https://www.youtube.com/watch?v=pRS9LRBgjYg) | IBM Technology | 9 min | q2: what a swagger/OpenAPI file is and how to read one |
| [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) | Web Dev Simplified | 10 min | q2, q3: which status code when |
| [Authorization vs Authentication – What's the Difference?](https://www.youtube.com/watch?v=85BBfKo6bdo) | Roberts Dev Talk | 6 min | q3: authentication (401) vs authorisation (403) |
| [Password Storage Tier List](https://www.youtube.com/watch?v=qgpsIBLvrGY) | Studying With Alex | 10 min | q3: why you salt and hash |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [params, query and body](#q1--params-query-and-body) | server | ★ | ~15 min | warm-up for Q23–Q24 |
| q2 | [Gym classes API from a swagger file](#q2--gym-classes-api-from-a-swagger-file) | server | ★★ | ~35 min | **practice exam Q24** |
| q3 | [Notes API with authentication](#q3--notes-api-with-authentication) | server | ★★★ | ~45 min | auth + 401/403/400 ordering |
| q4 | [Make it persist](#q4--make-it-persist) | server | ★★ | ~20 min | persistence |

---

## q1 · params, query and body

**server** · ★ · ~15 min · warm-up

Implement four routes in `q1_server.ts`. Every error response is status **400** with a JSON body `{ error: <any string> }`.

| Route | Input | Success (200) | 400 when |
|---|---|---|---|
| `GET /echo` | query `message` | `{ message }` | `message` missing or empty |
| `GET /square/:n` | param `n` | `{ result: n * n }` | `n` isn't a number (`Number(n)` is `NaN`) |
| `POST /sum` | body `{ numbers }` | `{ sum }` (`[]` gives 0) | `numbers` isn't an array, or any element isn't a number |
| `GET /greet/:name` | param `name`, optional query `shout` | `{ greeting: 'Hello, <name>!' }`, fully upper-cased if `shout` is `'true'` | — |

**Edit:** `q1_server.ts` · **Autotests:** `autotests/q1_server.test.ts`

**Examples:**

```
GET  /echo?message=hi            → 200 { "message": "hi" }
GET  /echo                       → 400 { "error": "..." }
GET  /square/-3                  → 200 { "result": 9 }
POST /sum  { "numbers": [1, 2] } → 200 { "sum": 3 }
POST /sum  { "numbers": [1, "2"] } → 400
GET  /greet/rani?shout=true      → 200 { "greeting": "HELLO, RANI!" }
```

**Test:** `python3 check.py 06 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Which `req` property holds each kind of input? `/square/:n` and `?message=` are different places, and the body only exists because of `app.use(express.json())`.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`req.query.message`, `req.params.n`, `req.body.numbers`. Params and query values are **strings**: convert `n` with `Number(...)`. For errors, `res.status(400).json({ error: '...' })` and then `return` so you don't also send a success response.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

Under strict TypeScript, `req.query.message` isn't just `string`. Narrow it: `if (typeof message !== 'string' || message === '') { ...400... }`. For the array: `Array.isArray(numbers) && numbers.every((x) => typeof x === 'number')`.

</details>

---

## q2 · Gym classes API from a swagger file

**server** · ★★ · ~35 min · like **practice exam Q24** (backend 4 marks + server wrapping 6 marks)

A gym wants an API for its group classes. The full interface is in **`q2_swagger.yaml`** (open it in an online
swagger editor at home, or just read the YAML). The backend functions in `q2_gym.ts` throw an **`HttpError`**
(given) carrying the status code; the server catches it and responds with that status and `{ error: message }`.

**a) Backend** (`q2_gym.ts`):

| Function | Returns | Throws (check in this order) |
|---|---|---|
| `clear()` | `{}` | — |
| `classCreate(name, capacity)` | `{ classId }` (ids start at 1) | 400 `'Invalid name'` (not a string, or blank) · 400 `'Invalid capacity'` (not an integer 1–50) · 400 `'Class already exists'` (same name ignoring case and surrounding spaces) |
| `classList()` | `{ classes: [{ classId, name, spotsLeft }] }` in creation order | — |
| `classBook(classId, member)` | `{}` | 404 `'No such class'` · 400 `'Invalid member'` (not a string, or blank) · 400 `'Already booked'` · 400 `'Class is full'` |
| `classCancel(classId, member)` | `{}` | 404 `'No such class'` · 400 `'Not booked'` |
| `classRemove(classId)` | `{}` | 404 `'No such class'` |

Names are stored **trimmed**. Members are compared exactly as given.

**b) Server** (`q2_server.ts`), `DELETE /clear` is done for you:

| Route | Calls |
|---|---|
| `POST /classes` body `{ name, capacity }` | `classCreate` |
| `GET /classes` | `classList` |
| `POST /classes/:classId/bookings` body `{ member }` | `classBook` |
| `DELETE /classes/:classId/bookings?member=<name>` | `classCancel` |
| `DELETE /classes/:classId` | `classRemove` |

**Edit:** `q2_gym.ts`, `q2_server.ts` · **Given:** `q2_swagger.yaml`, the `HttpError` class
· **Autotests:** `autotests/q2_gym.test.ts` (backend), `autotests/q2_server.test.ts` (HTTP)

**Test:** `python3 check.py 06 q2`. Do the backend first: its tests run without a server.

<details><summary>🔎 Clue 1 — a nudge</summary>

Write a small `findClass(classId)` helper that throws the 404, and every function that needs a class calls it first. That gets the error order right for free.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Each route is the same five lines: read inputs → `try { res.json(backendFn(...)); } catch (e) { const err = e as HttpError; res.status(err.status).json({ error: err.message }); }`. `classId` comes from `req.params` as a string: `Number(req.params.classId)`. A non-number becomes `NaN`, which no class has, so it correctly gives 404.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

You'll write that try/catch five times, so make it one helper: `function handle(res: Response, fn: () => object) { try { res.json(fn()); } catch (e) { ... } }`, then `app.get('/classes', (req, res) => handle(res, () => classList()));`. For the cancel route the member is a **query** parameter: `req.query.member as string`.

</details>

---

## q3 · Notes API with authentication

**server** · ★★★ · ~45 min · auth, hashing and the 401 → 400 → 403 order

A tiny notes app. Users register and log in, and each request carries a **`token` header**.

**a) Backend** (`q3_notes.ts`):

| Function | Returns | Throws (in this order) |
|---|---|---|
| `clear()` | `{}` | — |
| `register(email, password)` | `{ token }` (a new session) | 400 `'Invalid email'` (must look like `x@y`) · 400 `'Password too short'` (< 6 characters) · 400 `'Email already registered'` (ignoring case) |
| `login(email, password)` | `{ token }` (a new session) | 400 `'Invalid email or password'` |
| `logout(token)` | `{}` | 401 `'Invalid token'` |
| `noteCreate(token, text)` | `{ noteId }` (ids start at 1) | 401 `'Invalid token'` · 400 `'Invalid text'` (not a string, or blank) |
| `noteList(token)` | `{ notes: [{ noteId, text }] }`, **only this user's**, in creation order | 401 `'Invalid token'` |
| `noteDelete(token, noteId)` | `{}` | 401 `'Invalid token'` · 400 `'No such note'` · 403 `'Not your note'` |

**Passwords must never be stored in plain text.** Store a **salted SHA-256 hash** (a random salt per user).
`debugUser(email)` is given and returns what you stored, so the autotests can check this. A user can have several
sessions at once (log in twice → two valid tokens), and logging out ends only that one.

**b) Server** (`q3_server.ts`):

| Route | Calls |
|---|---|
| `DELETE /clear` | `clear` (done for you) |
| `POST /auth/register` body `{ email, password }` | `register` |
| `POST /auth/login` body `{ email, password }` | `login` |
| `POST /auth/logout` header `token` | `logout` |
| `POST /notes` header `token`, body `{ text }` | `noteCreate` |
| `GET /notes` header `token` | `noteList` |
| `DELETE /notes/:noteId` header `token` | `noteDelete` |

**Edit:** `q3_notes.ts`, `q3_server.ts` · **Autotests:** `autotests/q3_notes.test.ts`, `autotests/q3_server.test.ts`

**Test:** `python3 check.py 06 q3`

<details><summary>🔎 Clue 1 — a nudge</summary>

Three lookups do all the work: user by email, user id by token, note by id. A `sessions` object mapping `token → userId` makes "is this token valid?" a one-liner.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Hash with `crypto.createHash('sha256').update(salt + password).digest('hex')`; the salt is `crypto.randomBytes(16).toString('hex')`, stored next to the hash. Tokens: `crypto.randomUUID()`. Write `userIdFromToken(token)` that throws the 401, and call it **first** in every protected function. Header: `req.header('token')` (it may be `undefined`).

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`noteDelete`: `const userId = userIdFromToken(token); const note = notes.find(...); if (!note) throw new HttpError(400, 'No such note'); if (note.ownerId !== userId) throw new HttpError(403, 'Not your note');`. Login compares `hash(user.salt + password) === user.passwordHash`, and gives the **same** error whether the email or the password is wrong (so attackers can't tell which emails exist).

</details>

---

## q4 · Make it persist

**server** · ★★ · ~20 min · persistence

`q4_server.ts` is a complete, working to-do API that keeps everything in memory. Restart it and every to-do is
gone. Make it **persist**: load the data from a JSON file when the server starts, and save it after every change.

- The file path is `DATA_FILE` (already defined: it's `process.env.DATA_FILE`, or `q4_data.json` by default).
- If the file doesn't exist yet, start empty.
- **Ids must keep counting up across restarts**: if ids 1 and 2 exist before a restart, the next to-do is 3.
- `DELETE /clear` must also persist (after a restart, it's still empty).

Don't change the routes' behaviour. The checker creates to-dos, **restarts your server**, and checks they're
still there, three times.

**Edit:** `q4_server.ts` · **Autotests:** `autotests/q4_a.test.ts` … `q4_d.test.ts` (one per restart)

**Test:** `python3 check.py 06 q4` (add `-v` to see "server restarted" between phases)

<details><summary>🔎 Clue 1 — a nudge</summary>

Everything that has to survive a restart is in one place already. What exactly is that, and does it include the counter for the next id?

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Put `todos` **and** `nextId` in one `data` object. `load()`: if `fs.existsSync(DATA_FILE)`, `data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))`. `save()`: `fs.writeFileSync(DATA_FILE, JSON.stringify(data))`. Call `load()` once before `app.listen`, and `save()` in every route that changes something.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

If the routes use `todos.push(...)`, make sure they push to `data.todos`, the object you save. Replacing the array with `data = { todos: [], nextId: 1 }` in `/clear` is fine, as long as you `save()` after it.

</details>
