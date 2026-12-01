# Mock exam: 25 questions, 100 marks, 3 hours

Topic **11** is a full mock in the **same shape as the 26T3 practice exam**: Q1–15 multiple choice, Q16–20
short-answer theory, Q21–25 programming. None of it copies the practice exam, so you can still use that as a
second mock. **Leave it until you've done the topic drills**, so it's a real test.

**Rules:** set a 3-hour timer (plus 10 minutes' reading, where you only read). Close the vault, every chat and
every browser tab except the kinds of docs the exam gives you (MDN, the TypeScript cheatsheets, the Vitest and
Express docs). You may run `python3 check.py 11 <q>` for Q21–25, since that's the exam's autotests. For the MCQ,
check **only at the end** (the real exam won't tell you). Don't open any README clues.

| Q | Where | Marks | Suggested time |
|---|---|---|---|
| 1–15 | `11_mock_exam/mcq.md` | 30 (2 each) | 25 min |
| 16–20 | `11_mock_exam/q16.md` … `q20.md` | 20 | 35 min |
| 21 | `q21/assorted.ts` | 10 | 15 min |
| 22 | `q22/marks.ts` | 10 | 20 min |
| 23 | `q23/events.ts` + `q23/server.ts` (swagger in `q23/swagger.yaml`) | 10 | 35 min |
| 24 | `q24/loyalty.test.ts` | 10 | 15 min |
| 25 | `q25/server.test.ts` | 10 | 20 min |

That leaves about 15 minutes to go back over flagged MCQs. **Half mock** (about 1 h 45 min): MCQ, Q16–20, Q23
and Q25.

## Marking it afterwards

- **Q1–15:** `python3 check.py 11 mcq`. 2 marks for each ✓, nothing for a ✗ (no partial marks).
- **Q16–20:** ask the tutor agent: *"mark my mock short answers"*. It uses a rubric (marks per question are in
  each file).
- **Q21–22:** 10 × (tests passed / total), rounded down.
- **Q23:** part a) 4 × (backend tests passed / total) + part b) 6 × (HTTP tests passed / total), rounded down.
- **Q24:** your tests must pass on the given code, or 0. Then 10 × (the lowest of the four coverage numbers) / 100,
  rounded down.
- **Q25:** your tests must pass on the given server, or 0. Then 10 × (the lower statement coverage of the two
  files) / 100, rounded down.
- **For every programming question:** less than a third of the marks → **0** (the "> 33% substantial progress"
  rule), and a broken restriction (e.g. more than one call to the function under test per test in Q24) → at most 5.

Add it up out of 100. **The hurdle is 40%**, so under 40 means the exam alone would fail the course. Then have the
agent review it (*"review my mock"*): it goes through the questions you lost marks on, one at a time, without just
handing you the fixes.

## For a second full mock

The official **26T3 practice exam** on the course site. Your vault's `Practice Exam Walkthrough` has worked
answers for it, so attempt it first and only then open the walkthrough.
