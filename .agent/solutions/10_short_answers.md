# 10 · Short answers: rubrics (for the tutor agent)

**How to mark:** read his answer, then mark each point below as met / not met. Be fair but exam-strict: a point
counts if the idea is clearly there in his words, not if it's merely implied. Reply with the mark, one line per
mark point (✓/✗ + why), and for each ✗ the **phrase** that would have earned it. Record it in `PROGRESS.md`.
Only show the full model answer after marking (that's fine here: marking is the attempt).

The practice exam says a few key phrases or dot points is enough. **Don't reward length.**

## q1 · Design principles (4)
- **a) (2)** Any two, with evidence: **DRY** (the GST multiplier `1.1` is repeated in three functions → change it in
  one place and the others go stale); **YAGNI** / over-engineering (`convertToYen` with rounding modes for a market
  they don't have); also accept *magic number* as part of the DRY point. 1 per principle **with** evidence.
- **b) (2)** One `GST = 0.1` (or `withGst(price)`) used by all three (1); `convertToYen` deleted (1). Code or clear
  description both fine.
- *Model:* `const GST_RATE = 1.1; export const withGst = (p: number) => p * GST_RATE;` then each function calls
  `withGst`; remove `convertToYen` until it's needed.

## q2 · A requirement statement (4)
- **a) (1)** Non-functional: it constrains **how well** (performance), not **what** the system does.
- **b) (2)** It's measurable/testable (a number: 2 s, 500 posts) (1); it states the conditions (thread size, "standard
  home connection") so it's unambiguous, and "fast" isn't (1). Accept: specific, verifiable, has a fit criterion.
- **c) (1)** A load/performance test: create a 500-post thread, load it N times under the stated network conditions,
  assert every (or the 95th-percentile) load is < 2 s.
- *Note:* if he says "standard home connection" is itself vague, give credit for spotting it (bonus remark, not extra marks).

## q3 · INVEST (4)
- **a) (3)**, 1 each: story 1 is a technical/implementation choice, not **Valuable** to a user (and "modern" isn't
  testable); story 2 isn't **Small** (an epic: "everything") and not **Estimable**; story 3 isn't **Testable**
  ("good" has no acceptance criteria). Accept a different but defensible letter if the reason is right.
- **b) (1)** Proper template (As a… I want… so that…) with a concrete, testable want. E.g. *As a tutor, I want to
  see each student's submission and the autotest result on one page, so that I can mark it without switching tabs.*

## q4 · Coverage vs validation (3)
- **a) (2)** Coverage + passing tests are **verification** (built it right: the code matches the spec/tests) (1);
  users' complaint is a **validation** failure (built the wrong thing: the spec/tests don't reflect what users
  need), and coverage only measures which code ran, not whether the right behaviour was specified (1).
- **b) (1)** Any: user acceptance testing; involving users in requirements elicitation (interviews, prototypes);
  reviewing user stories/acceptance criteria with the client; frequent demos (agile).

## q5 · Fix a process with CI/CD (4)
- **a) (2)** Any two: no automated tests on push → broken master; pushing straight to master (no branches/MRs/review);
  manual deploy from a laptop → unrepeatable, environment differs ("works on my machine"), missing files/deps.
- **b) (2)** CI: branches + merge requests, pipeline runs lint + tests on every push, merge only when green (1);
  automated deploy of the pipeline's build, with a clear choice: **continuous delivery** (a human approves the
  release; good for a small team still stabilising) or **continuous deployment** (every green build goes live;
  needs strong tests), justified (1).

## q6 · TypeScript vs tests (3)
- Claim is wrong/overstated (1). TS **does** catch: wrong types/arguments, misspelt properties, missing null checks,
  calling something that isn't a function (1, any one). TS **can't** catch: logic errors (wrong formula, wrong
  condition/boundary), wrong behaviour vs spec, runtime data from users/APIs (types are erased), performance (1, any one).
  Bonus phrase: static vs dynamic verification complement each other.

## q7 · Library book state machine (4)
- **a) (3)** Start state marked (Available) (1); at least 6 sensible transitions with events (1); covers the
  tricky ones: OnLoan → Overdue (due date passes), Overdue → Lost (library marks lost), returned with waiting list →
  Reserved, Reserved → Available (3 days uncollected) / Reserved → OnLoan (collected) (1).
- *Model table:* Available –borrow→ OnLoan · OnLoan –return [no reservation]→ Available · OnLoan –return
  [reservation]→ Reserved · OnLoan –due date passes→ Overdue · Overdue –return→ Available/Reserved · Overdue
  –mark lost→ Lost · Reserved –member collects→ OnLoan · Reserved –3 days pass→ Available.
- **b) (1)** Behavioural: it models how the system changes over time in response to events (structural models,
  like class/ER diagrams, show what exists and how it's related).

## q8 · Agile or Waterfall (4)
- **Project A (2):** Waterfall (1): requirements fixed by a regulator, documentation/sign-off between phases,
  safety-critical so up-front verification is valued (1, any one tied to the scenario).
- **Project B (2):** Agile (1): requirements unknown/changing, need early user feedback, small increments/MVP,
  respond to change (1, tied to the scenario).
- Accept a hybrid answer only if it still picks a primary model and justifies it.
