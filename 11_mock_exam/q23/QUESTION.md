# Q23 · Events API (10 marks)

Implement the API described in `q23/swagger.yaml`.

**a) Backend** in `q23/events.ts` (4 marks). Throw the given `HttpError` with the status in brackets:

| Function | Returns | Throws (in this order) |
|---|---|---|
| `clear()` | `{}` | — |
| `eventCreate(title, seats)` | `{ eventId }` (ids start at 1) | `'Invalid title'` (400): blank or not a string · `'Invalid seats'` (400): not an integer from 1 to 1000 |
| `eventList()` | `{ events: [{ eventId, title, seatsLeft }] }` in creation order | — |
| `ticketsBuy(eventId, name, count)` | `{ ticketIds }`: `count` new ticket ids. Ticket ids are shared by all events, start at 1 and go up by 1. | `'No such event'` (404) · `'Invalid name'` (400) · `'Invalid count'` (400): not an integer from 1 to 10 · `'Not enough seats'` (400) |
| `eventView(eventId)` | `{ eventId, title, seatsLeft, attendees }`: each buyer's name **once**, sorted A → Z | `'No such event'` (404) |

Titles are stored trimmed.

**b) Server** in `q23/server.ts` (6 marks). `DELETE /clear` is done for you:

| Route | Calls |
|---|---|
| `POST /events` body `{ title, seats }` | `eventCreate` |
| `GET /events` | `eventList` |
| `POST /events/:eventId/tickets` body `{ name, count }` | `ticketsBuy` |
| `GET /events/:eventId` | `eventView` |

Errors respond with the `HttpError`'s status and `{ error: message }`.

**Test:** `python3 check.py 11 q23`
