# COMP1531 exam practice

**44 practice sets** across the topics of your COMP1531 vault, in the same shape as the 26T3 practice exam: 24
programming problems in TypeScript (functions, an Express server from a swagger file, tests that must reach a
coverage target or catch buggy versions), 5 auto-checked theory sets (48 multiple-choice questions plus 20 quick
numbers), 8 short-answer questions the tutor agent marks against a rubric, and a full 25-question mock exam.
Every coding problem has starter files, autotests and three clues folded away. `AGENT_README.md` sets up an AI
tutor to work through them with you without handing over answers.

```bash
cd ~/Desktop/Uni/COMP1531/practice
npm install                   # once (if it errors about peer deps: npm install --legacy-peer-deps)
python3 check.py              # list every topic and problem
python3 check.py 06 q2        # check one problem (like the exam's autotests)
python3 check.py 06           # a whole topic
python3 check.py all          # everything, with a summary table
```

For each problem, open the topic's `README.md`, edit the file(s) listed under **Edit:**, and run the check.

---

## Plan to Friday

The exam is **Friday 4 December**. ★ marks the problems closest to real exam questions: if you're short on
time, do those first.

| Exam slot (practice exam) | Practise in |
|---|---|
| Q1–15 multiple choice (30%) | ★ **09** q1–q4, then the mock's `mcq.md` |
| Q16–20 short answers, incl. design (20%) | ★ **10** q1, q2, q5, q7 · 09 q5 for the numbers (CC, coverage, status codes) |
| Q21 assorted JavaScript | ★ **01** q1–q3, 02 q1 |
| Q22–23 implementation | 01 q4, 03, ★ **04** q1–q2, 08 |
| Q24 backend + server from a swagger file | 06 q1, ★ **06 q2**, 06 q3 |
| Q25 coverage: unit tests, then HTTP tests | ★ **05 q1**, ★ **07 q1**, then 05 q2–q3 and 07 q2 for real testing skill |

1. **Tuesday evening (light, after COMP1521):** `npm install`, then **01** q1–q3 and **09** q1–q2. Short,
   satisfying, and they warm up the syntax.
2. **Wednesday:** a light day. If you do anything, make it **09** q3–q4 (20 minutes) and start the theory side
   of your A4 sheet.
3. **Thursday (the main day):**
   - Morning, practical: ★ **06 q2**, **05 q1**, **07 q1**, **04 q2**, then 06 q3 if it's going well.
   - Afternoon, theory: **09 q5**, then **10** q1, q2, q5, q7 with the tutor marking them.
   - Evening: the **mock exam** (`MOCK_EXAM.md`), or half of it if you're tired (MCQ + Q16–20 + Q23 + Q25, about
     1 h 45 min), then finish the A4 sheet from what you got wrong.
4. **Friday morning:** reread your A4 sheet and the session log in `PROGRESS.md`. No new problems.

## How each problem works

- **The topic README** has the task, examples, restrictions, and **three clues** that get more specific: *a
  nudge → the approach → nearly there*. Each one is folded (`<details>`), so open one, try again, and only then
  open the next. Each README also links the matching vault notes (`obsidian://` links open the note).
- **Files:** edit only the files listed under *Edit:*. *Given* files are like the exam's provided code.
- **`check.py`** does what the exam's `npm run tsc`, `npm run lint` and `npm run test` do, in one go: it
  type-checks your file (strict TypeScript), lints it (advisory only: no marks for style, like the exam), and
  runs the autotests, showing which tests failed and why. Server problems are started on a free port and tested
  over HTTP; 06 q4 restarts your server between test phases to check persistence.
