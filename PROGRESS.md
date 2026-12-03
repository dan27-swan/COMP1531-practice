# Progress

The agent updates this after each problem, and you can too. Status: ⬜ not started · 🟨 in progress · ✅ passing · ⏭️ skipped.

**Clues** = how many README clues you opened (0–3). **Help** = the highest hint level the agent had to use (0 none … 6 full solution, see `AGENT_README.md`). Theory sets: put the score in Notes. Short answers: put the mark (and the redo mark).

## 01 · JavaScript Basics

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `01 q1` Assorted strings | code | ★ | ✅ |  | 2 | ~20m | regex [a-z0-9] is one char class ([a-z][0-9] is 2 chars); remember .toLowerCase() on both sides |
| `01 q2` Counting characters | code | ★★ | ✅ |  | 3 | ~25m | Object.keys reorders integer-like keys; loop for (const ch of s) for ties; watch missing () on methods |
| `01 q3` Assorted arrays | code | ★★ | ⬜ |  |  |  |  |
| `01 q4` Students as objects | code | ★★ | ⬜ |  |  |  |  |

## 02 · Functions, Callbacks and map/filter/reduce

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `02 q1` Orders without loops | code | ★ | ⬜ |  |  |  |  |
| `02 q2` Build map, filter and reduce yourself | code | ★★ | ⬜ |  |  |  |  |
| `02 q3` Function factories | code | ★★ | ⬜ |  |  |  |  |

## 03 · TypeScript

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `03 q1` Add the types | code | ★ | ⬜ |  |  |  |  |
| `03 q2` Every type error is a bug | code | ★★ | ⬜ |  |  |  |  |
| `03 q3` Unions, literals and narrowing | code | ★★ | ⬜ |  |  |  |  |

## 04 · Exceptions

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `04 q1` Validate, then throw | code | ★ | ⬜ |  |  |  |  |
| `04 q2` From exceptions to status codes | code | ★★ | ✅ |  | 2 | ~25m | Object.values(record).find(...) on Record<string, T>; return target.name not requester.name |
| `04 q3` EAFP with files | code | ★★ | ⬜ |  |  |  |  |

## 05 · Writing Unit Tests

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `05 q1` 100% coverage | write tests | ★ | ✅ |  | 1 | ~20m | one call per test(...); expect(() => fn()).toThrow(...) needs the arrow; test.each for cases |
| `05 q2` Catch the buggy password checkers | write tests | ★★ | ⬜ |  |  |  |  |
| `05 q3` Test a stateful module | write tests | ★★ | ⬜ |  |  |  |  |

## 06 · Express Servers

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `06 q1` params, query and body | server | ★ | ⬜ |  |  |  |  |
| `06 q2` Gym classes API from a swagger file | server | ★★ | ✅ |  | 2 | ~50m | findIndex returns -1 not undefined; nextId never goes backwards on remove; req.query not in route path |
| `06 q3` Notes API with authentication | server | ★★★ | ⬜ |  |  |  |  |
| `06 q4` Make it persist | server | ★★ | ⬜ |  |  |  |  |

## 07 · Writing HTTP Tests

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `07 q1` Theme park: 100% server coverage | HTTP tests | ★★ | ⬜ |  |  |  |  |
| `07 q2` Shop API: catch the buggy servers | HTTP tests | ★★★ | ⬜ |  |  |  |  |

## 08 · Auth and Security

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `08 q1` Salted password storage | code | ★★ | ⬜ |  |  |  |  |
| `08 q2` Signed tokens and permissions | code | ★★★ | ⬜ |  |  |  |  |

## 09 · Theory drills

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `09 q1` Process, git, npm and teamwork | theory set | ★★ | ⬜ |  |  |  |  |
| `09 q2` Testing, coverage and static verification | theory set | ★★ | ⬜ |  |  |  |  |
| `09 q3` Requirements, modelling and design | theory set | ★★ | ⬜ |  |  |  |  |
| `09 q4` HTTP, auth, persistence and errors | theory set | ★★ | ⬜ |  |  |  |  |
| `09 q5` Numbers, classifications and status codes | theory set | ★★ | ⬜ |  |  |  |  |

## 10 · Short answers

| Problem | Type | Difficulty | Status | Clues | Help | Time | Notes |
|---|---|---|---|---|---|---|---|
| `10 q1` Design principles: identify and refactor (4 marks) | short answer | ★★ | ⬜ |  |  |  |  |
| `10 q2` A requirement statement (4 marks) | short answer | ★ | ⬜ |  |  |  |  |
| `10 q3` Critique user stories with INVEST (4 marks) | short answer | ★★ | ⬜ |  |  |  |  |
| `10 q4` Coverage vs validation (3 marks) | short answer | ★★ | ⬜ |  |  |  |  |
| `10 q5` Fix a team's process with CI/CD (4 marks) | short answer | ★★ | ⬜ |  |  |  |  |
| `10 q6` "TypeScript means we don't need tests" (3 marks) | short answer | ★ | ⬜ |  |  |  |  |
| `10 q7` Model a library book's lifecycle (4 marks) | short answer | ★★ | ⬜ |  |  |  |  |
| `10 q8` Choose a process for two projects (4 marks) | short answer | ★★ | ⬜ |  |  |  |  |

## 11 · Mock exam

Sit it under exam conditions (`MOCK_EXAM.md`), then record the marks here.

| Part | Marks | Status | Mark | Notes |
|---|---|---|---|---|
| `11 mcq` Q1-15 multiple choice | 30 marks | ⬜ |  |  |
| `11 short` Q16-20 short answers | 20 marks | ⬜ |  |  |
| `11 q21` Q21 problem solving | 10 marks | ⬜ |  |  |
| `11 q22` Q22 marks file with exceptions | 10 marks | ⬜ |  |  |
| `11 q23` Q23 events API from swagger | 10 marks | ⬜ |  |  |
| `11 q24` Q24 loyalty points: 100% coverage | 10 marks | ⬜ |  |  |
| `11 q25` Q25 parking server: 100% HTTP coverage | 10 marks | ⬜ |  |  |

| Date | MCQ /30 | Short /20 | Q21 | Q22 | Q23 | Q24 | Q25 | Total /100 |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |

## Session log

| Date | What | Weak spots noticed | Next |
|---|---|---|---|
|  |  |  |  |
