# 11 · Mock exam

A full mock in the **same shape as the 26T3 practice exam**: 25 questions, 100 marks, 3 hours. See
`MOCK_EXAM.md` at the top of the folder for the rules and how to mark it. **Leave this until you've done
the topic drills.**

| Questions | Marks | Where | How it's checked |
|---|---|---|---|
| Q1–15 multiple choice | 30 (2 each, no partial marks) | `mcq.md` | `python3 check.py 11 mcq` (hashed, like 09) |
| Q16–20 short answers | 20 | `q16.md` … `q20.md` | the tutor agent marks them against a rubric |
| Q21 Problem solving | 10 | `q21/assorted.ts` | `python3 check.py 11 q21` |
| Q22 Marks file | 10 | `q22/marks.ts` | `python3 check.py 11 q22` |
| Q23 Events API (swagger) | 10 | `q23/events.ts`, `q23/server.ts` | `python3 check.py 11 q23` |
| Q24 Loyalty coverage | 10 | `q24/loyalty.test.ts` | `python3 check.py 11 q24` |
| Q25 Parking HTTP coverage | 10 | `q25/server.test.ts` | `python3 check.py 11 q25` |

The programming questions are described in their own folders' `QUESTION.md`. Each folder is like an exam
question folder: edit only the files it names.
