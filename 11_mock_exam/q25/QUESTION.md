# Q25 · Parking HTTP coverage (10 marks)

`q25/parking.ts` and `q25/server.ts` are given and correct:

| Route | Input | Response |
|---|---|---|
| `GET /rates` | — | `{ car: 4, motorbike: 2 }` (dollars per started hour) |
| `POST /fee` | body `{ minutes, vehicle, weekend }` | `{ fee }` from `parkingFee(...)` |

`POST /fee` returns **400** if `minutes` isn't a number ≥ 0, `vehicle` isn't `'car'` or `'motorbike'`, or
`weekend` isn't a boolean.

In `q25/server.test.ts`, write **HTTP** tests that achieve **100% statement coverage** of both `server.ts` and
`parking.ts`, measured on the running server (the checker runs it under c8, like `npm run start-coverage`).

**Test:** `python3 check.py 11 q25`
