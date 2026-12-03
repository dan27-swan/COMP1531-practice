# 07 · Writing HTTP Tests

Now you're on the other side: the server is given and correct, and **you write the HTTP tests** with
`sync-request-curl`. This is the practice exam's **Q25b**: *"write HTTP tests for the route to achieve 100%
statement coverage"*. The checker starts the server under **c8** (exactly like `npm run start-coverage`), runs
your tests against it, stops it, and reads the coverage report. q2 also swaps in buggy servers that your tests
have to catch.

Your test file must read the server's address from `process.env.SERVER_URL` (the starter does this already),
because the checker picks a free port. To run your tests by hand: start the server in one terminal
(`PORT=3000 npx tsx 07_http_testing/q1_server.ts`), then `npx vitest run 07_http_testing/q1_server.test.ts`.

**Your vault notes for this topic:** [Testing HTTP Servers](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/Testing%20HTTP%20Servers) · [Code Coverage](obsidian://open?vault=COMP1531%20Vault&file=06%20Testing%20and%20Verification/Code%20Coverage) · [HTTP Status Codes](obsidian://open?vault=COMP1531%20Vault&file=09%20HTTP%20Servers%20and%20APIs/HTTP%20Status%20Codes) · [HTTP Reference](obsidian://open?vault=COMP1531%20Vault&file=_Reference/HTTP%20Reference)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

| Video | Channel | Length | Helps with |
|---|---|---|---|
| [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) | QA Stickman | 4 min | q1: statement vs branch coverage |
| [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) | Web Dev Simplified | 10 min | q2: the status code of every error you test |

| # | Problem | Type | Difficulty | Time | Exam link |
|---|---|---|---|---|---|
| q1 | [Theme park: 100% server coverage](#q1--theme-park-100-server-coverage) | write HTTP tests | ★★ | ~20 min | **practice exam Q25b** |
| q2 | [Shop API: catch the buggy servers](#q2--shop-api-catch-the-buggy-servers) | write HTTP tests | ★★★ | ~30 min | HTTP testing from a spec |

---

## q1 · Theme park: 100% server coverage

**write HTTP tests** · ★★ · ~20 min · like **practice exam Q25b**

`q1_rides.ts` decides whether a rider can go on a ride, and `q1_server.ts` exposes it (both given, both correct):

| Route | Input | Response |
|---|---|---|
| `GET /rides` | — | `{ rides: ['coaster', 'carousel', 'dropTower'] }` |
| `POST /rides/:ride/check` | body `{ age, heightCm, withAdult }` | `{ decision }`: one of `'allowed'`, `'with adult only'`, `'too short'`, `'unknown ride'` |

`POST /rides/:ride/check` returns **400** `{ error }` if `age` or `heightCm` isn't a positive number, or
`withAdult` isn't a boolean. The rules are in `q1_rides.ts`; read them, then write tests.

Write HTTP tests in `q1_server.test.ts` that reach **100% statement coverage** of both `q1_server.ts` and
`q1_rides.ts`.

**Edit:** `q1_server.test.ts` · **Given (don't change):** `q1_server.ts`, `q1_rides.ts`

**Restrictions:** your tests must go **through the server** (HTTP). Importing `q1_rides.ts` directly doesn't
count, because the coverage is measured on the running server.

**Test:** `python3 check.py 07 q1`

<details><summary>🔎 Clue 1 — a nudge</summary>

Each `return` in `rideDecision` is a statement only one kind of rider reaches. Each `res.status(400)` in the server is another.

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

Make a table: for each ride, which rider reaches each `return`? Then add one request per 400 check in the server (bad age, bad height, non-boolean `withAdult`), plus `GET /rides`. A small `check(ride, body)` helper keeps each test to one line.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

`request('POST', `${URL}/rides/coaster/check`, { json: { age: 10, heightCm: 130, withAdult: false } })` reaches *with adult only*. Don't forget a ride name that isn't in the list (`unknown ride`), and that the server's 400 checks happen **before** `rideDecision` is called.

</details>

---

## q2 · Shop API: catch the buggy servers

**write HTTP tests** · ★★★ · ~30 min · HTTP testing from a spec

The shop server (`q2_server.ts` + `q2_shop.ts`, given and correct) implements this spec. Every error body is `{ error: <string> }`.

| Route | Input | Success | Errors |
|---|---|---|---|
| `DELETE /clear` | — | `{}` (also resets ids to 1 and empties the cart) | — |
| `POST /products` | body `{ name, price }` | `{ productId }` | 400 if `name` is blank or not a string, or `price` isn't a number **greater than 0** |
| `GET /products` | optional query `maxPrice` | `{ products: [{ productId, name, price }] }`, **sorted by price, cheapest first** (ties by productId); only products with `price <= maxPrice` when it's given | 400 if `maxPrice` is given but isn't a number |
| `POST /cart` | body `{ productId, quantity }` | `{}`. Adding a product that's already in the cart **adds to** its quantity. | 404 if no such product · 400 if `quantity` isn't an integer ≥ 1 |
| `GET /cart` | — | `{ items: [{ productId, quantity }], total }` in the order first added; `total` = Σ price × quantity, rounded to 2 decimal places | — |

Write HTTP tests in `q2_server.test.ts` that pass on the real server and catch **7 buggy servers**.

**Edit:** `q2_server.test.ts` · **Given (don't change):** `q2_server.ts`, `q2_shop.ts`

**Test:** `python3 check.py 07 q2`

<details><summary>🔎 Clue 1 — a nudge</summary>

Every word in the spec table is something a bug could get wrong: "greater than 0", "cheapest first", "<=", "adds to", "price × quantity", "resets", "404".

</details>

<details><summary>🔎 Clue 2 — the approach</summary>

`beforeEach` → `DELETE /clear`. Test each boundary (price `0` vs `0.01`, a product priced exactly `maxPrice`), insert products **out of price order** so sorting is visible, add the same product to the cart twice, use quantities > 1 when checking `total`, and check the **status code** of every error, not just that it failed.

</details>

<details><summary>🔎 Clue 3 — nearly there</summary>

A bug in `/clear` only shows up if something exists **before** the clear: add a product and a cart item, clear, then check the cart is empty **and** that the next product gets `productId: 1`. Compare whole bodies with `toStrictEqual`, so ordering and extra fields are checked too.

</details>
