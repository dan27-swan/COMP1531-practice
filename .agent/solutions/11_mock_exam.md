# 11 · Mock exam: tutor notes

Run it under `exam mode` (AGENT_README section 4). Marking scheme: `MOCK_EXAM.md`. MCQ answers: `_mock_mcq_key.md`
(the checker already marks them). Reference code: `.agent/ref/11_mock_exam/`.

## Q16 · Design principles (4)
- **a) (2)** **DRY** (1): the token/session/expiry check is copy-pasted into three routes; evidence: and it has
  **already drifted** (`3600 * 1000` vs `60 * 60 * 1000`; any future fix, say to the expiry, must be made three
  times and one will be missed) (1). Accept "magic number" as supporting detail.
- **b) (2)** One helper (`getUserIdFromToken(token)` that throws `HttpError(401)`, or Express middleware) used by
  all routes (1), with the expiry as a named constant (1).

## Q17 · Requirements (4)
- **a) (1)** Functional.
- **b) (3)** Two Given/When/Then criteria (1.5 each, round down at the end): (1) Given a booking for a class starting
  in 3 hours, When the member cancels, Then it's cancelled and the spot is freed. (2) Given a class starting in 1
  hour, When the member cancels, Then it's rejected with a message saying the 2-hour cut-off has passed. Credit
  for testing the boundary (exactly 2 hours: decide and state it).

## Q18 · Tooling (4)
- **a) (2)** Benefits (1): CI runs tests/lint on every push → broken merges caught before master; linting enforces a
  consistent style and catches some bugs (unused variables, `==`) early; less review effort. Drawbacks (1): setup
  time, slower merges while waiting for pipelines, false positives/arguing about rules.
- **b) (2)** A justified recommendation (1) tied to their situation (merges **often** break master: the cost of
  not having CI already exceeds the setup cost; start with a minimal pipeline) (1).

## Q19 · Modelling (3)
- **a) (2)** States + start (Placed) (1); transitions with events: Placed –pay→ Paid; Paid –ship→ Shipped; Shipped
  –deliver→ Delivered; Placed –cancel→ Cancelled; Paid –cancel→ Cancelled; **no** cancel from Shipped/Delivered (1).
  Delivered and Cancelled are final.
- **b) (1)** Behavioural (how it changes in response to events over time).

## Q20 · Cyclomatic complexity (5)
- **a) (2)** Decisions: `order.express`, `order.international` ×2, the `for` loop, `item.fragile` = 5 → **CC = 6** (1 for
  the count with the decisions listed, 1 for the answer). Accept 6 via `e − n + 2` with a valid graph.
- **b) (3)** Yes. The four-way if/else is really two independent choices, so build the label from parts:
  `let label = (order.express ? 'EXPRESS' : 'STANDARD') + (order.international ? '-INTL' : '');` then
  `if (order.items.some((i) => i.fragile)) { label += '-FRAGILE'; }`.
  1 for working code with the same behaviour; 1 for **why** it's simpler (no duplicated branches, no nesting, each
  decision appears once); 1 for the new CC with reasons: the two ternaries and the `if` still count as decisions, and
  `some` replaces the loop + `if`, so CC = 3 + 1 = **4**. Accept a consistent alternative count if he justifies it
  (e.g. if he counts the callback separately).

## Q21–Q25 (programming)
- **Q21:** `longestWord` must split on single spaces (multiple spaces give `''` words, which are fine); `rotateRight`
  needs `k % length` and a guard for `[]` (`% 0` is `NaN`); `pairsSum` counts **positions** (two loops `i < j`).
- **Q22:** order of checks; `'8.5'` and `''` must be `Bad mark` (regex `^\d+$`); average rounded to 1 dp with
  `Math.round(x * 10) / 10`; blank lines aren't invalid; `gradeCounts` must include zero keys.
- **Q23:** ticket ids are **global** across events; attendees unique + sorted; 404 before any 400 in `ticketsBuy`;
  titles trimmed; routes: `eventId` is `Number(req.params.eventId)`.
- **Q24:** 9 inputs reach every branch (see ref). One function call per test.
- **Q25:** 3 × 400s, ≤15 minutes, weekend cap, the $30 cap, `/rates`.