- **Writing tests (05, 07):** your test file is checked three ways: it must **pass** on the correct code, reach
  a **coverage** target (vitest/v8 for unit tests; c8 on the running server for HTTP tests, like `npm run
  start-coverage`; when you're short it lists the lines that never ran), and/or **catch buggy versions**: the checker swaps in subtly broken code and your tests have
  to fail on each one. It names the area of each bug you missed, never the bug itself.
- **Theory sets (09, mock MCQ):** answer in the file, run the check. It says which answers are wrong **without
  revealing the right ones**, because it only stores hashes of them.
- **Short answers (10, mock Q16–20):** can't be auto-marked. Ask the tutor agent: *"mark 10 q3"*.
- **Videos:** each topic README has a 🎥 table of short YouTube videos (4–15 min) and says which question each
  one helps with. They're the same ones as your vault's *Video Guide*; if you're short on time, start with the six
  at the top of that note (cyclomatic complexity, coverage, FR vs NFR, delivery vs deployment, password storage,
  coupling and cohesion).

## Working with the tutor agent

Open Claude Code (or another coding agent) in this folder. `CLAUDE.md` / `AGENTS.md` point it at
`AGENT_README.md`, which tells it how to tutor you. Then just talk to it:

- *"let's do 06 q2"* · *"I'm stuck on 05 q2, here's what I've tried"* · *"why is req.params.id a string?"*
- *"mark 10 q1"* · *"mark all my short answers"* · *"quiz me on 401 vs 403"*
- *"exam mode: mock exam"* means no hints, it keeps time and marks at the end · *"review my mock"*
- *"show me the solution"*: it'll only do that once you've had a real go, and it'll still walk you through it

It answers concept questions directly, gives problem hints one step at a time, gets you to run the checker
rather than guessing, and records what you did in `PROGRESS.md`. **Integrity:** the exam and the labs don't
allow AI. The agent is set up to help **only** with this practice folder, the official practice exam (as
practice) and general concepts, and it won't look at or help with your labs or the group project.

## Topics

| Topic | Problems |
|---|---|
| [01 JavaScript Basics](01_js_basics/README.md) | 4: strings, character frequency, arrays with `Set` and sort, grouping objects |
| [02 Functions](02_functions/README.md) | 3: map/filter/reduce with no loops, build them yourself, closures and factories |
| [03 TypeScript](03_typescript/README.md) | 3: add the types, fix real bugs tsc finds, unions and narrowing |
| [04 Exceptions](04_exceptions/README.md) | 3: validate-then-throw, `HttpError` → status codes, EAFP with files |
| [05 Writing Unit Tests](05_unit_testing/README.md) | 3: 100% coverage (exam Q25a), catch 7 buggy versions ×2 |
| [06 Express Servers](06_express_servers/README.md) | 4: params/query/body, **a swagger API (exam Q24)**, auth with salted hashes, persistence |
| [07 Writing HTTP Tests](07_http_testing/README.md) | 2: 100% server coverage (exam Q25b), catch 7 buggy servers |
| [08 Auth and Security](08_auth_security/README.md) | 2: salted password storage, signed tokens and 401 vs 403 |
| [09 Theory Drills](09_theory_drills/README.md) | 5: 48 exam-style MCQs in four sets, 20 quick numbers and classifications |
| [10 Short Answers](10_short_answers/README.md) | 8: design, requirements, INVEST, V&V, CI/CD, types vs tests, state machines, process |
| [11 Mock Exam](11_mock_exam/README.md) | the full 25-question, 100-mark mock: see `MOCK_EXAM.md` |

Vault folders without their own topic here (01 process, 05 git, 12–16 requirements to agile) are covered by the
theory drills and short answers.

## The exam, in short

**Friday 4 December, 3 hours + 10 minutes' reading**, in person on CSE lab machines. About **50% theory**
(multiple choice, short answers, an open-ended design question) and **50% practical** (TypeScript with starter
code and autotests). Any topic except the guest lectures. **40% hurdle** on the exam. You can bring **one
handwritten double-sided A4 page**. No internet and no AI; the lecture slides, tutorial and lab solutions, MDN,
the TypeScript cheatsheets, the Vitest and Express docs are provided in Firefox. Details are in
[`EXAM_CONDITIONS.md`](EXAM_CONDITIONS.md).

## Folder layout

```
practice/
├── README.md             this file
├── EXAM_CONDITIONS.md    the exam format, environment and marking rules
├── MOCK_EXAM.md          how to sit and mark the mock (topic 11)
├── PROGRESS.md           your tracker (the agent keeps it up to date)
├── AGENT_README.md       how the tutor agent should work with you
├── CLAUDE.md, AGENTS.md  point agents at AGENT_README.md
├── check.py              the autotester
├── package.json …        the course's toolchain: TypeScript, vitest, eslint, express 5, sync-request-curl, c8
├── 01_js_basics/ … 11_mock_exam/
│   ├── README.md         problems + clues
│   ├── tests.json        what the checker runs (theory answers stored as salted hashes)
│   ├── autotests/        the autotests for code problems
│   └── q1_… q4_…         starter and given files
└── .agent/               reference solutions, rubrics and buggy versions, for the agent (hidden folder)
```

**Needs:** Node 20.19 or later (22 is ideal), `npm`, `python3`, and `curl` (sync-request-curl uses it). The same versions the
course uses, so `npm run tsc`, `npm run lint` and `npm test` work here too.
